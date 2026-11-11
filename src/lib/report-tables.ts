// Builds the 20 demo report tables from the synthetic dataset. Pure functions:
// the report viewer renders them and the unit tests check their totals.
import {
  cashBankSummary,
  dailySales,
  demoAccounts,
  demoCompanies,
  demoCustomers,
  demoDays,
  demoProducts,
  demoVendors,
  invoiceProfitability,
  LOW_STOCK_LEVEL,
  posDailySummary,
  purchasesByProduct,
  purchasesByVendor,
  salesByCustomer,
  salesByProduct,
  stockMovement,
  stockStatus,
} from "../data/demo-data.ts";

export type ReportKey =
  | "sales-summary"
  | "sales-by-customer"
  | "sales-by-product"
  | "sales-by-category"
  | "invoice-profitability"
  | "pos-daily-summary"
  | "receivables-aging"
  | "customer-balances"
  | "purchase-summary"
  | "purchases-by-vendor"
  | "purchases-by-product"
  | "payables-aging"
  | "vendor-balances"
  | "stock-valuation"
  | "stock-movement"
  | "low-stock"
  | "profit-loss"
  | "balance-sheet"
  | "cash-bank-summary"
  | "tax-summary";

export type ReportGroupName = "Sales" | "Purchases" | "Inventory" | "Financial";
export type ReportFilter = "period" | "warehouse" | "asof" | "range14" | "range30" | "range7";
export type ColumnKind = "text" | "money" | "count" | "percent";

export type ReportDef = { key: ReportKey; name: string; group: ReportGroupName; filter: ReportFilter; chart: "bars" | "hbars" };

export const REPORTS: ReportDef[] = [
  { key: "sales-summary", name: "Sales summary", group: "Sales", filter: "period", chart: "bars" },
  { key: "sales-by-customer", name: "Sales by customer", group: "Sales", filter: "range30", chart: "hbars" },
  { key: "sales-by-product", name: "Sales by product", group: "Sales", filter: "range30", chart: "hbars" },
  { key: "sales-by-category", name: "Sales by category", group: "Sales", filter: "range30", chart: "hbars" },
  { key: "invoice-profitability", name: "Invoice profitability", group: "Sales", filter: "range7", chart: "hbars" },
  { key: "pos-daily-summary", name: "POS daily summary", group: "Sales", filter: "range7", chart: "bars" },
  { key: "receivables-aging", name: "Receivables aging", group: "Sales", filter: "asof", chart: "bars" },
  { key: "customer-balances", name: "Customer balances", group: "Sales", filter: "asof", chart: "hbars" },
  { key: "purchase-summary", name: "Purchase summary", group: "Purchases", filter: "range14", chart: "bars" },
  { key: "purchases-by-vendor", name: "Purchases by vendor", group: "Purchases", filter: "range14", chart: "hbars" },
  { key: "purchases-by-product", name: "Purchases by product", group: "Purchases", filter: "range14", chart: "hbars" },
  { key: "payables-aging", name: "Payables aging", group: "Purchases", filter: "asof", chart: "bars" },
  { key: "vendor-balances", name: "Vendor balances", group: "Purchases", filter: "asof", chart: "hbars" },
  { key: "stock-valuation", name: "Stock valuation", group: "Inventory", filter: "warehouse", chart: "hbars" },
  { key: "stock-movement", name: "Stock movement", group: "Inventory", filter: "range30", chart: "hbars" },
  { key: "low-stock", name: "Low / out of stock", group: "Inventory", filter: "asof", chart: "hbars" },
  { key: "profit-loss", name: "Profit & Loss", group: "Financial", filter: "asof", chart: "bars" },
  { key: "balance-sheet", name: "Balance Sheet", group: "Financial", filter: "asof", chart: "bars" },
  { key: "cash-bank-summary", name: "Cash & bank summary", group: "Financial", filter: "range30", chart: "bars" },
  { key: "tax-summary", name: "Tax summary", group: "Financial", filter: "asof", chart: "bars" },
];

export function isReportKey(value: string | undefined): value is ReportKey {
  return REPORTS.some((r) => r.key === value);
}

export type Cell = string | number;
export type ReportTable = {
  columns: { label: string; kind: ColumnKind }[];
  rows: Cell[][];
  totals: Cell[] | null;
  /** Rows shown in a statement style (headings / subtotals), by row index. */
  emphasis?: number[];
  chart: { label: string; value: number }[];
  /** One plain-language sentence summarising the chart, for screen readers and the caption. */
  summary: string;
};

