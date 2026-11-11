// End-to-end QA against a running server (default http://localhost:3100).
//   npm run build && npx next start -p 3100   (in another terminal)
//   node scripts/qa.mjs                → full run
//   QA_QUICK=1 node scripts/qa.mjs     → fewer widths
//   EXPECT_WHATSAPP=923001234567 node scripts/qa.mjs   → when built with that number
// Checks: status codes, console errors, horizontal overflow (both themes), SEO
// tags, headings, ids, labels, links, security headers, keyboard and theme
// behaviour, and every interactive component.
import { chromium } from "playwright-core";
import { readFileSync } from "node:fs";

const BASE = process.env.BASE_URL ?? "http://localhost:3100";
const CHROME = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const ROUTES = ["/", "/features", "/modules", "/workflows", "/reports", "/security", "/technology", "/about", "/contact", "/privacy", "/terms"];
const WIDTHS = process.env.QA_WIDTHS ? process.env.QA_WIDTHS.split(",").map(Number) : process.env.QA_QUICK ? [320, 768, 1440] : [320, 375, 430, 768, 1024, 1280, 1440];
/** QA_SECTIONS=1,2 runs only those sections (default: all six). */
const SECTIONS = new Set((process.env.QA_SECTIONS ?? "1,2,3,4,5,6").split(",").map((n) => n.trim()));
const run = (n) => SECTIONS.has(String(n));
const EXPECT_WA = process.env.EXPECT_WHATSAPP;

// Watchdog: never hang longer than QA_MAX_MS (default 20 min), whatever the shell does.
setTimeout(() => {
  console.log("WATCHDOG: QA took too long, aborting");
  process.exit(2);
}, Number(process.env.QA_MAX_MS ?? 1_200_000)).unref();
const log = (msg) => console.log(`[${new Date().toISOString().slice(11, 19)}] ${msg}`);

const results = [];
const fail = (name, detail = "") => results.push({ ok: false, name, detail });
const pass = (name, detail = "") => results.push({ ok: true, name, detail });
const check = (cond, name, detail = "") => (cond ? pass(name, detail) : fail(name, detail));

const browser = await chromium.launch({ executablePath: CHROME });

async function open(width, opts = {}) {
  const ctx = await browser.newContext({
    viewport: { width, height: 900 },
    reducedMotion: opts.reducedMotion ?? "no-preference",
    colorScheme: opts.colorScheme ?? "dark",
    acceptDownloads: true,
  });
  // The intro splash is checked separately (scripts/splash-shots.mjs); skip it here.
  await ctx.addInitScript(() => {
    try {
      sessionStorage.setItem("vantra-splash", "1");
    } catch {}
  });
  if (opts.theme) {
    await ctx.addInitScript((t) => {
      try {
        if (!sessionStorage.getItem("qa-seeded")) {
          localStorage.setItem("vantra-theme", t);
          sessionStorage.setItem("qa-seeded", "1");
        }
      } catch {}
    }, opts.theme);
  }
  const page = await ctx.newPage();
  page.setDefaultTimeout(15_000);
  page.setDefaultNavigationTimeout(45_000);
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  return { ctx, page, errors };
}
async function scrollThrough(page) {
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 700) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(30);
  }
  await page.waitForTimeout(400);
}
/** Waits for an element that appears after an exit/enter animation. */
async function visibleSoon(locator, timeout = 4000) {
  return locator.waitFor({ state: "visible", timeout }).then(
    () => true,
    () => false,
  );
}

