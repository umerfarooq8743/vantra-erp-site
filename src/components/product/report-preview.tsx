"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { Download, Printer } from "lucide-react";
import { REPORTS, buildReport, isReportKey, toCsv, type ColumnKind, type Cell, type ReportKey, type ReportOptions } from "@/lib/report-tables";
import { cn, formatMoney } from "@/lib/utils";
import { BarChart, HBars } from "./bar-chart";
import { ProductWindow, PreviewNote, TableWrap, td, tdNum, th } from "./product-window";

const GROUPS = ["Sales", "Purchases", "Inventory", "Financial"] as const;
const RANGE_LABEL = { range7: "31 Oct – 06 Nov 2026", range14: "24 Oct – 06 Nov 2026", range30: "08 Oct – 06 Nov 2026", asof: "As of 06 Nov 2026" } as const;

function format(value: Cell, kind: ColumnKind): string {
  if (typeof value === "string") return value;
  if (kind === "money") return formatMoney(value);
  if (kind === "percent") return `${value.toFixed(1)}%`;
  return value.toLocaleString("en-US");
}

/** Report viewer with all 20 documented reports, filters, totals, chart, CSV export and print. */
export function ReportPreview({ initial }: { initial?: string }) {
  const [key, setKey] = useState<ReportKey>(isReportKey(initial) ? initial : "sales-summary");
  const [period, setPeriod] = useState<ReportOptions["period"]>(14);
  const [warehouse, setWarehouse] = useState<ReportOptions["warehouse"]>("all");
  const [printing, setPrinting] = useState(false);
  const [exported, setExported] = useState<string | null>(null);
  const selectId = useId();

  const report = REPORTS.find((r) => r.key === key) ?? REPORTS[0];
  const table = useMemo(() => buildReport(key, { period, warehouse }), [key, period, warehouse]);

  useEffect(() => {
    if (!printing) return;
    const done = () => setPrinting(false);
    window.addEventListener("afterprint", done);
    window.print();
    return () => window.removeEventListener("afterprint", done);
  }, [printing]);

  function choose(next: ReportKey) {
    setKey(next);
    setExported(null);
  }

  function exportCsv() {
    const blob = new Blob([toCsv(table)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const file = `vantra-demo-${key}.csv`;
    link.href = url;
    link.download = file;
    link.click();
    URL.revokeObjectURL(url);
    setExported(file);
  }

  const filterLabel =
    report.filter === "period"
      ? `Last ${period} days to 06 Nov 2026`
      : report.filter === "warehouse"
        ? warehouse === "all"
          ? "All warehouses · as of 06 Nov 2026"
          : `${warehouse === "main" ? "Main Warehouse" : "City Store"} · as of 06 Nov 2026`
        : RANGE_LABEL[report.filter];

  return (
    <ProductWindow title="Reports" path={`/app/reports/${key}`} active="reports">
      <div className="grid gap-3 lg:grid-cols-[14rem_1fr]">
        <div className="no-print">
          <label htmlFor={selectId} className="sr-only">
            Choose a report
          </label>
          <select id={selectId} value={key} onChange={(e) => isReportKey(e.target.value) && choose(e.target.value)} className="w-full rounded-md border border-line-strong bg-surface px-2.5 py-2 text-sm text-fg lg:hidden">
            {GROUPS.map((g) => (
              <optgroup key={g} label={`${g} reports`}>
                {REPORTS.filter((r) => r.group === g).map((r) => (
                  <option key={r.key} value={r.key}>
                    {r.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          <nav aria-label="Reports" className="scroll-thin hidden max-h-[34rem] overflow-y-auto pr-1 lg:block">
            {GROUPS.map((g) => (
              <div key={g} className="mb-2">
                <p className="px-2.5 pt-1 pb-1 text-[0.62rem] font-semibold uppercase tracking-wider text-fg-3">
                  {g} · {REPORTS.filter((r) => r.group === g).length}
                </p>
                <ul>
                  {REPORTS.filter((r) => r.group === g).map((r) => (
                    <li key={r.key}>
                      <button
                        type="button"
                        onClick={() => choose(r.key)}
                        aria-current={r.key === key ? "true" : undefined}
                        className={cn(
                          "w-full rounded-md px-2.5 py-1.5 text-left text-xs transition-colors",
                          r.key === key ? "bg-primary-soft text-primary-text ring-1 ring-primary/30" : "text-fg-2 hover:bg-surface-2 hover:text-fg",
                        )}
                      >
                        {r.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <section className={cn("min-w-0", printing && "is-printing")} aria-label={report.name}>
          <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-fg-3">{report.group} report</p>
              <p className="font-display text-base font-semibold text-fg">{report.name}</p>
              <p className="text-xs text-fg-3">Vantra Demo Traders · {filterLabel}</p>
            </div>
            <div className="no-print flex flex-wrap items-center gap-2">
              {report.filter === "period" && (
                <label className="flex items-center gap-1.5 text-xs text-fg-2">
                  Period
                  <select
                    value={period}
                    onChange={(e) => setPeriod(e.target.value === "7" ? 7 : e.target.value === "30" ? 30 : 14)}
                    className="rounded-md border border-line-strong bg-surface px-2 py-1 text-xs text-fg"
                  >
                    <option value="7">Last 7 days</option>
                    <option value="14">Last 14 days</option>
                    <option value="30">Last 30 days</option>
                  </select>
                </label>
              )}
              {report.filter === "warehouse" && (
                <label className="flex items-center gap-1.5 text-xs text-fg-2">
                  Warehouse
                  <select
                    value={warehouse}
                    onChange={(e) => setWarehouse(e.target.value === "main" ? "main" : e.target.value === "city" ? "city" : "all")}
                    className="rounded-md border border-line-strong bg-surface px-2 py-1 text-xs text-fg"
                  >
                    <option value="all">All warehouses</option>
                    <option value="main">Main Warehouse</option>
                    <option value="city">City Store</option>
                  </select>
                </label>
              )}
              <button type="button" onClick={exportCsv} className="inline-flex items-center gap-1.5 rounded-md border border-line-strong px-2.5 py-1 text-xs text-fg-2 hover:text-fg">
                <Download aria-hidden className="size-3.5" /> CSV
              </button>
              <button type="button" onClick={() => setPrinting(true)} className="inline-flex items-center gap-1.5 rounded-md border border-line-strong px-2.5 py-1 text-xs text-fg-2 hover:text-fg">
                <Printer aria-hidden className="size-3.5" /> Print
              </button>
            </div>
          </div>
          {exported && (
            <p className="no-print mb-2 text-xs text-success-text" role="status">
              Downloaded {exported} (demo data).
            </p>
          )}

          <div className="no-print mb-3 rounded-md border border-line bg-surface/60 p-3">
            {report.chart === "bars" ? (
              <BarChart key={`${key}-${period}`} data={table.chart} label={`${report.name} chart. ${table.summary}`} height={110} />
            ) : (
              <HBars data={table.chart.slice(0, 6)} tone="accent" />
            )}
            <p className="mt-2 text-xs text-fg-2">{table.summary}</p>
          </div>

          <TableWrap label={`${report.name} table`} className="max-h-80 overflow-y-auto">
            <table className="w-full">
              <thead className="sticky top-0 bg-surface-2">
                <tr>
                  {table.columns.map((c) => (
                    <th key={c.label} className={cn(th, c.kind !== "text" && "text-right")}>
                      {c.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {table.rows.map((row, r) => (
                  <tr key={r} className={cn(table.emphasis?.includes(r) && "bg-surface-2/50 font-semibold")}>
                    {row.map((value, i) => (
                      <td key={i} className={cn(table.columns[i].kind === "text" ? td : tdNum, table.emphasis?.includes(r) && "text-fg", typeof value === "string" && value.startsWith("  ") && "pl-6")}>
                        {format(value, table.columns[i].kind)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
              {table.totals && (
                <tfoot className="sticky bottom-0 border-t border-line-strong bg-surface-2">
                  <tr>
                    {table.totals.map((value, i) => (
                      <td key={i} className={cn(table.columns[i].kind === "text" ? td : tdNum, "font-semibold text-fg")}>
                        {format(value, table.columns[i].kind)}
                      </td>
                    ))}
                  </tr>
                </tfoot>
              )}
            </table>
          </TableWrap>
        </section>
      </div>
      <PreviewNote>All 20 documented reports, with illustrative demo data. CSV downloads the rows you see; Print prints only this report. In the app, filters are kept in the URL so a report can be shared.</PreviewNote>
    </ProductWindow>
  );
}
