import { SMTPServer } from "smtp-server";
import { once } from "node:events";
import { fork } from "node:child_process";
import { createServer } from "node:net";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const host = "127.0.0.1";

// Only a fresh, local Next process may receive these requests. Never take a base URL from the environment.
export async function localServer() {
  const messages = [];
  let reject = false;
  const smtp = new SMTPServer({
    disabledCommands: ["STARTTLS"],
    allowInsecureAuth: true,
    onAuth(auth, session, cb) {
      cb(null, { user: "test" });
    },
    onData(stream, session, cb) {
      let msg = "";
      stream.on("data", (chunk) => (msg += chunk));
      stream.on("end", () => {
        if (reject) return cb(new Error("Simulated delivery failure"));
        messages.push(msg);
        setTimeout(cb, 300);
      });
    },
  });
  smtp.listen(0, host);
  await once(smtp.server, "listening");
  const probe = createServer().listen(0, host);
  await once(probe, "listening");
  const port = probe.address().port;
  await new Promise((resolve) => probe.close(resolve));
  const child = fork(
    require.resolve("next/dist/bin/next"),
    ["start", "-H", host, "-p", String(port)],
    {
      silent: true,
      windowsHide: true,
      env: {
        ...process.env,
        NODE_ENV: "production",
        NEXT_TELEMETRY_DISABLED: "1",
        SMTP_HOST: host,
        SMTP_PORT: String(smtp.server.address().port),
        SMTP_USER: "demo@example.test",
        SMTP_PASS: "test",
        SMTP_FROM: "demo@example.test",
      },
    },
  );
  child.stderr.pipe(process.stderr);
  const close = () => {
    child.kill();
    smtp.close();
  };
  try {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(
        () => reject(new Error("Next start timed out")),
        30000,
      );
      child.stdout.on("data", (chunk) => {
        if (chunk.toString().includes("Ready in")) {
          clearTimeout(timer);
          resolve();
        }
      });
      child.on("exit", () => {
        clearTimeout(timer);
        reject(new Error("Isolated server exited"));
      });
    });
  } catch (err) {
    close();
    throw err;
  }
  return {
    base: "http://" + host + ":" + port,
    messages,
    close,
    setFailure: (flag) => {
      reject = flag;
    },
  };
}
