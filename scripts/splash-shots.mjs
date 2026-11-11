// Captures the intro splash at several moments, in both themes, for review.
//   node scripts/splash-shots.mjs <outDir>
import { chromium } from "playwright-core";

const out = process.argv[2] ?? ".";
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe" });
for (const theme of ["dark", "light"]) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: theme });
  const page = await context.newPage();
  const start = Date.now();
  await page.goto(process.env.BASE_URL ?? "http://localhost:3000", { waitUntil: "commit" });
  for (const at of [700, 1300, 2300]) {
    await page.waitForTimeout(Math.max(0, at - (Date.now() - start)));
    await page.screenshot({ path: `${out}/splash-${theme}-${at}.png` });
  }
  await page.waitForTimeout(2500);
  const gone = await page.evaluate(() => !document.documentElement.classList.contains("splash"));
  await page.reload({ waitUntil: "networkidle" });
  const notAgain = await page.evaluate(() => !document.documentElement.classList.contains("splash"));
  console.log(`${theme}: splash removed after ~3s: ${gone}; not shown again in same session: ${notAgain}`);
  await context.close();
}
const reduced = await browser.newContext({ reducedMotion: "reduce" });
const rp = await reduced.newPage();
await rp.goto(process.env.BASE_URL ?? "http://localhost:3000", { waitUntil: "domcontentloaded" });
console.log(`reduced motion: splash skipped: ${await rp.evaluate(() => !document.documentElement.classList.contains("splash"))}`);
await browser.close();