// ── 1. Responsive sweep, both themes ─────────────────────────────────────
log("1. responsive sweep");
if (run(1)) for (const theme of ["dark", "light"]) {
  for (const width of WIDTHS) {
    const { ctx, page, errors } = await open(width, { theme });
    for (const route of ROUTES) {
      const res = await page.goto(BASE + route, { waitUntil: "networkidle" });
      await scrollThrough(page);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (res?.status() !== 200) fail(`status ${route} @${width} ${theme}`, res?.status());
      if (overflow > 1) fail(`overflow ${route} @${width} ${theme}`, `${overflow}px`);
    }
    check(errors.length === 0, `no console errors @${width} ${theme}`, errors.slice(0, 3).join(" | "));
    await ctx.close();
  }
}
if (run(1)) pass("responsive sweep", `${ROUTES.length} routes × ${WIDTHS.join("/")} px × dark + light`);

// ── 2. SEO, structure, links, headers ───────────────────────────────────
log("2. SEO and structure");
if (run(2)) {
  const { ctx, page } = await open(1440);
  const titles = new Set();
  const links = new Set();
  for (const route of ROUTES) {
    await page.goto(BASE + route, { waitUntil: "networkidle" });
    await scrollThrough(page);
    const info = await page.evaluate(() => ({
      title: document.title,
      desc: document.querySelector('meta[name="description"]')?.content ?? "",
      canonical: document.querySelector('link[rel="canonical"]')?.href ?? "",
      og: document.querySelector('meta[property="og:title"]')?.content ?? "",
      ogImage: document.querySelector('meta[property="og:image"]')?.content ?? "",
      twitter: document.querySelector('meta[name="twitter:card"]')?.content ?? "",
      h1: document.querySelectorAll("h1").length,
      jsonld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => {
        try {
          JSON.parse(s.textContent ?? "");
          return true;
        } catch {
          return false;
        }
      }),
      imgsNoAlt: document.querySelectorAll("img:not([alt])").length,
      dupIds: (() => {
        const ids = [...document.querySelectorAll("[id]")].map((e) => e.id);
        return [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
      })(),
      unlabeled: [...document.querySelectorAll("input, select, textarea")].filter((el) => el.type !== "hidden" && !(el.labels?.length || el.getAttribute("aria-label") || el.getAttribute("aria-labelledby"))).length,
      emptyButtons: [...document.querySelectorAll("button, a[href]")].filter((el) => !(el.textContent?.trim() || el.getAttribute("aria-label"))).length,
      links: [...document.querySelectorAll("a[href^='/']")].map((a) => a.getAttribute("href")),
      anchors: [...document.querySelectorAll("a[href*='#']")].map((a) => a.getAttribute("href")),
      badLinks: [...document.querySelectorAll("a[href]")]
        .map((a) => a.getAttribute("href"))
        .filter((h) => !h || h === "#" || h.startsWith("javascript") || h.startsWith("https://wa.me/?") || h === "mailto:" || h === "tel:"),
      headingSkip: (() => {
        const levels = [...document.querySelectorAll("main h1, main h2, main h3, main h4")].map((h) => Number(h.tagName[1]));
        return levels.some((l, i) => i > 0 && l - levels[i - 1] > 1);
      })(),
      tabsWithoutPanel: [...document.querySelectorAll('[role="tab"][aria-selected="true"]')].filter((t) => !document.getElementById(t.getAttribute("aria-controls") ?? "")).length,
    }));
    check(info.title && !titles.has(info.title), `unique title ${route}`, info.title);
    titles.add(info.title);
    check(info.desc.length >= 70 && info.desc.length <= 200, `description ${route}`, `${info.desc.length} chars`);
    check(info.canonical.startsWith("http"), `canonical ${route}`, info.canonical);
    check(Boolean(info.og && info.ogImage && info.twitter), `open graph + twitter ${route}`);
    check(info.h1 === 1, `one h1 ${route}`, info.h1);
    check(info.jsonld.length > 0 && info.jsonld.every(Boolean), `json-ld ${route}`, `${info.jsonld.length} blocks`);
    check(info.imgsNoAlt === 0, `img alt ${route}`);
    check(info.dupIds.length === 0, `unique ids ${route}`, info.dupIds.slice(0, 5).join(", "));
    check(info.unlabeled === 0, `form controls labelled ${route}`, info.unlabeled);
    check(info.emptyButtons === 0, `buttons/links have names ${route}`, info.emptyButtons);
    check(info.badLinks.length === 0, `no dead links ${route}`, info.badLinks.join(", "));
    check(!info.headingSkip, `heading order ${route}`);
    check(info.tabsWithoutPanel === 0, `tabs control a panel ${route}`, info.tabsWithoutPanel);
    info.links.forEach((l) => links.add(l.split("#")[0] || "/"));
    if (route === "/") {
      const hashes = [...new Set(info.anchors.map((a) => a.split("#")[1]).filter(Boolean))];
      const missing = await page.evaluate((ids) => ids.filter((id) => !document.getElementById(id)), hashes);
      check(missing.length === 0, "every #anchor on home has a target", missing.join(", "));
    }
  }
  for (const link of links) {
    const res = await page.request.get(BASE + link);
    check(res.status() === 200, `internal link ${link}`, res.status());
  }
  for (const path of ["/sitemap.xml", "/robots.txt", "/opengraph-image", "/icon.svg"]) {
    const res = await page.request.get(BASE + path);
    check(res.status() === 200, `asset ${path}`, res.status());
  }
  const sitemap = await (await page.request.get(BASE + "/sitemap.xml")).text();
  check(ROUTES.every((r) => sitemap.includes(r === "/" ? "<loc>" : `${r}</loc>`)), "sitemap lists all routes");
  const missing = await page.request.get(BASE + "/does-not-exist");
  check(missing.status() === 404, "unknown route returns 404", missing.status());
  const headers = (await page.request.get(BASE + "/")).headers();
  const csp = headers["content-security-policy"] ?? "";
  check(csp.includes("default-src 'self'") && csp.includes("frame-ancestors 'none'") && csp.includes("object-src 'none'"), "content security policy sent", csp.slice(0, 60));
  check(headers["x-content-type-options"] === "nosniff" && headers["x-frame-options"] === "DENY" && Boolean(headers["referrer-policy"]) && Boolean(headers["permissions-policy"]), "security headers sent");
  check(!headers["x-powered-by"], "no x-powered-by header");
  const home = await (await page.request.get(BASE + "/")).text();
  check(home.includes("<title>Vantra ERP | Complete Business Management &amp; ERP Software</title>"), "home title as specified");
  await ctx.close();
}

