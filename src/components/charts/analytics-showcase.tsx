"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { dailySales, demoCompanies, demoDays, demoProducts, stockMovement } from "@/data/demo-data";
import { buildReport } from "@/lib/report-tables";
import { cn, formatMoney } from "@/lib/utils";
import { TabPanel, Tabs } from "@/components/ui/tabs";
import { BarChart, HBars } from "@/components/product/bar-chart";
import { GroupedBars } from "./grouped-bars";
import { LineChart } from "./line-chart";

type View = "revenue" | "sales-purchases" | "inventory" | "receivables" | "payables" | "stock" | "cash" | "pnl";
type Period = 7 | 14 | 30;

const VIEWS: { id: View; label: string }[] = [
  { id: "revenue", label: "Revenue trend" },
  { id: "sales-purchases", label: "Sales vs purchases" },
  { id: "inventory", label: "Inventory valuation" },
  { id: "receivables", label: "Receivables aging" },
  { id: "payables", label: "Payables aging" },
  { id: "stock", label: "Stock movement" },
  { id: "cash", label: "Cash & bank" },
  { id: "pnl", label: "Profit & loss" },
];

const OPTS = { period: 14 as const, warehouse: "all" as const };

type Figure = { label: string; value: string; tone?: "success" | "warning" | "danger" };
type Table = { columns: string[]; rows: (string | number)[][] };