export type ReportOptions = { period: 7 | 14 | 30; warehouse: "all" | "main" | "city" };

const sum = (rows: Cell[][], i: number) => rows.reduce((s, r) => s + Number(r[i] || 0), 0);
const pct = (part: number, whole: number) => (whole ? Math.round((part / whole) * 1000) / 10 : 0);
const balance = (name: string) => demoAccounts.find((a) => a.name === name)?.balance ?? 0;
const BUCKETS = ["Current", "1–30", "31–60", "61–90", "90+"];
const money = (n: number) => `Rs ${Math.round(n).toLocaleString("en-US")}`;

export function buildReport(key: ReportKey, { period, warehouse }: ReportOptions): ReportTable {
  switch (key) {
    case "sales-summary": {
      const days = dailySales.slice(-period);
      const rows: Cell[][] = days.map((d) => [d.day, d.invoices, d.gross, d.returns, d.gross - d.returns]);
      return {
        columns: [{ label: "Date", kind: "text" }, { label: "Invoices", kind: "count" }, { label: "Gross sales", kind: "money" }, { label: "Returns", kind: "money" }, { label: "Net sales", kind: "money" }],
        rows,
        totals: ["Total", sum(rows, 1), sum(rows, 2), sum(rows, 3), sum(rows, 4)],
        chart: days.map((d) => ({ label: d.day, value: d.gross - d.returns })),
        summary: `Net sales of ${money(sum(rows, 4))} over the last ${period} days.`,
      };
    }
    case "sales-by-customer": {
      const rows: Cell[][] = salesByCustomer.map((c) => [c.customer, c.invoices, c.gross, c.returns, c.gross - c.returns]);
      return {
        columns: [{ label: "Customer", kind: "text" }, { label: "Invoices", kind: "count" }, { label: "Gross sales", kind: "money" }, { label: "Returns", kind: "money" }, { label: "Net sales", kind: "money" }],
        rows,
        totals: ["Total", sum(rows, 1), sum(rows, 2), sum(rows, 3), sum(rows, 4)],
        chart: salesByCustomer.map((c) => ({ label: c.customer, value: c.gross - c.returns })),
        summary: `The walk-in counter is the largest customer at ${money(salesByCustomer[0].gross)}.`,
      };
    }
    case "sales-by-product": {
      const rows: Cell[][] = salesByProduct.map((p) => [p.product, p.qty, p.revenue, p.cost, p.revenue - p.cost, pct(p.revenue - p.cost, p.revenue)]);
      const rev = sum(rows, 2);
      const profit = sum(rows, 4);
      return {
        columns: [{ label: "Product", kind: "text" }, { label: "Qty", kind: "count" }, { label: "Revenue", kind: "money" }, { label: "Cost", kind: "money" }, { label: "Profit", kind: "money" }, { label: "Margin", kind: "percent" }],
        rows,
        totals: ["Total", sum(rows, 1), rev, sum(rows, 3), profit, pct(profit, rev)],
        chart: salesByProduct.map((p) => ({ label: p.product, value: p.revenue - p.cost })),
        summary: `Gross profit of ${money(profit)} at a ${pct(profit, rev)}% margin.`,
      };
    }
    case "sales-by-category": {
      const map = new Map<string, { qty: number; revenue: number; cost: number }>();
      for (const p of salesByProduct) {
        const c = map.get(p.category) ?? { qty: 0, revenue: 0, cost: 0 };
        map.set(p.category, { qty: c.qty + p.qty, revenue: c.revenue + p.revenue, cost: c.cost + p.cost });
      }
      const rev = salesByProduct.reduce((s, p) => s + p.revenue, 0);
      const rows: Cell[][] = [...map.entries()].sort((a, b) => b[1].revenue - a[1].revenue).map(([name, c]) => [name, c.qty, c.revenue, c.revenue - c.cost, pct(c.revenue, rev)]);
      return {
        columns: [{ label: "Category", kind: "text" }, { label: "Qty", kind: "count" }, { label: "Revenue", kind: "money" }, { label: "Profit", kind: "money" }, { label: "Share", kind: "percent" }],
        rows,
        totals: ["Total", sum(rows, 1), sum(rows, 2), sum(rows, 3), 100],
        chart: rows.map((r) => ({ label: String(r[0]), value: Number(r[2]) })),
        summary: `${rows[0][0]} brings ${rows[0][4]}% of revenue.`,
      };
    }
    case "invoice-profitability": {
      const rows: Cell[][] = invoiceProfitability.map((i) => [i.invoice, i.customer, i.revenue, i.cost, i.revenue - i.cost, pct(i.revenue - i.cost, i.revenue)]);
      const profit = sum(rows, 4);
      return {
        columns: [{ label: "Invoice", kind: "text" }, { label: "Customer", kind: "text" }, { label: "Revenue", kind: "money" }, { label: "Cost", kind: "money" }, { label: "Profit", kind: "money" }, { label: "Margin", kind: "percent" }],
        rows,
        totals: ["Total", "", sum(rows, 2), sum(rows, 3), profit, pct(profit, sum(rows, 2))],
        chart: invoiceProfitability.map((i) => ({ label: i.invoice, value: i.revenue - i.cost })),
        summary: `Profit per invoice uses the cost recorded at posting; ${invoiceProfitability.length} latest invoices shown.`,
      };
    }
    case "pos-daily-summary": {
      const rows: Cell[][] = posDailySummary.map((d) => [d.day, d.receipts, d.sales, d.cash, d.bank]);
      return {
        columns: [{ label: "Date", kind: "text" }, { label: "Receipts", kind: "count" }, { label: "Sales", kind: "money" }, { label: "Cash", kind: "money" }, { label: "Bank", kind: "money" }],
        rows,
        totals: ["Total", sum(rows, 1), sum(rows, 2), sum(rows, 3), sum(rows, 4)],
        chart: posDailySummary.map((d) => ({ label: d.day, value: d.sales })),
        summary: `${sum(rows, 1)} counter receipts worth ${money(sum(rows, 2))} this week.`,
      };
    }
    case "receivables-aging": {
      const rows: Cell[][] = demoCustomers.map((c) => [c.name, ...c.aging, c.balance]);
      return {
        columns: [{ label: "Customer", kind: "text" }, ...BUCKETS.map((b) => ({ label: b, kind: "money" as const })), { label: "Total", kind: "money" }],
        rows,
        totals: ["Total", ...BUCKETS.map((_, i) => sum(rows, i + 1)), sum(rows, 6)],
        chart: BUCKETS.map((b, i) => ({ label: b, value: sum(rows, i + 1) })),
        summary: `${money(sum(rows, 6) - sum(rows, 1))} of ${money(sum(rows, 6))} receivable is past due.`,
      };
    }
    case "customer-balances": {
      const rows: Cell[][] = demoCustomers.map((c) => [c.name, c.creditDays, c.creditLimit, c.balance, c.creditLimit - c.balance]);
      return {
        columns: [{ label: "Customer", kind: "text" }, { label: "Credit days", kind: "count" }, { label: "Credit limit", kind: "money" }, { label: "Balance", kind: "money" }, { label: "Available", kind: "money" }],
        rows,
        totals: ["Total", "", sum(rows, 2), sum(rows, 3), sum(rows, 4)],
        chart: demoCustomers.map((c) => ({ label: c.name, value: c.balance })),
        summary: `Customers owe ${money(sum(rows, 3))} in total.`,
      };
    }
    case "purchase-summary": {
      const purchases = demoCompanies[0].purchases;
      const days = demoDays.map((day, i) => ({ day, net: purchases[i] })).filter((d) => d.net > 0);
      const rows: Cell[][] = days.map((d) => [d.day, 1, d.net]);
      return {
        columns: [{ label: "Date", kind: "text" }, { label: "Invoices", kind: "count" }, { label: "Net purchases", kind: "money" }],
        rows,
        totals: ["Total", sum(rows, 1), sum(rows, 2)],
        chart: demoDays.map((day, i) => ({ label: day, value: purchases[i] })),
        summary: `Purchases of ${money(sum(rows, 2))} before tax over 14 days.`,
      };
    }
    case "purchases-by-vendor": {
      const rows: Cell[][] = purchasesByVendor.map((v) => [v.vendor, v.invoices, v.net]);
      const total = sum(rows, 2);
      return {
        columns: [{ label: "Vendor", kind: "text" }, { label: "Invoices", kind: "count" }, { label: "Net purchases", kind: "money" }, { label: "Share", kind: "percent" }],
        rows: rows.map((r) => [...r, pct(Number(r[2]), total)]),
        totals: ["Total", sum(rows, 1), total, 100],
        chart: purchasesByVendor.map((v) => ({ label: v.vendor, value: v.net })),
        summary: `${purchasesByVendor[0].vendor} supplies ${pct(purchasesByVendor[0].net, total)}% of purchases.`,
      };
    }
    case "purchases-by-product": {
      const rows: Cell[][] = purchasesByProduct.map((p) => [p.product, p.qty, p.net, Math.round(p.net / p.qty)]);
      return {
        columns: [{ label: "Product", kind: "text" }, { label: "Qty", kind: "count" }, { label: "Net", kind: "money" }, { label: "Avg price", kind: "money" }],
        rows,
        totals: ["Total", sum(rows, 1), sum(rows, 2), ""],
        chart: purchasesByProduct.map((p) => ({ label: p.product, value: p.net })),
        summary: `${purchasesByProduct.length} products bought for ${money(sum(rows, 2))}.`,
      };
    }
    case "payables-aging": {
      const rows: Cell[][] = demoVendors.map((v) => [v.name, ...v.aging, v.balance]);
      return {
        columns: [{ label: "Vendor", kind: "text" }, ...BUCKETS.map((b) => ({ label: b, kind: "money" as const })), { label: "Total", kind: "money" }],
        rows,
        totals: ["Total", ...BUCKETS.map((_, i) => sum(rows, i + 1)), sum(rows, 6)],
        chart: BUCKETS.map((b, i) => ({ label: b, value: sum(rows, i + 1) })),
        summary: `${money(sum(rows, 1))} of ${money(sum(rows, 6))} payable is not yet due.`,
      };
    }
    case "vendor-balances": {
      const rows: Cell[][] = demoVendors.map((v) => [v.name, v.balance]);
      return {
        columns: [{ label: "Vendor", kind: "text" }, { label: "Balance owed", kind: "money" }],
        rows,
        totals: ["Total", sum(rows, 1)],
        chart: demoVendors.map((v) => ({ label: v.name, value: v.balance })),
        summary: `The business owes vendors ${money(sum(rows, 1))}.`,
      };
    }
    case "stock-valuation": {
      const rows: Cell[][] = demoProducts.map((p) => {
        const qty = warehouse === "all" ? p.stock.main + p.stock.city : p.stock[warehouse];
        return [p.name, qty, p.avgCost, qty * p.avgCost];
      });
      return {
        columns: [{ label: "Product", kind: "text" }, { label: "Qty", kind: "count" }, { label: "Avg cost", kind: "money" }, { label: "Value", kind: "money" }],
        rows,
        totals: ["Total", sum(rows, 1), "", sum(rows, 3)],
        chart: rows.filter((r) => Number(r[3]) > 0).map((r) => ({ label: String(r[0]), value: Number(r[3]) })),
        summary: `Stock worth ${money(sum(rows, 3))} at average cost${warehouse === "all" ? "; equal to the Inventory account" : ""}.`,
      };
    }
    case "stock-movement": {
      const rows: Cell[][] = stockMovement.map((m) => {
        const p = demoProducts.find((x) => x.id === m.productId);
        return [p?.name ?? m.productId, m.opening, m.in, m.out, m.opening + m.in - m.out];
      });
      return {
        columns: [{ label: "Product", kind: "text" }, { label: "Opening", kind: "count" }, { label: "In", kind: "count" }, { label: "Out", kind: "count" }, { label: "Closing", kind: "count" }],
        rows,
        totals: ["Total", sum(rows, 1), sum(rows, 2), sum(rows, 3), sum(rows, 4)],
        chart: rows.map((r) => ({ label: String(r[0]), value: Number(r[3]) })),
        summary: `${sum(rows, 2).toLocaleString("en-US")} units in, ${sum(rows, 3).toLocaleString("en-US")} out over 30 days.`,
      };
    }
    case "low-stock": {
      const rows: Cell[][] = demoProducts
        .map((p) => ({ p, qty: p.stock.main + p.stock.city }))
        .filter(({ qty }) => qty <= LOW_STOCK_LEVEL)
        .map(({ p, qty }) => [p.name, qty, LOW_STOCK_LEVEL, stockStatus(qty)]);
      return {
        columns: [{ label: "Product", kind: "text" }, { label: "On hand", kind: "count" }, { label: "Low-stock level", kind: "count" }, { label: "Status", kind: "text" }],
        rows,
        totals: null,
        chart: rows.map((r) => ({ label: String(r[0]), value: Number(r[1]) })),
        summary: `${rows.length} products at or below the low-stock level of ${LOW_STOCK_LEVEL}.`,
      };
    }
    case "profit-loss": {
      const sales = -balance("Sales");
      const returns = balance("Sales Returns");
      const cogs = balance("Cost of Goods Sold");
      const adj = balance("Inventory Adjustments");
      const exp = balance("General Expenses");
      const netSales = sales - returns;
      const gross = netSales - cogs;
      const rows: Cell[][] = [
        ["Sales", sales],
        ["Less: sales returns", -returns],
        ["Net sales", netSales],
        ["Cost of goods sold", -cogs],
        ["Gross profit", gross],
        ["Inventory adjustments", -adj],
        ["General expenses", -exp],
      ];
      return {
        columns: [{ label: "Line", kind: "text" }, { label: "Amount", kind: "money" }],
        rows,
        totals: ["Net profit", gross - adj - exp],
        emphasis: [2, 4],
        chart: [
          { label: "Net sales", value: netSales },
          { label: "COGS", value: cogs },
          { label: "Gross profit", value: gross },
          { label: "Expenses", value: adj + exp },
          { label: "Net profit", value: gross - adj - exp },
        ],
        summary: `Net profit of ${money(gross - adj - exp)} on net sales of ${money(netSales)}.`,
      };
    }
    case "balance-sheet": {
      const assets = demoAccounts.filter((a) => a.type === "Assets");
      const liabilities = demoAccounts.filter((a) => a.type === "Liabilities");
      const equity = demoAccounts.filter((a) => a.type === "Equity");
      const profit = -demoAccounts.filter((a) => a.type === "Income" || a.type === "Expenses").reduce((s, a) => s + a.balance, 0);
      const totalAssets = assets.reduce((s, a) => s + a.balance, 0);
      const totalLiab = -liabilities.reduce((s, a) => s + a.balance, 0);
      const totalEquity = -equity.reduce((s, a) => s + a.balance, 0) + profit;
      const rows: Cell[][] = [
        ["Assets", ""],
        ...assets.map((a) => [`  ${a.name}`, a.balance]),
        ["Total assets", totalAssets],
        ["Liabilities", ""],
        ...liabilities.map((a) => [`  ${a.name}`, -a.balance]),
        ["Equity", ""],
        ...equity.map((a) => [`  ${a.name}`, -a.balance]),
        ["  Profit for the period", profit],
      ];
      return {
        columns: [{ label: "Account", kind: "text" }, { label: "Amount", kind: "money" }],
        rows,
        totals: ["Total liabilities & equity", totalLiab + totalEquity],
        emphasis: [0, assets.length + 1, assets.length + 2, assets.length + liabilities.length + 3],
        chart: [
          { label: "Assets", value: totalAssets },
          { label: "Liabilities", value: totalLiab },
          { label: "Equity", value: totalEquity },
        ],
        summary: `Assets of ${money(totalAssets)} equal liabilities plus equity of ${money(totalLiab + totalEquity)}.`,
      };
    }
    case "cash-bank-summary": {
      const rows: Cell[][] = cashBankSummary.map((c) => [c.account, c.opening, c.in, c.out, c.opening + c.in - c.out]);
      return {
        columns: [{ label: "Account", kind: "text" }, { label: "Opening", kind: "money" }, { label: "In", kind: "money" }, { label: "Out", kind: "money" }, { label: "Closing", kind: "money" }],
        rows,
        totals: ["Total", sum(rows, 1), sum(rows, 2), sum(rows, 3), sum(rows, 4)],
        chart: cashBankSummary.map((c) => ({ label: c.account, value: c.opening + c.in - c.out })),
        summary: `Cash and bank close at ${money(sum(rows, 4))}.`,
      };
    }
    case "tax-summary": {
      const output = -balance("Sales Tax Payable");
      const input = balance("Input Tax");
      const rows: Cell[][] = [
        ["Output tax on sales", output],
        ["Less: input tax on purchases", -input],
      ];
      return {
        columns: [{ label: "Line", kind: "text" }, { label: "Amount", kind: "money" }],
        rows,
        totals: ["Net tax payable", output - input],
        chart: [
          { label: "Output tax", value: output },
          { label: "Input tax", value: input },
          { label: "Net payable", value: output - input },
        ],
        summary: `Net sales tax payable of ${money(output - input)}.`,
      };
    }
  }
}

/** CSV with quoting, header row, data rows and the totals row. */
export function toCsv(table: ReportTable): string {
  const escape = (v: Cell) => {
    const s = String(v).trim();
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const lines = [table.columns.map((c) => c.label), ...table.rows, ...(table.totals ? [table.totals] : [])];
  return lines.map((row) => row.map(escape).join(",")).join("\r\n");
}
