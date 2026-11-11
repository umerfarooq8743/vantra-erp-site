// Screenshots each top-level section of a route, for visual review.
//   node scripts/section-shots.mjs /route 1440 <outDir>        (THEME=light for the light theme)
import { chromium } from "playwright-core";

const [route = "/", width = "1440", out = "."] = process.argv.slice(2);
const theme = process.env.THEME === "light" ? "light" : "dark";
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe" });
const context = await browser.newContext({ viewport: { width: Number(width), height: 900 } });
await context.addInitScript((t) => {
  try {
    localStorage.setItem("vantra-theme", t);
  } catch {}
}, theme);
const page = await context.newPage();
await page.goto((process.env.BASE_URL ?? "http://localhost:3000") + route, { waitUntil: "networkidle" });
const height = await page.evaluate(() => document.body.scrollHeight);
for (let y = 0; y < height; y += 500) {
  await page.evaluate((v) => window.scrollTo(0, v), y);
  await page.waitForTimeout(80);
}
await page.waitForTimeout(1500);
await page.evaluate(() => window.scrollTo(0, 0));
const sections = await page.$$("main > *");
for (let i = 0; i < sections.length; i++) {
  const box = await sections[i].boundingBox();
  if (!box || box.height < 10) continue;
  await sections[i].screenshot({ path: `${out}/${route.replace(/\//g, "_") || "_"}-${width}-${theme}-${String(i).padStart(2, "0")}.png` });
}
console.log(`${sections.length} sections (${theme})`);
await browser.close();