// ── 3. Keyboard, navigation and theme ───────────────────────────────────
log("3. keyboard, navigation, theme");
if (run(3)) {
  const { ctx, page } = await open(1440);
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.keyboard.press("Tab");
  check((await page.evaluate(() => document.activeElement?.textContent)) === "Skip to content", "first Tab reaches skip link");
  const focusStyle = await page.evaluate(() => getComputedStyle(document.activeElement).boxShadow);
  check(focusStyle && focusStyle !== "none", "visible focus ring", focusStyle);
  check((await page.locator("header").getAttribute("data-scrolled")) === "false", "header transparent at top of home");
  await page.evaluate(() => window.scrollTo(0, 600));
  await page.waitForTimeout(300);
  check((await page.locator("header").getAttribute("data-scrolled")) === "true", "header solid after scrolling");
  for (const item of ["Product", "Features", "Modules", "Industries", "Technology", "FAQ", "Contact"]) {
    await page.locator("header nav").getByRole("link", { name: item, exact: true }).click();
    await page.waitForURL(`**/#${item.toLowerCase()}`);
    // Wait until smooth scrolling has settled.
    for (let last = -1, n = 0; n < 40; n++) {
      const y = await page.evaluate(() => window.scrollY);
      if (y === last) break;
      last = y;
      await page.waitForTimeout(150);
    }
    const inView = await page.evaluate((id) => {
      const r = document.getElementById(id)?.getBoundingClientRect();
      return Boolean(r && r.top < window.innerHeight * 0.6 && r.bottom > 0);
    }, item.toLowerCase());
    check(inView, `nav anchor ${item} scrolls to its section`);
  }
  await page.waitForTimeout(600);
  check((await page.locator('header [aria-current="location"]').count()) === 1, "active section indicator shown");
  await page.goto(BASE + "/about", { waitUntil: "networkidle" });
  await page.locator("header nav").getByRole("link", { name: "Modules", exact: true }).click();
  await page.waitForURL("**/#modules");
  pass("nav anchors work from other pages");

  // Theme: toggle, persistence across reloads.
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const before = await page.evaluate(() => document.documentElement.dataset.theme);
  await page.locator("header").getByRole("button", { name: /Switch to (light|dark) theme/ }).click();
  const after = await page.evaluate(() => document.documentElement.dataset.theme);
  check(before !== after, "theme toggle switches theme", `${before} → ${after}`);
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  check(after === "light" ? bg === "rgb(247, 248, 252)" : bg === "rgb(8, 11, 20)", "theme colours applied", bg);
  await page.reload({ waitUntil: "networkidle" });
  check((await page.evaluate(() => document.documentElement.dataset.theme)) === after, "theme choice persists after reload");
  await ctx.close();

  // System preference is used when nothing is stored.
  const sys = await open(1280, { colorScheme: "light" });
  await sys.page.goto(BASE + "/", { waitUntil: "networkidle" });
  check((await sys.page.evaluate(() => document.documentElement.dataset.theme)) === "light", "system light preference respected");
  await sys.ctx.close();

  const mobile = await open(375);
  const p = mobile.page;
  await p.goto(BASE + "/", { waitUntil: "networkidle" });
  const trigger = p.getByRole("button", { name: "Open menu" });
  check(await trigger.isVisible(), "mobile menu button visible");
  check(!(await p.locator("header").getByRole("link", { name: "Request a Demo" }).isVisible()), "header demo button hidden on phone");
  await trigger.click();
  const dialog = p.getByRole("dialog", { name: "Site menu" });
  await dialog.waitFor();
  check(await p.evaluate(() => Boolean(document.activeElement?.closest('[role="dialog"]'))), "mobile menu takes focus");
  check(await dialog.getByRole("button", { name: /Switch to/ }).isVisible(), "theme toggle in mobile menu");
  await p.keyboard.press("Escape");
  await dialog.waitFor({ state: "detached" });
  check(await p.evaluate(() => document.activeElement?.getAttribute("aria-label") === "Open menu"), "Escape closes menu and returns focus");
  await trigger.click();
  await p.getByRole("dialog").getByRole("link", { name: /^About/ }).click();
  await p.waitForURL("**/about");
  await p.getByRole("dialog", { name: "Site menu" }).waitFor({ state: "detached", timeout: 3000 }).catch(() => {});
  check((await p.getByRole("dialog", { name: "Site menu" }).count()) === 0, "mobile menu closes after navigating");
  await mobile.ctx.close();
}

