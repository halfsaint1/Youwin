import { createRequire } from "node:module";
import { chromium } from "playwright-core";
import { localServer } from "./local-server.mjs";
import assert from "node:assert/strict";
const require = createRequire(import.meta.url);
const server = await localServer();
const { base } = server;
let browser;
try {
  browser = await chromium.launch({
    channel: process.env.CHROME_CHANNEL || "chrome",
  });
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const xml = await (await context.request.get(base + "/sitemap.xml")).text();
  const urls = Array.from(
    xml.matchAll(/<loc>(.*?)<\/loc>/g),
    (m) => new URL(m[1]).pathname,
  );
  assert.equal(new Set(urls).size, 20);
  const problems = new Set();
  const links = new Set();
  const ids = new Set();
  const pages = urls.slice();
  async function check() {
    const page = await context.newPage();
    page.on("pageerror", (e) => problems.add(e.message));
    page.on("response", (r) => {
      if (r.status() >= 400) problems.add(r.status() + " " + r.url());
    });
    for (let path; (path = pages.shift());) {
      const res = await page.goto(base + path);
      if (!res.ok() || !res.headers()["content-security-policy"])
        problems.add(path + " response");
      await page.evaluate(async () => {
        for (const i of document.images) i.loading = "eager";
        await document.fonts.ready;
        await Promise.allSettled(
          Array.from(document.images, (i) => i.decode()),
        );
      });
      const info = await page.evaluate(() => ({
        links: [...document.links].map((a) => a.getAttribute("href")),
        ids: Array.from(document.querySelectorAll("[id]"), (e) => e.id),
        badImages: [...document.images]
          .filter((i) => !i.naturalWidth || !i.hasAttribute("alt"))
          .map((i) => i.src),
        otherFonts: [...new Set(
          Array.from(document.querySelectorAll("h1,h2,h3,p,button,input,select,textarea,blockquote,nav a,footer a"))
            .filter((el) => getComputedStyle(el).fontFamily.split(",")[0] !== getComputedStyle(document.body).fontFamily.split(",")[0])
            .map((el) => el.tagName),
        )],
        title: document.title,
        h1: document.querySelectorAll("h1").length,
        canonical: document.querySelector("link[rel=canonical]")?.href,
        og: document.querySelector('meta[property="og:url"]')?.content,
        description: document.querySelector("meta[name=description]")?.content,
        schemas: [
          ...document.querySelectorAll('script[type="application/ld+json"]'),
        ].map((s) => JSON.parse(s.textContent)["@type"]),
      }));
      for (const id of info.ids) ids.add(path + "#" + id);
      for (const href of info.links)
        if (href.startsWith("/") || href.startsWith("#"))
          links.add(href.startsWith("#") ? path + href : href);
      if (info.otherFonts.length)
        problems.add(path + " font mismatch " + info.otherFonts);
      if (info.badImages.length)
        problems.add(path + " broken images " + info.badImages);
      if (
        info.h1 !== 1 ||
        !info.description ||
        !info.title ||
        !info.schemas.length ||
        info.canonical !== "https://youwinconsult.com" + path ||
        !info.og ||
        new URL(info.og).pathname !== path
      )
        problems.add(
          path + " metadata " + info.canonical + " " + info.og + " " + info.h1,
        );
      if (
        !info.links.includes("https://wa.me/2348167972108") ||
        !info.links.includes("tel:+2348167972108")
      )
        problems.add(path + " contact");
      await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
      for (const width of [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920]) {
        await page.setViewportSize({ width, height: 930 });
        await page.evaluate(async () => {
          await document.fonts.ready;
          await new Promise((r) =>
            requestAnimationFrame(() => requestAnimationFrame(r)),
          );
        });
        if (path.startsWith("/destinations/") && [390,768,1440].includes(width)) {
          const loaded = await page.evaluate(async () => {
            const hero = document.querySelector("main picture img");
            if (!(hero instanceof HTMLImageElement)) return false;
            await hero.decode().catch(() => {});
            return hero.complete && hero.naturalWidth > 0;
          });
          if (!loaded) problems.add(path + " " + width + " country photograph");
        }
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        );
        if (overflow > 0)
          problems.add(path + " " + width + " overflow " + overflow);
        if (width === 390 || width === 1440) {
          const failures = await page.evaluate(async () =>
            (
              await window.axe.run(document, {
                runOnly: {
                  type: "tag",
                  values: [
                    "wcag2a",
                    "wcag2aa",
                    "wcag21a",
                    "wcag21aa",
                    "wcag22aa",
                  ],
                },
              })
            ).violations.map((v) => [
              v.id,
              v.nodes[0].target,
              v.nodes[0].failureSummary,
            ]),
          );
          for (const entry of failures)
            problems.add(path + " " + JSON.stringify(entry));
        }
      }
      console.log("Checked", path);
    }
  }
  await Promise.all([check(), check()]);
  for (const href of links)
    if (href.includes("#") ? !ids.has(href) : !urls.includes(href))
      problems.add("Link " + href);
  assert.equal(
    (await context.request.get(base + "/no-such-page")).status(),
    404,
  );
  for (const path of [
    "top-10-tips-studying-abroad-2025",
    "uk-student-visa-guide-nigerian-students",
    "scholarships-international-students-guide",
  ]) {
    const res = await context.request.get(base + "/blog-news/" + path, {
      maxRedirects: 0,
    });
    assert.equal(res.status(), 308);
    assert.ok(urls.includes(new URL(res.headers().location).pathname));
  }
  console.log("Links", links.size, "issues", problems.size);
  for (const issue of problems) console.log(issue);
  if (problems.size) process.exitCode = 1;
} finally {
  await browser?.close();
  server.close();
}
