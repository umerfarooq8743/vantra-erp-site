import { test } from "node:test";
import assert from "node:assert/strict";
import { REPORTS, buildReport, isReportKey, toCsv, type ReportKey } from "../src/lib/report-tables.ts";
import { demoAccounts, demoProducts } from "../src/data/demo-data.ts";

const options = { period: 14 as const, warehouse: "all" as const };
const total = (key: ReportKey, column: number) => Number(buildReport(key, options).totals?.[column]);
const balance = (name: string) => demoAccounts.find((a) => a.name === name)?.balance ?? NaN;

test("all 20 documented reports exist, grouped 8 / 5 / 3 / 4", () => {
  assert.equal(REPORTS.length, 20);
  const count = (g: string) => REPORTS.filter((r) => r.group === g).length;
  assert.deepEqual([count("Sales"), count("Purchases"), count("Inventory"), count("Financial")], [8, 5, 3, 4]);
  assert.equal(new Set(REPORTS.map((r) => r.key)).size, 20);
});

test("every report builds rows, a chart and a summary with consistent column counts", () => {
  for (const r of REPORTS) {
    const t = buildReport(r.key, options);
    assert.ok(t.rows.length > 0, r.key);
    assert.ok(t.chart.length > 0, r.key);
    assert.ok(t.summary.length > 10, r.key);
    for (const row of t.rows) assert.equal(row.length, t.columns.length, `${r.key} row width`);
    if (t.totals) assert.equal(t.totals.length, t.columns.length, `${r.key} totals width`);
  }
});

test("column totals equal the sum of their rows", () => {
  for (const r of REPORTS) {
    const t = buildReport(r.key, options);
    if (!t.totals || t.emphasis) continue;
    t.columns.forEach((c, i) => {
      if (c.kind !== "money" && c.kind !== "count") return;
      if (typeof t.totals?.[i] !== "number") return;
      const sum = t.rows.reduce((s, row) => s + Number(row[i] || 0), 0);
      assert.equal(t.totals[i], sum, `${r.key}: ${c.label}`);
    });
  }
});

test("period filter changes the sales summary", () => {
  assert.equal(buildReport("sales-summary", { ...options, period: 7 }).rows.length, 7);
  assert.equal(buildReport("sales-summary", { ...options, period: 30 }).rows.length, 30);
});

test("stock valuation for all warehouses equals the Inventory account; per warehouse adds up", () => {
  assert.equal(total("stock-valuation", 3), balance("Inventory"));
  const main = Number(buildReport("stock-valuation", { ...options, warehouse: "main" }).totals?.[3]);
  const city = Number(buildReport("stock-valuation", { ...options, warehouse: "city" }).totals?.[3]);
  assert.equal(main + city, balance("Inventory"));
});

test("aging reports equal receivable and payable accounts", () => {
  assert.equal(total("receivables-aging", 6), balance("Accounts Receivable"));
  assert.equal(total("payables-aging", 6), -balance("Accounts Payable"));
  assert.equal(total("vendor-balances", 1), -balance("Accounts Payable"));
  assert.equal(total("customer-balances", 3), balance("Accounts Receivable"));
});

test("balance sheet balances and P&L profit flows into equity", () => {
  const bs = buildReport("balance-sheet", options);
  const totalAssets = Number(bs.rows.find((r) => r[0] === "Total assets")?.[1]);
  assert.equal(Number(bs.totals?.[1]), totalAssets);
  const profitInBs = Number(bs.rows.find((r) => String(r[0]).includes("Profit for the period"))?.[1]);
  assert.equal(profitInBs, total("profit-loss", 1));
});

test("tax summary and cash & bank tie to the ledger", () => {
  assert.equal(total("tax-summary", 1), -balance("Sales Tax Payable") - balance("Input Tax"));
  assert.equal(total("cash-bank-summary", 4), balance("Cash") + balance("Bank"));
});

