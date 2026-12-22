import { chromium } from "playwright-core";
import { localServer } from "./local-server.mjs";
import assert from "node:assert/strict";
import { bookableDates, slotsForDate } from "../lib/booking.ts";
const server = await localServer();
const { base, messages } = server;
let browser;
try {
  browser = await chromium.launch({
    channel: process.env.CHROME_CHANNEL || "chrome",
  });
  const page = await browser.newPage({
    timezoneId: "America/New_York",
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  page.setDefaultTimeout(8000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.route("**/*", (r) =>
    r
      .request()
      .url()
      .startsWith(base + "/")
      ? r.continue()
      : r.abort(),
  );
  const go = async (url) => {
    await page.goto(base + url);
    await page.waitForTimeout(400);
  };
  const button = (name) => page.getByRole("button", { name, exact: true });
  await go("/");
  const about = page.locator('section[aria-labelledby="about-youwin"]');
  assert.equal(
    await page
      .locator('footer a[href="tel:+2348167972108"]')
      .getAttribute("href"),
    "tel:+2348167972108",
  );
  assert.equal(
    await about.getByRole("link", { name: "WhatsApp" }).getAttribute("href"),
    "https://wa.me/2348167972108",
  );
  await button("Study Abroad").press("Enter");
  const link = page.locator("#countries a").first();
  await link.waitFor();
  await link.press("Escape");
  assert.equal(
    await button("Study Abroad").getAttribute("aria-expanded"),
    "false",
  );
  await button("Next photograph").press("Enter");
  await page.locator(".campus[data-photo='1']").waitFor();
  const quote = page.locator("blockquote");
  const first = await quote.innerText();
  await button("Next testimonial").press("Enter");
  assert.notEqual(await quote.innerText(), first);
  await page.setViewportSize({ width: 390, height: 844 });
  await button("Open menu").press("Enter");
  const menu = page.getByRole("dialog");
  await menu.getByText("Study Abroad", { exact: true }).press("Enter");
  await menu.getByText("Ireland", { exact: true }).waitFor();
  await page.keyboard.press("Escape");
  await menu.waitFor({ state: "hidden" });
  await button("Open menu").press("Enter");
  await menu.getByText("Services", { exact: true }).press("Enter");
  await page.waitForURL(base + "/services");
  assert.equal(await page.locator('article a[href="/apply"]').count(), 6);
  await page.locator('article a[href="/apply"]').first().press("Enter");
  await page.waitForURL(base + "/apply");
  await go("/blog-news");
  await page
    .getByRole("group", { name: "Filter articles by topic" })
    .getByRole("button")
    .nth(1)
    .press("Enter");
  await page.locator("main article a").first().press("Enter");
  await page.waitForURL(/blog-news\/.+/);
  await page.getByText("Official sources", { exact: true }).last().waitFor();
  await go("/destinations/canada");
  await page.locator("main summary").first().press("Enter");
  await page.locator("main details[open]").waitFor();
  await page.locator("main button[aria-expanded]").first().press("Enter");
  await page.locator("main button[aria-expanded=true]").first().waitFor();
  console.log("Navigation and carousel controls passed");
  for (const [route, key] of [
    ["apply", "application"],
    ["contact", "contact"],
    ["book-consultation", "consultation"],
  ]) {
    await go("/" + route);
    if (key === "consultation") {
      const dates = page.locator("[role=group] button[aria-pressed]:enabled");
      await dates.first().press("Enter");
      await page
        .locator("fieldset button[aria-pressed]")
        .first()
        .press("Enter");
      await button("Continue").press("Enter");
      await page.locator("#booking-name").waitFor();
      await page.getByText("Change date & time").press("Enter");
      await button("Continue").press("Enter");
      await page.locator("#booking-name").waitFor();
    }
    const submit = page.locator("form button[type=submit]");
    await submit.press("Enter");
    await page.locator("form [role=alert]").first().waitFor();
    for (const input of await page
      .locator("form input:visible,form textarea")
      .all()) {
      const name = await input.getAttribute("name");
      if (!name || name === "contactMethod") continue;
      await input.fill(
        name === "phone"
          ? "+234 800 000 0000"
          : name === "email"
            ? key + "@example.test"
            : "Sample applicant",
      );
    }
    for (const select of await page.locator("form select").all())
      await select.selectOption({ index: 1 });
    if (key === "consultation")
      await page.locator("input[type=radio]").first().press("Space");
    if (key === "contact") {
      server.setFailure(true);
      await submit.press("Enter");
      await page.getByText(/We could not send/).waitFor();
      assert.equal(
        await page.locator("#contact-name").inputValue(),
        "Sample applicant",
      );
      server.setFailure(false);
    }
    const before = messages.length;
    const request = page.waitForRequest(
      (r) => r.url() === base + "/api/" + key,
    );
    await submit.press("Enter");
    const body = (await request).postDataJSON();
    assert.ok(await submit.isDisabled());
    await page.locator("main [role=status] h2").waitFor();
    assert.equal(messages.length, before + 1);
    assert.match(messages.at(-1), /form@youwinconsult.com/);
    assert.equal(
      (await page.request.post(base + "/api/" + key, { data: body })).status(),
      409,
    );
    if (key === "consultation") {
      assert.match(messages.at(-1), /Lagos time/);
      assert.match(
        await page.locator("a[download]").getAttribute("href"),
        /TENTATIVE/,
      );
      assert.equal(
        (
          await page.request.post(base + "/api/" + key, {
            data: { ...body, consultationDate: "2020-01-01" },
          })
        ).status(),
        409,
      );
    }
    console.log(
      key,
      "validation, delivery, loading and duplicate rejection passed",
    );
  }
  const send = (data) =>
    page.request.post(base + "/api/contact", { data }).then((r) => r.status());
  const contact = {
    name: "Test applicant",
    phone: "+2348060000000",
    email: "test@example.test",
    subject: "General enquiry",
    message: "Test message",
  };
  assert.equal(await send({ ...contact, phone: "+--------" }), 400);
  assert.equal(await send({ ...contact, website: "spam" }), 400);
  assert.equal(await send({ ...contact, message: "a".repeat(26000) }), 413);
  assert.equal(
    (
      await page.request.post(base + "/api/contact", {
        data: contact,
        headers: { Origin: "https://example.org" },
      })
    ).status(),
    403,
  );
  const date = bookableDates(new Date())[1],
    time = slotsForDate(date, new Date())[0];
  const data = {
    ...contact,
    destination: "Canada",
    studyLevel: "Not sure yet",
    contactMethod: "Phone call",
    countryOfResidence: "Nigeria",
    focus: "Application support",
    consultationDate: date,
    consultationTime: time,
  };
  const post = () =>
    page.request
      .post(base + "/api/consultation", { data })
      .then((r) => r.status());
  assert.deepEqual((await Promise.all([post(), post()])).sort(), [200, 409]);
  for (let i = 0; i < 5; i++)
    assert.equal(
      await send({ ...contact, message: "Distinct message " + i }),
      200,
    );
  assert.equal(await send(contact), 429);
  assert.deepEqual(errors, []);
  console.log("Rejection, concurrency, payload limits and throttling passed");
} finally {
  await browser?.close();
  server.close();
}
