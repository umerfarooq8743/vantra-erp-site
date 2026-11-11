import type { TechItem } from "@/types/product";

// The ERP's documented stack (DOCUMENTATION.md §2, 2026-11-09). This marketing
// website is a separate Next.js application and does not use this architecture.
export const techStack: TechItem[] = [
  { name: "Angular", version: "21.2", role: "Single-page app: standalone components, signals, OnPush", layer: "Frontend" },
  { name: "TypeScript", version: "5.9", role: "One typed language on client and server", layer: "Frontend" },
  { name: "RxJS", version: "7.8", role: "HTTP and async streams; cancels stale list requests", layer: "Frontend" },
  { name: "Sass", version: "1.99", role: "Design tokens and an in-house UI kit, no CSS framework", layer: "Frontend" },
  { name: "Node.js", version: "20+", role: "API runtime (developed and tested on v24)", layer: "Backend" },
  { name: "Express", version: "4.22", role: "HTTP API under /api/v1 with one response shape", layer: "Backend" },
  { name: "TypeScript", version: "5.9", role: "Services, DTOs and domain rules, type-checked", layer: "Backend" },
  { name: "MySQL", version: "8", role: "One schema; every tenant table carries companyId", layer: "Database" },
  { name: "Sequelize", version: "6.37", role: "ORM with decorated models and append-only migrations", layer: "Database" },
  { name: "JWT", role: "8-hour sessions in an HttpOnly cookie, sliding renewal, token versions", layer: "Security" },
  { name: "bcrypt", version: "6.0", role: "Password hashing", layer: "Security" },
  { name: "Helmet", version: "7.2", role: "Security headers on the API", layer: "Security" },
  { name: "CORS", version: "2.8", role: "Strict allowed origin in production", layer: "Security" },
  { name: "Express Rate Limit", version: "7.5", role: "Login and recovery attempts limited per IP", layer: "Security" },
  { name: "Nodemailer", version: "10.2", role: "Invitation, reset and notice emails", layer: "Communication" },
  { name: "SMTP", role: "Mail delivery with STARTTLS; dev outbox when not configured", layer: "Communication" },
  { name: "Node.js Test Runner", role: "API test suites on an isolated test database", layer: "Testing" },
  { name: "Playwright", version: "1.64", role: "Browser end-to-end tests", layer: "Testing" },
  { name: "ESLint", version: "9.39", role: "Server linting", layer: "Testing" },
];

export const techLayers = ["Frontend", "Backend", "Database", "Security", "Communication", "Testing"] as const;

/** This marketing website (not the ERP). */
export const websiteStack = [
  { name: "Next.js 16 (App Router)", role: "Static pages, metadata, sitemap" },
  { name: "React 19", role: "Server components; client components only for interaction" },
  { name: "TypeScript (strict)", role: "Typed content and components" },
  { name: "Tailwind CSS 4", role: "Design tokens, light and dark themes" },
  { name: "Framer Motion", role: "Interactions and transitions" },
  { name: "Lucide", role: "Icons" },
];

/** The documented request pipeline for a company-scoped route. */
export const requestFlow = [
  { label: "Browser", detail: "Angular SPA. The page calls the API through the HTTP layer." },
  { label: "API interceptor", detail: "Adds the HttpOnly session cookie and the x-company-id header." },
  { label: "Express middleware", detail: "helmet, CORS and JSON parsing; rate limits on sign-in routes." },
  { label: "Authentication", detail: "verifyToken checks the JWT and its token version; renews sessions past half-life." },
  { label: "Company context", detail: "companyContext resolves the company and verifies active membership." },
  { label: "Permission verification", detail: "can('module.action') checks the role’s permissions for the route." },
  { label: "DTO validation", detail: "Request bodies are validated; unknown fields are stripped." },
  { label: "Business services", detail: "Document, stock, ledger and payment services apply the domain rules." },
  { label: "Database transactions", detail: "Multi-table writes run in one transaction: all or nothing." },
  { label: "MySQL", detail: "Every query is scoped to the company." },
] as const;

export const designDecisions = [
  { title: "Multi-company by design", text: "The company comes from a header and membership is checked on every request; a company id in a request body could be forged." },
  { title: "Company-level data isolation", text: "Every tenant table carries the company id and every query is scoped to it; tests try company A’s ids from company B." },
  { title: "Centralized permissions", text: "One permission catalogue (module.action) serves both the server guards and the interface." },
  { title: "Transaction-based operations", text: "Posting writes stock, journals and numbering inside one database transaction." },
  { title: "Shared document engine", text: "Eight document types share one table, one service and one form; behaviour comes from a registry." },
  { title: "Automatic posting rules", text: "The accounting effect of each document is one function, so books balance and rules are easy to audit." },
  { title: "Append-only migrations", text: "Schema changes are new migrations; shipped migrations are never edited." },
  { title: "Settings drive runtime", text: "Numbering, timezone, printing and currency change behaviour without code changes." },
];

export const engines = [
  { name: "Document engine", text: "8 document types · draft → posted → void · atomic numbering" },
  { name: "Posting rules", text: "One balanced journal per posted document" },
  { name: "Stock service", text: "Signed movements, on-hand balances, moving-average cost" },
  { name: "Ledger service", text: "Chart balances, trial balance, account and party ledgers" },
  { name: "Report engine", text: "20 report definitions with filters, totals and charts" },
  { name: "Activity service", text: "Field-level audit trail that never blocks the action" },
];
