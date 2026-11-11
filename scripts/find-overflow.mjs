// Debug helper: lists elements that stick out past the viewport.
//   node scripts/find-overflow.mjs /route 375
import { chromium } from "playwright-core";
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe" });
const p = await b.newPage({ viewport: { width: Number(process.argv[3] || 375), height: 900 } });
await p.goto((process.env.BASE_URL ?? "http://localhost:3000") + (process.argv[2] || "/"), { waitUntil: "networkidle" });
const h = await p.evaluate(() => document.body.scrollHeight);
for (let y = 0; y < h; y += 600) { await p.evaluate((v) => window.scrollTo(0, v), y); await p.waitForTimeout(40); }
await p.waitForTimeout(600);
console.log(await p.evaluate(() => {
  const vw = document.documentElement.clientWidth;
  const sizes = ["body", "header", "header nav", "main"].map((s) => `${s}: ${Math.round(document.querySelector(s)?.getBoundingClientRect().width ?? 0)}`).join(", ");
  const leafs = [...document.querySelectorAll("body *")].filter((e) => { const r = e.getBoundingClientRect(); return r.right > vw + 1 && r.width > 0 && !e.closest("svg") && ![...e.children].some((c) => c.getBoundingClientRect().right > vw + 1); });
  return `vw=${vw} scrollW=${document.documentElement.scrollWidth} ${sizes}\n` + leafs.slice(0, 10).map((e) => `${e.tagName}.${String(e.className).slice(0, 100)} w=${Math.round(e.getBoundingClientRect().width)} right=${Math.round(e.getBoundingClientRect().right)}`).join("\n");
}));
await b.close();
