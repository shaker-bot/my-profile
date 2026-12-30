/*
  Renders public/og.jpg, the 1200×630 image shown when a link to the
  site is pasted into LinkedIn, Slack, iMessage and the like.

  Run `npm run og` after changing the role, tagline, domain or portrait
  below. It draws the card with the site's own font, colours and photo,
  using the Chromium that Playwright already installs for the e2e tests
  (or PLAYWRIGHT_CHROMIUM_PATH, as in playwright.config.ts).
*/
import { chromium } from "@playwright/test";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const asset = (p) => pathToFileURL(path.join(root, "public", p)).href;

const card = {
  role: "Senior Software Engineer at Alarm.com",
  first: "Abhishek",
  last: "Mathews",
  tagline: "Cloud infrastructure, identity systems and developer tools that hold up at scale.",
  domain: "shakerbot.dev",
  base: "McLean, VA",
};

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:'Familjen Grotesk';font-weight:400 700;src:url('${asset("fonts/familjen-grotesk-400-700.woff2")}') format('woff2')}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:#0a0b0e;color:#ecebe6;font-family:'Familjen Grotesk',sans-serif;position:relative;overflow:hidden;-webkit-font-smoothing:antialiased}
.light{position:absolute;inset:0;background:
  radial-gradient(760px 420px at 14% -8%, rgba(116,146,186,.30), transparent 70%),
  radial-gradient(560px 360px at 96% 4%, rgba(217,170,112,.18), transparent 72%),
  radial-gradient(900px 400px at 50% 125%, rgba(70,90,120,.14), transparent 70%)}
.wrap{position:absolute;inset:0;padding:64px 72px;display:flex;justify-content:space-between;gap:56px}
.copy{display:flex;flex-direction:column;justify-content:space-between;flex:1;min-width:0}
.role{display:flex;align-items:center;gap:12px;font-size:25px;color:#a3a4a9}
.dot{width:9px;height:9px;border-radius:50%;background:#9cc9b0}
h1{font-weight:680;letter-spacing:-.035em;line-height:.93;font-size:136px}
h1 span{color:#a3a4a9}
.tag{font-size:29px;line-height:1.35;max-width:600px}
.foot{display:flex;align-items:center;gap:14px;margin-top:26px;font-size:24px;color:#a3a4a9}
.pill{background:#d9bd8f;color:#17130b;font-weight:600;padding:8px 20px;border-radius:999px;font-size:23px}
.frame{width:374px;flex:none;border-radius:32px;padding:9px;border:1px solid rgba(255,255,255,.10);
  background:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.035));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 30px 60px -30px rgba(0,0,0,.6)}
.frame div{width:100%;height:100%;border-radius:24px;background:url('${asset("portrait.webp")}') right center/cover;filter:saturate(.9) contrast(1.04)}
</style></head><body><div class="light"></div>
<div class="wrap">
  <div class="copy">
    <div class="role"><span class="dot"></span>${card.role}</div>
    <h1>${card.first}<br><span>${card.last}</span></h1>
    <div>
      <p class="tag">${card.tagline}</p>
      <div class="foot"><span class="pill">${card.domain}</span><span>${card.base}</span></div>
    </div>
  </div>
  <div class="frame"><div></div></div>
</div></body></html>`;

const browser = await chromium.launch(
  process.env.PLAYWRIGHT_CHROMIUM_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH } : {}
);
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
// Loaded from a file URL so the page may read the font and photo from /public.
const blank = pathToFileURL(path.join(root, "public", "og-card.html")).href;
await page.route(blank, (route) => route.fulfill({ contentType: "text/html", body: html }));
await page.goto(blank);
await page.evaluate(() => document.fonts.ready);
const out = path.join(root, "public", "og.jpg");
await page.screenshot({ path: out, type: "jpeg", quality: 88 });
await browser.close();
console.log(`Wrote ${path.relative(root, out)}`);
