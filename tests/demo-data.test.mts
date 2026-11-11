// The demo data must reconcile the way the ERP's books do, so the previews
// never show figures an accountant would catch out.
import { test } from "node:test";
import assert from "node:assert/strict";
import { dailySales, demoAccounts, demoCompanies, demoCustomers, demoDays, demoJournals, demoProducts, demoVendors, getTopProducts, salesByProduct } from "../src/data/demo-data.ts";

const balanceOf = (name: string) => demoAccounts.find((a) => a.name === name)?.balance ?? NaN;

test("trial balance nets to zero", () => {
  assert.equal(demoAccounts.reduce((s, a) => s + a.balance, 0), 0);
});

test("every demo journal balances", () => {
  for (const j of demoJournals) {
    const dr = j.lines.reduce((s, l) => s + l.debit, 0);
    const cr = j.lines.reduce((s, l) => s + l.credit, 0);
    assert.equal(dr, cr, j.number);
  }
});

test("stock valuation equals the Inventory account", () => {
  const value = demoProducts.reduce((s, p) => s + (p.stock.main + p.stock.city) * p.avgCost, 0);
  assert.equal(value, balanceOf("Inventory"));
  assert.equal(demoCompanies[0].kpis.stockValue, value);
});

test("receivables aging equals customer balances and the receivable account", () => {
  for (const c of demoCustomers) assert.equal(c.aging.reduce((s, v) => s + v, 0), c.balance, c.name);
  assert.equal(demoCustomers.reduce((s, c) => s + c.balance, 0), balanceOf("Accounts Receivable"));
  assert.equal(demoCompanies[0].kpis.receivables, balanceOf("Accounts Receivable"));
  assert.equal(demoCompanies[0].kpis.payables, -balanceOf("Accounts Payable"));
});

test("balance sheet balances (assets = liabilities + equity + profit)", () => {
  const sum = (type: string) => demoAccounts.filter((a) => a.type === type).reduce((s, a) => s + a.balance, 0);
  const assets = sum("Assets");
  const liabilitiesAndEquity = -(sum("Liabilities") + sum("Equity"));
  const profit = -(sum("Income") + sum("Expenses"));
  assert.equal(assets, liabilitiesAndEquity + profit);
});

test("dashboard trend matches the daily sales report", () => {
  const last14 = dailySales.slice(-14);
  assert.deepEqual(last14.map((d) => d.day), demoDays);
  assert.deepEqual(demoCompanies[0].sales, last14.map((d) => d.gross - d.returns));
  const november = dailySales.filter((d) => d.day.endsWith("Nov")).reduce((s, d) => s + d.gross - d.returns, 0);
  assert.equal(demoCompanies[0].kpis.salesMonth, november);
  assert.equal(demoCompanies[0].kpis.salesToday, last14[13].gross - last14[13].returns);
});

test("top products come from the sales-by-product report", () => {
  const top = getTopProducts();
  assert.equal(top.length, 5);
  for (const p of top) assert.ok(salesByProduct.some((s) => s.product === p.name && s.revenue === p.revenue));
});

test("vendor balances add up to Accounts Payable", () => {
  assert.equal(demoVendors.reduce((s, v) => s + v.balance, 0), -balanceOf("Accounts Payable"));
});

test("each demo company's today and month figures match its own chart", () => {
  const novemberDays = demoDays.filter((d) => d.endsWith("Nov")).length;
  for (const c of demoCompanies) {
    assert.equal(c.sales.length, 14, c.name);
    assert.equal(c.purchases.length, 14, c.name);
    assert.equal(c.kpis.salesToday, c.sales[13], c.name);
    assert.equal(c.kpis.salesMonth, c.sales.slice(-novemberDays).reduce((s, v) => s + v, 0), c.name);
  }
});

test("posted demo purchase journal matches the purchase it came from", () => {
  const pi = demoJournals.find((j) => j.source === "PI-00047");
  assert.ok(pi);
  const ap = pi.lines.find((l) => l.account === "Accounts Payable")?.credit;
  assert.equal(ap, 148090);
  assert.equal(pi.lines.find((l) => l.account === "Inventory")?.debit, 125500);
});