test("low stock lists exactly the products at or below the level", () => {
  const rows = buildReport("low-stock", options).rows;
  const expected = demoProducts.filter((p) => p.stock.main + p.stock.city <= 10).map((p) => p.name);
  assert.deepEqual(rows.map((r) => r[0]), expected);
});

test("CSV export has header, rows, totals and quotes commas", () => {
  const csv = toCsv(buildReport("vendor-balances", options));
  const lines = csv.split("\r\n");
  assert.equal(lines[0], "Vendor,Balance owed");
  assert.equal(lines.length, 1 + 3 + 1);
  assert.equal(lines.at(-1), `Total,${-balance("Accounts Payable")}`);
  const quoted = toCsv({ columns: [{ label: "A, B", kind: "text" }], rows: [['say "hi"']], totals: null, chart: [], summary: "" });
  assert.equal(quoted, '"A, B"\r\n"say ""hi"""');
});

test("isReportKey accepts only known keys", () => {
  assert.equal(isReportKey("profit-loss"), true);
  assert.equal(isReportKey("pricing"), false);
  assert.equal(isReportKey(undefined), false);
});

// ── Precise values (added after mutation testing) ─────────────────────────
const report = (key: ReportKey) => buildReport(key, options);

test("percentages are rounded to one decimal from the right figures", () => {
  const byProduct = report("sales-by-product");
  const rice = byProduct.rows.find((r) => r[0] === "Basmati Rice 5 kg");
  assert.equal(rice?.[5], 15.1); // (1,274,000 − 1,081,600) ÷ 1,274,000
  const inv = report("invoice-profitability");
  assert.equal(inv.totals?.[5], 14.3); // 42,412 ÷ 296,582
  assert.equal(inv.totals?.[4], 42412);
  const cat = report("sales-by-category");
  assert.equal(cat.rows[0][0], "Rice & Grains");
  assert.equal(cat.rows[0][4], 54.8); // 2,030,000 ÷ 3,706,370
  assert.equal(cat.totals?.[4], 100);
  const vendors = report("purchases-by-vendor");
  assert.equal(vendors.rows[0][3], 49.6); // 402,640 ÷ 811,140
  assert.equal(vendors.totals?.[3], 100);
  assert.equal(vendors.totals?.[2], 811140);
});

test("charts plot the right column", () => {
  const net30 = 3706370;
  assert.equal(report("sales-by-category").chart.reduce((s, c) => s + c.value, 0), net30);
  const sv = report("stock-valuation");
  assert.equal(sv.chart.length, demoProducts.filter((p) => p.stock.main + p.stock.city > 0).length, "zero-value products left out");
  assert.equal(sv.chart.reduce((s, c) => s + c.value, 0), balance("Inventory"));
  const sm = report("stock-movement");
  assert.equal(sm.rows[0][0], "Basmati Rice 5 kg");
  assert.deepEqual(sm.chart.map((c) => c.value), sm.rows.map((r) => r[3]), "chart shows units out");
});

test("purchase summary lists only days with purchases; chart shows all 14", () => {
  const ps = report("purchase-summary");
  assert.equal(ps.rows.length, 6);
  assert.ok(ps.rows.every((r) => Number(r[2]) > 0));
  assert.equal(ps.chart.length, 14);
});

test("statement rows are emphasised at headings and subtotals", () => {
  const pl = report("profit-loss");
  assert.deepEqual(pl.emphasis?.map((i) => pl.rows[i][0]), ["Net sales", "Gross profit"]);
  const bs = report("balance-sheet");
  assert.deepEqual(bs.emphasis?.map((i) => bs.rows[i][0]), ["Assets", "Total assets", "Liabilities", "Equity"]);
});

test("CSV trims the indentation used for statement sub-rows", () => {
  const lines = toCsv(report("balance-sheet")).split("\r\n");
  assert.ok(lines.includes(`Cash,${balance("Cash")}`));
  assert.ok(!lines.some((l) => l.startsWith(" ")));
});
