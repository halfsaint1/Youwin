import { createHash } from "node:crypto";
import type { ZodType } from "zod";
import { sendFormEmail } from "@/lib/send-form-email";
import { site } from "@/lib/site";

const maxBytes = 24 * 1024;
const windowMs = 10 * 60_000;
const attempts = new Map<string, { count: number; until: number }>();
const active = new Map<string, number>();
const fingerprint = (value: string) =>
  createHash("sha256").update(value).digest("hex");
const fail = (status: number, error: string) =>
  Response.json({ error }, { status });
const invalid = () => fail(400, "Please check the form and try again.");

// Use only an address set by a trusted reverse proxy, never an arbitrary client header.
function limited(key: string, limit: number) {
  const now = Date.now();
  for (const [id, v] of attempts) if (v.until <= now) attempts.delete(id);
  const id = fingerprint(key);
  let bucket = attempts.get(id);
  if (!bucket) {
    if (attempts.size >= 5000) return true;
    bucket = { count: 0, until: now + windowMs };
    attempts.set(id, bucket);
  }
  return ++bucket.count > limit;
}
async function readBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let raw = "",
    bytes = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    bytes += value.byteLength;
    if (bytes > maxBytes) {
      await reader.cancel();
      return null;
    }
    raw += decoder.decode(value, { stream: true });
  }
  return JSON.parse(raw + decoder.decode());
}

export function formHandler<T extends { email: string }>(
  schema: ZodType<T>,
  format: (data: T) => string,
  subject: (data: T) => string,
) {
  return async function POST(request: Request) {
    const origin = request.headers.get("origin");
    const host = request.headers.get("host");
    if (
      request.headers.get("sec-fetch-site") === "cross-site" ||
      (origin &&
        origin !== site.url &&
        origin !== "http://" + host &&
        origin !== "https://" + host)
    )
      return fail(403, "Please submit from the YouWin website.");
    if (
      request.headers.get("content-type")?.split(";")[0].trim() !==
      "application/json"
    )
      return fail(415, "Please submit the website form.");
    const proxy = process.env.TRUSTED_CLIENT_IP_HEADER;
    const client = proxy && request.headers.get(proxy);
    const slow = () =>
      fail(429, "Too many attempts. Please wait ten minutes and try again.");
    if (limited("global", 300) || (client && limited("ip:" + client, 20)))
      return slow();
    if (Number(request.headers.get("content-length")) > maxBytes)
      return fail(413, "Please shorten your message.");
    let body;
    try {
      body = await readBody(request);
    } catch {
      return invalid();
    }
    if (!body || body.website) return invalid();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      if (
        parsed.error.issues.some(
          (issue) => issue.path[0] === "consultationTime",
        )
      )
        return fail(
          409,
          "This time is no longer available. Please select another time.",
        );
      return invalid();
    }
    const data = parsed.data;
    const stamp = Date.now();
    for (const [id, until] of active) if (until <= stamp) active.delete(id);
    const message = format(data);
    const id = fingerprint(message);
    if (active.has(id))
      return fail(
        409,
        "This request has already been sent or is being processed. Please wait before trying again.",
      );
    if (limited("email:" + data.email.toLowerCase(), 6)) return slow();
    active.set(id, stamp + 120_000);
    try {
      await sendFormEmail({
        text: message,
        replyTo: data.email,
        subject: subject(data),
      });
      return Response.json({ success: true });
    } catch {
      active.delete(id);
      console.error("YouWin form delivery failed");
      return fail(
        503,
        "We could not send your details. Try again or email " +
          site.formsEmail +
          ".",
      );
    }
  };
}