function Figures({ items }: { items: Figure[] }) {
  return (
    <dl className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      {items.map((f) => (
        <div key={f.label} className="rounded-[var(--radius-md)] border border-line bg-surface/70 p-3">
          <dt className="text-[0.68rem] uppercase tracking-wide text-fg-3">{f.label}</dt>
          <dd className={cn("type-num mt-0.5 truncate text-base font-semibold", f.tone === "success" ? "text-success-text" : f.tone === "warning" ? "text-warning-text" : f.tone === "danger" ? "text-danger-text" : "text-fg")}>{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Interactive analytics: eight views over the same demo ledgers the reports use. */
export function AnalyticsShowcase() {
  const [view, setView] = useState<View>("revenue");
  const [period, setPeriod] = useState<Period>(14);
  const [showTable, setShowTable] = useState(false);
  const company = demoCompanies[0];

  const content = useMemo((): { chart: React.ReactNode; figures: Figure[]; table: Table; caption: string } => {
    switch (view) {
      case "revenue": {
        const days = dailySales.slice(-period);
        const values = days.map((d) => d.gross - d.returns);
        const total = values.reduce((s, v) => s + v, 0);
        return {
          chart: <LineChart key={period} data={days.map((d, i) => ({ label: d.day, value: values[i] }))} label={`Net sales per day, last ${period} days`} />,
          figures: [
            { label: `Net sales · ${period} days`, value: formatMoney(total) },
            { label: "Daily average", value: formatMoney(total / period) },
            { label: "Best day", value: `${days[values.indexOf(Math.max(...values))].day}` },
          ],
          table: { columns: ["Date", "Net sales"], rows: days.map((d, i) => [d.day, formatMoney(values[i])]) },
          caption: "Net sales after returns, from posted invoices and POS sales.",
        };
      }
      case "sales-purchases": {
        const n = period === 30 ? 14 : period;
        const labels = demoDays.slice(-n);
        const sales = company.sales.slice(-n);
        const purchases = company.purchases.slice(-n);
        const ts = sales.reduce((s, v) => s + v, 0);
        const tp = purchases.reduce((s, v) => s + v, 0);
        return {
          chart: (
            <GroupedBars
              key={n}
              labels={labels}
              series={[
                { name: "Sales", tone: "primary", values: sales },
                { name: "Purchases", tone: "info", values: purchases },
              ]}
              label={`Sales and purchases per day, last ${n} days`}
            />
          ),
          figures: [
            { label: `Sales · ${n} days`, value: formatMoney(ts) },
            { label: `Purchases · ${n} days`, value: formatMoney(tp) },
            { label: "Sales ÷ purchases", value: `${(ts / Math.max(tp, 1)).toFixed(2)}×` },
          ],
          table: { columns: ["Date", "Sales", "Purchases"], rows: labels.map((l, i) => [l, formatMoney(sales[i]), formatMoney(purchases[i])]) },
          caption: period === 30 ? "Purchases are shown for the last 14 days." : "Sales are net of returns; purchases are net of tax.",
        };
      }
      case "inventory": {
        const byCat = new Map<string, number>();
        for (const p of demoProducts) byCat.set(p.category, (byCat.get(p.category) ?? 0) + (p.stock.main + p.stock.city) * p.avgCost);
        const rows = [...byCat.entries()].sort((a, b) => b[1] - a[1]);
        const total = rows.reduce((s, r) => s + r[1], 0);
        return {
          chart: <HBars data={rows.map(([k, v]) => ({ label: k, value: v }))} />,
          figures: [
            { label: "Stock value", value: formatMoney(total) },
            { label: "Largest category", value: rows[0][0] },
            { label: "Products", value: String(demoProducts.length) },
          ],
          table: { columns: ["Category", "Value at average cost"], rows: rows.map(([k, v]) => [k, formatMoney(v)]) },
          caption: "Quantity × moving-average cost, all warehouses. Equals the Inventory account.",
        };
      }
      case "receivables":
      case "payables": {
        const t = buildReport(view === "receivables" ? "receivables-aging" : "payables-aging", OPTS);
        const total = Number(t.totals?.[6]);
        const overdue = total - Number(t.totals?.[1]);
        return {
          chart: <BarChart data={t.chart} label={`${view === "receivables" ? "Receivables" : "Payables"} by age`} height={160} tone={view === "receivables" ? "primary" : "accent"} />,
          figures: [
            { label: view === "receivables" ? "Owed by customers" : "Owed to vendors", value: formatMoney(total) },
            { label: "Past due", value: formatMoney(overdue), tone: overdue > 0 ? "warning" : undefined },
            { label: "Past due share", value: `${Math.round((overdue / total) * 100)}%` },
          ],
          table: { columns: ["Age", "Amount"], rows: t.chart.map((c) => [c.label, formatMoney(c.value)]) },
          caption: t.summary,
        };
      }
      case "stock": {
        const labels = stockMovement.map((s) => demoProducts.find((p) => p.id === s.productId)?.name.split(" ").slice(0, 2).join(" ") ?? s.productId);
        const totalIn = stockMovement.reduce((s, x) => s + x.in, 0);
        const totalOut = stockMovement.reduce((s, x) => s + x.out, 0);
        return {
          chart: (
            <GroupedBars
              labels={labels}
              series={[
                { name: "In", tone: "success", values: stockMovement.map((s) => s.in) },
                { name: "Out", tone: "warning", values: stockMovement.map((s) => s.out) },
              ]}
              label="Units in and out per product, last 30 days"
              format={(v) => `${v.toLocaleString("en-US")} units`}
            />
          ),
          figures: [
            { label: "Units in · 30 days", value: totalIn.toLocaleString("en-US") },
            { label: "Units out · 30 days", value: totalOut.toLocaleString("en-US") },
            { label: "Out of stock", value: String(demoProducts.filter((p) => p.stock.main + p.stock.city === 0).length), tone: "danger" },
          ],
          table: { columns: ["Product", "In", "Out"], rows: stockMovement.map((s, i) => [labels[i], s.in, s.out]) },
          caption: "From the immutable stock ledger: receipts, sales, POS, transfers and adjustments.",
        };
      }
      case "cash": {
        const t = buildReport("cash-bank-summary", OPTS);
        const labels = t.rows.map((r) => String(r[0]));
        return {
          chart: (
            <GroupedBars
              labels={labels}
              series={[
                { name: "Opening", tone: "accent", values: t.rows.map((r) => Number(r[1])) },
                { name: "In", tone: "success", values: t.rows.map((r) => Number(r[2])) },
                { name: "Out", tone: "danger", values: t.rows.map((r) => Number(r[3])) },
                { name: "Closing", tone: "primary", values: t.rows.map((r) => Number(r[4])) },
              ]}
              label="Cash and bank, last 30 days"
            />
          ),
          figures: t.rows.map((r) => ({ label: `${r[0]} closing`, value: formatMoney(Number(r[4])) })).concat([{ label: "Total", value: formatMoney(Number(t.totals?.[4])) }]),
          table: { columns: ["Account", "Opening", "In", "Out", "Closing"], rows: t.rows.map((r) => [r[0], ...r.slice(1).map((v) => formatMoney(Number(v)))]) },
          caption: t.summary,
        };
      }
      case "pnl": {
        const t = buildReport("profit-loss", OPTS);
        const netProfit = Number(t.totals?.[1]);
        const netSales = Number(t.rows[2][1]);
        return {
          chart: <BarChart data={t.chart} label="Profit and loss overview" height={160} tone="success" />,
          figures: [
            { label: "Net sales", value: formatMoney(netSales) },
            { label: "Gross profit", value: formatMoney(Number(t.rows[4][1])) },
            { label: "Net margin", value: `${((netProfit / netSales) * 100).toFixed(1)}%`, tone: "success" },
          ],
          table: { columns: ["Line", "Amount"], rows: [...t.rows.map((r) => [r[0], formatMoney(Number(r[1]))]), ["Net profit", formatMoney(netProfit)]] },
          caption: t.summary,
        };
      }
    }
  }, [view, period, company]);

  const usesPeriod = view === "revenue" || view === "sales-purchases";

  return (
    <div className="panel ring-brand p-4 sm:p-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <Tabs idPrefix="analytics" label="Analytics view" value={view} onChange={setView} items={VIEWS} size="sm" />
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-warning/30 bg-warning-soft px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-warning-text">Illustrative data</span>
          {usesPeriod && (
            <label className="flex items-center gap-1.5 text-xs text-fg-2">
              Period
              <select value={period} onChange={(e) => setPeriod(e.target.value === "7" ? 7 : e.target.value === "30" ? 30 : 14)} className="rounded-md border border-line-strong bg-surface px-2 py-1 text-xs text-fg">
                <option value="7">7 days</option>
                <option value="14">14 days</option>
                <option value="30">30 days</option>
              </select>
            </label>
          )}
        </div>
      </div>
      <TabPanel idPrefix="analytics" activeId={view} className="mt-5">
        <AnimatePresence mode="wait">
          <m.div key={`${view}-${period}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
            <figure className="min-w-0">
              {content.chart}
              <figcaption className="mt-3 text-xs text-fg-2">{content.caption}</figcaption>
            </figure>
            <div className="space-y-3">
              <Figures items={content.figures} />
              <button type="button" aria-expanded={showTable} onClick={() => setShowTable((v) => !v)} className="text-xs font-medium text-primary-text hover:underline">
                {showTable ? "Hide data table" : "Show data table"}
              </button>
              {showTable && (
                <div className="scroll-thin max-h-56 overflow-auto rounded-[var(--radius-md)] border border-line">
                  <table className="w-full text-xs">
                    <thead className="sticky top-0 bg-surface-2">
                      <tr>
                        {content.table.columns.map((c, i) => (
                          <th key={c} scope="col" className={cn("px-3 py-1.5 text-left font-semibold text-fg-3", i > 0 && "text-right")}>
                            {c}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                      {content.table.rows.map((r, i) => (
                        <tr key={i}>
                          {r.map((v, j) => (
                            <td key={j} className={cn("px-3 py-1.5 text-fg-2", j > 0 && "type-num text-right text-fg")}>
                              {v}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </m.div>
        </AnimatePresence>
      </TabPanel>
    </div>
  );
}