// ── 4. Interactive components ───────────────────────────────────────────
log("4. interactive components");
if (run(4)) {
  const { ctx, page, errors } = await open(1440);
  await page.goto(BASE + "/", { waitUntil: "networkidle" });

  // Hero dashboard.
  const hero = page.locator("figure").first();
  await hero.locator("select").selectOption("wholesale");
  check(await visibleSoon(hero.getByText("Rs 214,800").first()), "dashboard company switch");
  await hero.getByRole("tab", { name: "Purchases" }).click();
  check((await hero.getByRole("tab", { name: "Purchases" }).getAttribute("aria-selected")) === "true", "dashboard metric tab");
  const chart = hero.getByRole("slider").first();
  await chart.focus();
  const v1 = await chart.getAttribute("aria-valuetext");
  await page.keyboard.press("ArrowLeft");
  check((await chart.getAttribute("aria-valuetext")) !== v1, "chart readable with arrow keys");

  // Connected flow.
  const solution = page.locator('section[aria-labelledby="solution-title"]');
  await solution.getByRole("tab", { name: "Purchases" }).click();
  check(await visibleSoon(solution.getByText("Accounts Payable credited")), "connected flow switches");

  // Feature explorer.
  const feat = page.locator("#features");
  await feat.getByRole("group", { name: "Filter features" }).getByRole("button", { name: /^Finance/ }).click();
  await feat.getByRole("button", { name: /^CSV exports/ }).click();
  check(await visibleSoon(feat.getByRole("heading", { name: "CSV exports" })), "feature explorer detail");
  check((await feat.getByRole("list", { name: "Features" }).locator("li").count()) === 6, "feature category filter");

  // Module showcase.
  const mods = page.locator("#modules");
  await mods.getByRole("tab", { name: "Accounting" }).click();
  check(await visibleSoon(mods.getByRole("heading", { name: "Accounting" })), "module showcase switches");
  await mods.getByRole("tab", { name: "Accounting" }).press("ArrowDown");
  check(await visibleSoon(mods.getByRole("heading", { name: "Reports & Analytics" })), "module tabs keyboard");

  // Workflows.
  const wf = page.locator("#workflow");
  await wf.scrollIntoViewIfNeeded();
  await wf.getByRole("button", { name: "Next step" }).click();
  check(await visibleSoon(wf.getByRole("heading", { name: "Purchase Invoice" })), "workflow next step");
  await wf.getByRole("button", { name: /Accounting Journal Created/ }).click();
  check(await visibleSoon(wf.getByText("Journal for this step")), "workflow step shows journal");
  await wf.getByRole("tab", { name: "Returns" }).click();
  check(await visibleSoon(wf.getByRole("heading", { name: "Sale Return" })), "returns workflow");
  await wf.getByRole("tab", { name: "Point of Sale" }).click();
  check((await wf.getByRole("list").first().locator("li").count()) === 7, "POS workflow has 7 steps");

  // Analytics.
  const reports = page.locator("#reports");
  await reports.scrollIntoViewIfNeeded();
  await reports.getByRole("tab", { name: "Profit & loss" }).click();
  check(await visibleSoon(reports.getByText("Net margin")), "analytics view switch");
  await reports.getByRole("button", { name: "Show data table" }).click();
  check(await visibleSoon(reports.getByRole("cell", { name: "Net profit" }).first()), "analytics data table");
  await reports.getByRole("tab", { name: "Revenue trend" }).click();
  await reports.getByLabel("Period").first().selectOption("30");
  check(await visibleSoon(reports.getByText("Net sales · 30 days")), "analytics period filter");

  // Report gallery: 20 reports, each opens the viewer.
  const reportButtons = reports.locator('section[aria-labelledby^="rg-"] button');
  check((await reportButtons.count()) === 20, "report gallery lists 20 reports");
  await reports.locator('section[aria-labelledby^="rg-"]').getByRole("button", { name: "Payables aging" }).click();
  check(await visibleSoon(reports.locator("p", { hasText: /^Payables aging$/ }).first()), "report gallery opens report");

  // Screen gallery.
  const gal = page.locator("#product");
  await gal.scrollIntoViewIfNeeded();
  const cards = gal.locator("ul > li");
  check((await cards.count()) === 24, "gallery has 24 screens", await cards.count());
  const galleryFilters = gal.getByRole("group", { name: "Filter screens by category" });
  await galleryFilters.getByRole("button", { name: /^Accounting/ }).click();
  await page.waitForTimeout(500);
  check((await cards.count()) === 5, "gallery category filter", await cards.count());
  await gal.getByRole("button", { name: /Trial balance/ }).click();
  const viewer = page.getByRole("dialog");
  check(await visibleSoon(viewer.getByText("Balanced: difference Rs 0")), "gallery opens screen in viewer");
  await viewer.getByRole("button", { name: /^Next/ }).focus();
  await page.keyboard.press("ArrowRight");
  check(await visibleSoon(viewer.getByRole("heading", { name: /^Customer ledger · / })), "viewer arrow-key navigation");
  await viewer.getByRole("button", { name: /Previous/ }).click();
  check(await visibleSoon(viewer.getByRole("heading", { name: /^Trial balance · / })), "viewer previous button");
  await page.keyboard.press("Escape");
  check(await viewer.waitFor({ state: "detached", timeout: 3000 }).then(() => true, () => false), "viewer closes with Escape");

  // POS sale inside the viewer.
  await galleryFilters.getByRole("button", { name: /^All/ }).click();
  await gal.getByRole("button", { name: /POS checkout/ }).click();
  const pos = page.getByRole("dialog").first();
  await pos.getByRole("button", { name: /^Add Cooking Oil/ }).click();
  await pos.getByRole("button", { name: /^Pay Rs/ }).click();
  await pos.getByRole("dialog", { name: "Payment" }).getByRole("button", { name: "Complete sale" }).click();
  check(await visibleSoon(pos.getByText(/SI-00129 posted \(preview\)/)), "POS checkout completes locally");
  await page.keyboard.press("Escape");
  await page.keyboard.press("Escape");

  // Sales invoice list actions.
  await gal.getByRole("button", { name: /Sale invoice list/ }).click();
  const list = page.getByRole("dialog").first();
  await list.getByRole("button", { name: "Actions for SI-00126" }).click();
  await list.getByRole("button", { name: "Post", exact: true }).click();
  check(await visibleSoon(list.getByText("SI-00126 posted")), "invoice list row action");
  await page.keyboard.press("Escape");

  // Ledger.
  await gal.getByRole("button", { name: /Vendor ledger/ }).click();
  const ledger = page.getByRole("dialog").first();
  check(await visibleSoon(ledger.getByText(/Closing balance \(you owe\)/)), "vendor ledger opens on vendor view");
  await page.keyboard.press("Escape");

  // FAQ.
  const faq = page.locator("#faq");
  check((await faq.getByRole("button").count()) === 20, "FAQ has 20 questions", await faq.getByRole("button").count());
  const q = faq.getByRole("button", { name: "Does Vantra ERP support manufacturing?" });
  await q.click();
  check((await q.getAttribute("aria-expanded")) === "true" && (await visibleSoon(faq.getByText("outside the documented current scope").first())), "FAQ accordion");

  // Reports page CSV.
  await page.goto(BASE + "/reports", { waitUntil: "networkidle" });
  await scrollThrough(page);
  await page.getByRole("button", { name: "Stock valuation" }).first().click();
  const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "CSV" }).first().click()]);
  const csv = readFileSync(await download.path(), "utf8");
  check(download.suggestedFilename() === "vantra-demo-stock-valuation.csv" && csv.startsWith("Product,Qty,Avg cost,Value") && csv.includes("1061093"), "report CSV export", download.suggestedFilename());
  check(errors.length === 0, "no console errors during interactions", errors.slice(0, 3).join(" | "));
  await ctx.close();
}

