// Product facts from DOCUMENTATION.md and AUDIT_REPORT.md (both revised
// 2026-11-09). Keep this file in step with those documents.
import { author } from "./author.ts";

export const productFacts = {
  name: "Vantra ERP",
  formerName: "Cuba POS V2",
  version: "2.0.0",
  category: "Multi-company trading ERP",
  audience: ["Retail", "Wholesale", "Distribution"],
  audienceSummary: "Small and mid-sized trading businesses",
  maintainer: author.name,
  defaultCurrency: "PKR (Rs), configurable per company",
  documentsUpdated: "9 November 2026",
  auditUpdated: "9 November 2026",
  outOfScope: ["Manufacturing", "CRM", "SMS / WhatsApp messaging inside the ERP"],
  roadmap: ["Opening balances for customers, vendors and stock"],
} as const;

/** Documented counts, discovered from the code (AUDIT_REPORT §1, 2026-11-09). */
export const productCounts = [
  { value: "141", label: "API routes" },
  { value: "27", label: "Database models" },
  { value: "330", label: "Model fields" },
  { value: "75", label: "Frontend components" },
  { value: "20", label: "Reports" },
  { value: "8", label: "Document types" },
] as const;

/** What a new company gets on day one (DOCUMENTATION §5, §8.1). */
export const companyDefaults = ["An 18-account chart of accounts", "A “Main Warehouse”", "A “Walk-in Customer” for counter sales", "Five built-in roles, with the creator as Owner"];

/** Documented development QA baseline. Documentation-reported, not a certification. */
export const verificationEvidence = [
  { label: "API tests", value: "95/95", detail: "Passing in 12 suites on an isolated test database: tenant isolation, finance, auth and roles, wiring, settings, dates.", source: "AUDIT_REPORT Appendix C, 2026-11-09" },
  { label: "Browser tests", value: "13/13", detail: "Passing in Playwright, with 1 screenshot test skipped: sign-in, every sidebar page, key flows and phone layouts.", source: "AUDIT_REPORT Appendix C, 2026-11-09" },
  { label: "Report checks", value: "36/36", detail: "All 20 reports, P&L, a balanced balance sheet, stock value = inventory account, aging, tax and cash.", source: "AUDIT_REPORT Appendix C, 2026-10-17/18" },
  { label: "Web app advisories", value: "0", detail: "Known vulnerabilities in the web app’s dependencies after the Angular 21 upgrade.", source: "AUDIT_REPORT §11, finding #21" },
] as const;

export const verificationAreas = [
  { title: "Accounting checks", text: "Every posted document creates one balanced journal; the trial balance nets to zero." },
  { title: "Inventory checks", text: "Moving-average cost, oversell blocking and stock valuation equal to the Inventory account are covered by the finance suite." },
  { title: "Company isolation checks", text: "Company B using company A’s ids is refused across the modules." },
  { title: "Concurrency checks", text: "Simultaneous sales, receipts, double posting and document numbering are tested." },
  { title: "Browser checks", text: "Playwright opens every sidebar page and runs invoice, return, POS and settings flows at desktop and phone width." },
  { title: "Builds and lint", text: "Server TypeScript build and Angular production build; server lint reports 0 problems." },
];

/** Trust statements that the documentation supports. */
export const trustPoints = [
  { title: "Company-level data isolation", text: "Every request is checked against company membership, and every query is scoped to the company." },
  { title: "Server-side permission checks", text: "Module routes are guarded with module.action permissions on the server, not only hidden in the interface." },
  { title: "Transaction-based financial operations", text: "Stock, journals and numbering are written together, or not at all." },
  { title: "Automatic accounting journals", text: "Posting rules create the double entry, so the books balance by construction." },
  { title: "Password hashing", text: "Passwords are hashed with bcrypt; reset tokens are stored only as hashes." },
  { title: "Secure HttpOnly sessions", text: "Session tokens live in an HttpOnly cookie that page scripts cannot read." },
  { title: "Activity tracking", text: "Changes are logged with the user, their role and field-level values." },
  { title: "API and browser testing", text: "Automated API and browser suites run on an isolated test database." },
];