test("invoice SI-00128 agrees everywhere it appears", async () => {
  const { recentDocuments } = await import("../src/data/demo-data.ts");
  const lines = [
    { id: "p1", qty: 12, disc: 2 },
    { id: "p3", qty: 5, disc: 0 },
    { id: "p4", qty: 40, disc: 0 },
  ].map((l) => {
    const p = demoProducts.find((x) => x.id === l.id)!;
    const net = p.price * l.qty * (1 - l.disc / 100);
    return { net, tax: (net * p.taxPercent) / 100, cost: p.avgCost * l.qty };
  });
  const net = lines.reduce((s, l) => s + l.net, 0);
  const tax = lines.reduce((s, l) => s + l.tax, 0);
  const cost = lines.reduce((s, l) => s + l.cost, 0);
  const journal = demoJournals.find((j) => j.source === "SI-00128")!;
  const amount = (account: string, side: "debit" | "credit") => journal.lines.find((l) => l.account === account)?.[side];
  assert.equal(amount("Sales", "credit"), net);
  assert.equal(amount("Sales Tax Payable", "credit"), tax);
  assert.equal(amount("Accounts Receivable", "debit"), net + tax);
  assert.equal(amount("Cost of Goods Sold", "debit"), cost);
  assert.equal(amount("Inventory", "credit"), cost);
  assert.equal(recentDocuments.find((d) => d.number === "SI-00128")?.amount, net + tax);
});

// ── Report data (added with the 20-report showcase) ────────────────────────
test("sales by product, by customer and by category all add up to the 30-day net sales", async () => {
  const { salesByCustomer } = await import("../src/data/demo-data.ts");
  const net30 = dailySales.reduce((s, d) => s + d.gross - d.returns, 0);
  assert.equal(salesByProduct.reduce((s, p) => s + p.revenue, 0), net30);
  assert.equal(salesByCustomer.reduce((s, c) => s + c.gross - c.returns, 0), net30);
  assert.equal(salesByCustomer.reduce((s, c) => s + c.returns, 0), dailySales.reduce((s, d) => s + d.returns, 0));
  assert.equal(salesByCustomer.reduce((s, c) => s + c.invoices, 0), dailySales.reduce((s, d) => s + d.invoices, 0));
  assert.equal(salesByProduct.length, demoProducts.length, "every product appears once");
});

test("sales-by-product cost is quantity × average cost", () => {
  for (const row of salesByProduct) {
    const product = demoProducts.find((p) => p.name === row.product);
    assert.ok(product, row.product);
    assert.equal(row.cost, row.qty * product.avgCost, row.product);
    assert.equal(row.category, product.category, row.product);
  }
});

test("payables aging adds up to vendor balances and Accounts Payable", () => {
  for (const v of demoVendors) assert.equal(v.aging.reduce((s, x) => s + x, 0), v.balance, v.name);
  assert.equal(demoVendors.reduce((s, v) => s + v.balance, 0), -balanceOf("Accounts Payable"));
});

test("purchases by vendor and by product add up to the 14-day purchase trend", async () => {
  const { purchasesByVendor, purchasesByProduct } = await import("../src/data/demo-data.ts");
  const total = demoCompanies[0].purchases.reduce((s, v) => s + v, 0);
  assert.equal(purchasesByVendor.reduce((s, v) => s + v.net, 0), total);
  assert.equal(purchasesByProduct.reduce((s, p) => s + p.net, 0), total);
  assert.equal(demoCompanies[0].purchases[13], demoJournals.find((j) => j.source === "PI-00047")?.lines.find((l) => l.account === "Inventory")?.debit);
});

test("stock movement closes at the current stock on hand", async () => {
  const { stockMovement } = await import("../src/data/demo-data.ts");
  assert.equal(stockMovement.length, demoProducts.length);
  for (const m of stockMovement) {
    const product = demoProducts.find((p) => p.id === m.productId);
    assert.ok(product, m.productId);
    assert.ok(m.opening >= 0);
    assert.equal(m.opening + m.in - m.out, product.stock.main + product.stock.city, product.name);
    assert.equal(m.out, salesByProduct.find((s) => s.product === product.name)?.qty, "out = quantity sold");
  }
});

test("cash and bank close at their account balances", async () => {
  const { cashBankSummary } = await import("../src/data/demo-data.ts");
  for (const row of cashBankSummary) assert.equal(row.opening + row.in - row.out, balanceOf(row.account), row.account);
});

test("POS receipts split into cash and bank", async () => {
  const { posDailySummary } = await import("../src/data/demo-data.ts");
  for (const d of posDailySummary) assert.equal(d.cash + d.bank, d.sales, d.day);
});

test("invoice profitability for SI-00128 matches its journal", async () => {
  const { invoiceProfitability } = await import("../src/data/demo-data.ts");
  const row = invoiceProfitability.find((r) => r.invoice === "SI-00128");
  const journal = demoJournals.find((j) => j.source === "SI-00128");
  assert.equal(row?.revenue, journal?.lines.find((l) => l.account === "Sales")?.credit);
  assert.equal(row?.cost, journal?.lines.find((l) => l.account === "Cost of Goods Sold")?.debit);
  for (const r of invoiceProfitability) assert.ok(r.cost < r.revenue, r.invoice);
});
