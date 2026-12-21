# Vantra ERP — product showcase website

Marketing and product showcase site for **Vantra ERP** (formerly Cuba POS V2), a multi-company trading ERP for retail, wholesale and distribution businesses.

> **This site is a showcase.** It exists to give visitors a clear idea of the software: every module, page and screen is open to explore, and no sign-up or login is ever asked for. Visitors who want software like it are sent to the contact form (“Get software like this”). The wording lives in `src/data/showcase-notice.ts`.

This is a **separate, static, frontend-only** Next.js application. It does not contain, modify or connect to the ERP (Angular + Express + MySQL). It has no database, no backend, no server actions and no secrets.

All product claims come from the ERP's own documentation (`DOCUMENTATION.md`, `AUDIT_REPORT.md`, `PLAN.md`, `WORKLOG.md`, revised 2026-11-09). Product screens are recreated in React and use synthetic demonstration data.

## What is on the site

- **Homepage story:** hero with a live dashboard → about → before/after problems → connected flows → 20 features → 7 modules → 4 workflows (purchase, sales, returns, POS) with debit/credit effects → 10-step getting-started journey → benefits → industries → analytics (8 interactive charts) and all 20 reports → a 24-screen product gallery → architecture → technology → comparison → 3 illustrative scenarios → “What businesses need” (testimonial-ready) → 20 FAQs → contact (Request a Demo / Contact Sales) → final CTA.
- **Pages:** `/features`, `/modules`, `/workflows`, `/reports`, `/security`, `/technology`, `/about`, `/contact`, `/privacy`, `/terms`, plus 404, error, sitemap, robots and a generated share image.
- **Themes:** dark (default) and light, toggled in the header and remembered per browser; the system preference is used until the visitor chooses. Applied before first paint, so there is no flash.
- **Intro splash:** an animated logo sequence (CSS/SVG, no JavaScript bundle) shown once per browser session, skipped for visitors who prefer reduced motion; click or Esc skips it.

## Stack

- Next.js 16.4 (App Router, Turbopack, Cache Components, static prerendering), React 19.3, TypeScript (strict)
- Tailwind CSS 4 with design tokens as CSS variables (`src/app/globals.css`), light and dark
- Framer Motion 14 for interactions (tabs, dialogs, menus, gallery, workflow, charts); scroll reveals, the splash and ambient motion are CSS-only
- Lucide icons; fonts via `next/font`: Plus Jakarta Sans, Inter, JetBrains Mono
- Charts are small hand-written SVG components (no chart library) to keep JavaScript light

## Run locally

```bash
npm install
cp .env.example .env.local   # optional: add contact details
npm run dev                  # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## Configuration

Product identity, URLs, SEO defaults and contact channels live in **`src/data/site-config.ts`**. Contact values come from public environment variables (see `.env.example`). Nothing is invented when a value is missing.

| Variable | Purpose | When empty |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, robots, Open Graph | Uses Vercel's production URL, else `http://localhost:3000` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Forms open WhatsApp with the inquiry; floating WhatsApp button | WhatsApp is hidden; forms fall back to email |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Email link; form fallback opens the visitor's email app | Hidden |
| `NEXT_PUBLIC_CONTACT_PHONE` | Tap-to-call link | Hidden |
| `NEXT_PUBLIC_BUSINESS_ADDRESS` | Footer and contact section | Hidden |

WhatsApp numbers must be in international format (country code first, e.g. `+923001234567`). Invalid values are rejected and no link is built. The inquiry follows the agreed template (“Hello Vantra ERP Team, …”) and includes name, company, business type, inquiry type, email, phone and message. When no channel is configured, the form still validates, lets the visitor copy the message, and says plainly that nothing was sent. The website never stores inquiries and never sends email itself.

Not configured on purpose: the owning company name (not filled in in the ERP docs), social links (none verified) and the GitHub repository link (the repository returned 404, so it is not linked). Set them in `site-config.ts` once verified.

## Deploy to Vercel

1. Push this folder to a Git repository and import it in Vercel (framework preset: Next.js; defaults are correct).
2. Add the environment variables above under Project → Settings → Environment Variables.
3. Deploy. Every route is prerendered as static HTML; no server resources are required.

## Security

The site is static, keeps no data and has no secrets. `next.config.ts` sends these headers on every route:

| Header | Value / purpose |
|---|---|
| `Content-Security-Policy` | Only same-origin scripts, styles, fonts, images and connections; no plugins; no framing (`frame-ancestors 'none'`). `'unsafe-inline'` is needed for Next's inline bootstrap, the theme/splash script and JSON-LD without nonces (nonces would force dynamic rendering). |
| `X-Frame-Options` | `DENY` |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | Camera, microphone, geolocation, payment, USB and topics disabled |
| `Cross-Origin-Opener-Policy` | `same-origin-allow-popups`, so the WhatsApp hand-off can still open |

`X-Powered-By` is removed. HTTPS and HSTS come from the host. If you add analytics or another third-party script, add its origin to the CSP; the QA script fails on any CSP violation because it treats console errors as failures.

## Project structure

```
src/
  app/            routes, layout (theme + splash script), sitemap.ts, robots.ts, opengraph-image.tsx, icon.svg
  components/
    layout/       navbar (transparent → glass, active section), mobile navigation, footer, logo, splash,
                  floating WhatsApp, announcement bar
    sections/     homepage and page sections (feature explorer, module showcase, workflow stepper,
                  report gallery, scenario explorer, connected flow …)
    product/      recreated ERP screens and the lazy-loading registry; screen gallery with viewer
    charts/       line chart, grouped bars, analytics showcase
    ui/           button, card, badge, tabs, accordion, modal, form field, theme toggle, JSON-LD …
    animations/   CSS scroll reveal, count-up, Framer Motion provider
    forms/        inquiry form (Request a Demo / Contact Sales)
  data/           site-config, navigation, features, modules, workflows, scenarios, industries, reports,
                  technology, FAQ, testimonials, screenshots, product facts, demo data
  hooks/          use-theme, use-active-section
  lib/            metadata + structured data, report tables, validation, WhatsApp links, theme script, utils
  styles/         splash.css
  types/          content and contact types
tests/            unit tests (Node test runner)
scripts/          qa.mjs, mutation.mjs, splash-shots.mjs, screenshot helpers
```

To change wording, edit `src/data/*`. To add real customer testimonials, add approved entries to `src/data/testimonials.ts`; the section switches over automatically.

## Quality checks

| Command | What it does |
|---|---|
| `npm run typecheck` | Strict TypeScript |
| `npm run lint` | ESLint (Next.js core web vitals + TypeScript rules) |
| `npm test` | Unit tests: form validation and the inquiry template, WhatsApp/email/phone links, the 20 report tables, and that the demo data reconciles like real books (trial balance, stock valuation = Inventory, aging = receivables/payables, sales by product/customer/category = net sales, cash & bank = ledger) |
| `node scripts/mutation.mjs` | Mutation testing: breaks the validation, link and demo-data code one change at a time and checks the tests notice |
| `npm run check` | Typecheck + lint + unit tests |
| `node scripts/qa.mjs` | Browser QA against `next start -p 3100`: every route at 320–1440 px in both themes (overflow, console errors), SEO tags, structured data, ids, labels, links, security headers, keyboard, theme toggle and persistence, mobile menu, gallery and viewer, analytics, reports and CSV, workflows, explorers, both forms, reduced motion. Set `EXPECT_WHATSAPP=<digits>` when the build has a WhatsApp number |
| `node scripts/splash-shots.mjs <dir>` | Captures the splash in both themes and checks it shows once per session and never with reduced motion |

The browser scripts use `playwright-core` with the installed Chrome (`CHROME_PATH` to override).

## Content rules

- No testimonials, customer names, logos, case studies, ratings, pricing, user counts, certifications or uptime claims: none are documented. Scenarios are labelled illustrative; the QA baseline is labelled as documentation-reported.
- Manufacturing, CRM and SMS/WhatsApp messaging are described as outside the ERP's current scope. The WhatsApp button on this site is only a contact channel.
- Demo data must keep reconciling; `tests/demo-data.test.mts` and `tests/report-tables.test.mts` enforce it.

## Author

Designed and engineered by **Umer Farooq**, full-stack software engineer.

- Portfolio: <https://dev-umerfarooq.vercel.app>
- GitHub: [@umerfarooq8743](https://github.com/umerfarooq8743)
- LinkedIn: [umerfarooq-dev](https://www.linkedin.com/in/umerfarooq-dev)

The credit comes from one source, `src/data/author.ts`, and is rendered into the footer, the About page, page metadata (`author`, `creator`), JSON-LD (`Person`) and `/humans.txt`. Change it there and every mention follows.
