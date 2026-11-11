"use client";

import { useId, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Building2, ChevronDown } from "lucide-react";
import { demoCompanies, demoDays, demoProducts, recentDocuments, getTopProducts, activityEntries, stockStatus, totalStock } from "@/data/demo-data";
import { formatMoney } from "@/lib/utils";
import { Badge, statusTone } from "@/components/ui/badge";
import { Tabs } from "@/components/ui/tabs";
import { BarChart, HBars } from "./bar-chart";
import { ProductWindow, Stat, TableWrap, td, tdNum, th } from "./product-window";

type Metric = "sales" | "purchases";
type Range = "7" | "14";

export function DashboardPreview() {
  const [companyId, setCompanyId] = useState(demoCompanies[0].id);
  const [metric, setMetric] = useState<Metric>("sales");
  const [range, setRange] = useState<Range>("14");
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const metricId = `dm${uid}`;
  const rangeId = `dr${uid}`;
  const company = demoCompanies.find((c) => c.id === companyId) ?? demoCompanies[0];

  const series = company[metric].slice(range === "7" ? -7 : -14);
  const days = demoDays.slice(range === "7" ? -7 : -14);
  const lowStock = demoProducts.filter((p) => stockStatus(totalStock(p)) === "Low stock").length;
  const outOfStock = demoProducts.filter((p) => stockStatus(totalStock(p)) === "Out of stock").length;
  const isTraders = company.id === "traders";

  const toolbar = (
    <label className="relative flex items-center gap-2 rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-xs text-fg">
      <Building2 aria-hidden className="size-3.5 text-primary-text" />
      <span className="sr-only">Switch company</span>
      <select value={companyId} onChange={(e) => setCompanyId(e.target.value)} className="appearance-none bg-transparent pr-5 font-medium text-fg focus:outline-none">
        {demoCompanies.map((c) => (
          <option key={c.id} value={c.id} className="bg-surface">
            {c.name} · {c.role}
          </option>
        ))}
      </select>
      <ChevronDown aria-hidden className="pointer-events-none absolute right-2 size-3.5 text-fg-3" />
    </label>
  );

  return (
    <ProductWindow title="Dashboard" path="/app/home" active="dashboard" toolbar={toolbar}>
      <AnimatePresence mode="wait">
        <m.div key={company.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }} className="space-y-4">
          <div className="grid grid-cols-2 gap-2 sm:gap-3 xl:grid-cols-5">
            <Stat label="Sales today" value={formatMoney(company.kpis.salesToday)} hint="06 Nov 2026" tone="primary" />
            <Stat label="Sales this month" value={formatMoney(company.kpis.salesMonth)} hint="Net of returns" />
            <Stat label="Receivables" value={formatMoney(company.kpis.receivables)} hint="Owed by customers" tone="warning" />
            <Stat label="Payables" value={formatMoney(company.kpis.payables)} hint="Owed to vendors" />
            <div className="col-span-2 xl:col-span-1">
              <Stat label="Stock value" value={formatMoney(company.kpis.stockValue)} hint="At average cost" tone="success" />
            </div>
          </div>

          <div className="grid gap-3 xl:grid-cols-[1.6fr_1fr]">
            <section className="rounded-[var(--radius-md)] border border-line bg-surface/60 p-3 sm:p-4" aria-label="Trend chart">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <Tabs
                  idPrefix={metricId}
                  label="Chart metric"
                  size="sm"
                  value={metric}
                  onChange={setMetric}
                  items={[
                    { id: "sales", label: "Sales" },
                    { id: "purchases", label: "Purchases" },
                  ]}
                />
                <Tabs
                  idPrefix={rangeId}
                  label="Chart range"
                  size="sm"
                  value={range}
                  onChange={setRange}
                  items={[
                    { id: "7", label: "7 days" },
                    { id: "14", label: "14 days" },
                  ]}
                />
              </div>
              <div id={`${metricId}-panel`} role="tabpanel" aria-labelledby={`${metricId}-tab-${metric}`}>
                <div id={`${rangeId}-panel`} role="tabpanel" aria-labelledby={`${rangeId}-tab-${range}`}>
                  <BarChart
                    key={`${company.id}-${metric}-${range}`}
                    data={series.map((value, i) => ({ label: days[i], value }))}
                    label={`${metric === "sales" ? "Net sales" : "Purchases"} per day, last ${range} days`}
                    tone={metric === "sales" ? "primary" : "accent"}
                  />
                </div>
              </div>
            </section>
            <section className="rounded-[var(--radius-md)] border border-line bg-surface/60 p-3 sm:p-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-fg-3">Top products · 30 days</p>
              <HBars data={getTopProducts().map((p) => ({ label: p.name, value: isTraders ? p.revenue : Math.round(p.revenue * 2.4) }))} />
            </section>
          </div>

          <div className="grid gap-3 xl:grid-cols-[1.6fr_1fr]">
            <section>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-fg-3">Recent documents</p>
              <TableWrap label="Recent documents">
                <table className="w-full">
                  <thead className="bg-surface-2/70">
                    <tr>
                      <th className={th}>Number</th>
                      <th className={th}>Party</th>
                      <th className={th}>Date</th>
                      <th className={`${th} text-right`}>Amount</th>
                      <th className={th}>Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {recentDocuments.map((doc) => (
                      <tr key={doc.number} className="hover:bg-surface-2/40">
                        <td className={`${td} type-num text-primary-text`}>{doc.number}</td>
                        <td className={td}>{doc.party}</td>
                        <td className={td}>{doc.date}</td>
                        <td className={tdNum}>{formatMoney(isTraders ? doc.amount : doc.amount * 2)}</td>
                        <td className={td}>
                          <Badge tone={statusTone(doc.status)}>{doc.status}</Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </TableWrap>
            </section>
            <section className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <Stat label="Low stock" value={String(isTraders ? lowStock : lowStock + 3)} hint="At or below 10" tone="warning" />
                <Stat label="Out of stock" value={String(isTraders ? outOfStock : outOfStock + 1)} hint="Active products" tone="danger" />
              </div>
              <div className="rounded-[var(--radius-md)] border border-line bg-surface/60 p-3">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-fg-3">Latest activity</p>
                <ul className="space-y-2">
                  {activityEntries.slice(0, 3).map((entry) => (
                    <li key={entry.id} className="text-xs leading-snug text-fg-2">
                      <span className="font-medium text-fg">{entry.user}</span> · {entry.summary}
                      <span className="type-num ml-1 text-fg-3">{entry.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        </m.div>
      </AnimatePresence>
    </ProductWindow>
  );
}