// ── 5. Contact forms ────────────────────────────────────────────────────
log("5. contact forms");
if (run(5)) {
  const { ctx, page } = await open(1440);
  await page.goto(BASE + "/contact", { waitUntil: "networkidle" });
  const section = page.locator("#contact");
  let form = section.locator("form");
  check((await form.getByLabel("Inquiry type").inputValue()) === "Product demonstration", "demo form defaults inquiry type");
  await form.getByRole("button", { name: "Request a Demo" }).click();
  check(await page.getByRole("alert").filter({ hasText: "Please fix" }).isVisible(), "empty form shows error summary");
  check(await page.evaluate(() => document.activeElement?.getAttribute("aria-invalid") === "true"), "focus moves to first invalid field");
  await form.getByLabel("Your name").fill("Test Person");
  await form.getByLabel("Business name").fill("Test Traders");
  await form.getByLabel("Email").fill("bad@");
  await form.getByLabel("Business type").selectOption("Retail");
  await form.getByRole("button", { name: "Request a Demo" }).click();
  check(await page.getByText("Please enter a valid email address").isVisible(), "invalid email rejected");
  await form.getByLabel("Email").fill("test@traders.example");
  await form.getByLabel("Phone").fill("12ab");
  await form.getByRole("button", { name: "Request a Demo" }).click();
  check(await page.getByText("Please enter a valid phone number").isVisible(), "invalid phone rejected");
  await form.getByLabel("Phone").fill("+92 300 1234567");

  if (EXPECT_WA) {
    const [popup] = await Promise.all([page.waitForEvent("popup"), form.getByRole("button", { name: "Request a Demo" }).click()]);
    const url = popup.url();
    check(url.startsWith("https://api.whatsapp.com/") || url.startsWith(`https://wa.me/${EXPECT_WA}`), "WhatsApp opens", url.slice(0, 80));
    const link = await page.getByRole("link", { name: "Open WhatsApp" }).getAttribute("href");
    const text = decodeURIComponent(link?.split("?text=")[1] ?? "");
    check(link?.startsWith(`https://wa.me/${EXPECT_WA}?text=`) && text.startsWith("Hello Vantra ERP Team,") && text.includes("Company: Test Traders") && text.includes("I would like to discuss a product demonstration."), "WhatsApp link carries the templated inquiry", text.slice(0, 60));
    check(await page.getByText("not sent until you press send").isVisible(), "no false 'sent' claim (WhatsApp)");
    check(await page.getByRole("link", { name: /Chat with the Vantra ERP team on WhatsApp/ }).isVisible(), "floating WhatsApp button shown");
  } else {
    await form.getByRole("button", { name: "Request a Demo" }).click();
    check(await page.getByText("no contact channel is set up").isVisible(), "unconfigured channel message");
    check(await page.getByText("Nothing has been sent").isVisible(), "no false 'sent' claim (unconfigured)");
    check((await page.locator('a[href^="https://wa.me"], a[href^="mailto:"], a[href^="tel:"]').count()) === 0, "no contact links when unconfigured");
    check((await page.getByRole("link", { name: /Chat with the Vantra ERP team on WhatsApp/ }).count()) === 0, "no floating WhatsApp button when unconfigured");
  }

  // Contact Sales form: message is required.
  await section.getByRole("tab", { name: "Contact Sales" }).click();
  form = section.locator("form");
  check((await form.getByLabel("Inquiry type").inputValue()) === "Sales inquiry", "sales form defaults inquiry type");
  await form.getByLabel("Your name").fill("Test Person");
  await form.getByLabel("Business name").fill("Test Traders");
  await form.getByLabel("Email").fill("test@traders.example");
  await form.getByLabel("Business type").selectOption("Wholesale");
  await form.getByRole("button", { name: "Contact Sales" }).click();
  check(await page.getByText("at least 10 characters").isVisible(), "sales form requires a message");
  await ctx.close();
}

// ── 6. Reduced motion: content is visible ───────────────────────────────
log("6. reduced motion");
if (run(6)) {
  const { ctx, page } = await open(1440, { reducedMotion: "reduce" });
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await scrollThrough(page);
  const hidden = await page.evaluate(() => [...document.querySelectorAll("main h2, main h3")].filter((h) => Number(getComputedStyle(h.closest(".reveal") ?? h).opacity) < 0.5).length);
  check(hidden === 0, "reduced motion: all headings visible", hidden);
  await ctx.close();
}

await browser.close();

const failed = results.filter((r) => !r.ok);
for (const r of results) if (!r.ok || process.env.QA_VERBOSE) console.log(`${r.ok ? "PASS" : "FAIL"}  ${r.name}${r.detail !== "" ? `  — ${r.detail}` : ""}`);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
