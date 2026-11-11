// Screenshots + console errors for a route at given widths.
//   node scripts/screenshot.mjs / 1440,375 <outDir>
import { chromium } from "playwright-core";
const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const CHROME = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const [route = "/", widths = "1440,375", out = "."] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: CHROME });
for (const w of widths.split(",").map(Number)) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 } });
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(BASE + route, { waitUntil: "networkidle" });
  // Scroll through so in-view animations and lazy previews render.
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 600) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(60); }
  await page.waitForTimeout(800);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  const file = `${out}/${route.replace(/\//g, "_") || "_"}-${w}.png`;
  await page.screenshot({ path: file, fullPage: true });
  console.log(`${route} @${w}: overflow=${overflow}px errors=${errors.length} ${errors.slice(0, 3).join(" | ")} -> ${file}`);
  await page.close();
}
await browser.close();
