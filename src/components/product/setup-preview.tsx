"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import { demoCustomers, demoProducts, demoVendors, warehouses } from "@/data/demo-data";
import { cn, formatMoney } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { ProductWindow, PreviewNote, TableWrap, td, tdNum, th } from "./product-window";

type MasterKey = "products" | "customers" | "vendors" | "warehouses" | "categories" | "brands" | "class-origins" | "bardana" | "brokers";

const MASTERS: { key: MasterKey; label: string }[] = [
  { key: "products", label: "Products" },
  { key: "customers", label: "Customers" },
  { key: "vendors", label: "Vendors" },
  { key: "warehouses", label: "Warehouses" },
  { key: "categories", label: "Categories" },
  { key: "brands", label: "Brands" },
  { key: "class-origins", label: "Class / origins" },
  { key: "bardana", label: "Bardana types" },
  { key: "brokers", label: "Brokers" },
];

type Table = { columns: string[]; numeric: boolean[]; rows: { id: string; cells: string[] }[] };

function tableFor(key: MasterKey): Table {
  switch (key) {
    case "products":
      return {
        columns: ["Code", "Product", "Category", "Sale price", "Tax", "On hand"],
        numeric: [false, false, false, true, true, true],
        rows: demoProducts.map((p) => ({ id: p.id, cells: [p.sku, p.name, p.category, formatMoney(p.price), `${p.taxPercent}%`, String(p.stock.main + p.stock.city)] })),
      };
    case "customers":
      return {
        columns: ["Code", "Customer", "Credit days", "Credit limit", "Balance"],
        numeric: [false, false, true, true, true],
        rows: [
          { id: "c0", cells: ["C-00001", "Walk-in Customer", "0", "—", formatMoney(0)] },
          ...demoCustomers.map((c, i) => ({ id: c.id, cells: [`C-0000${i + 2}`, c.name, String(c.creditDays), formatMoney(c.creditLimit), formatMoney(c.balance)] })),
        ],
      };
    case "vendors":
      return {
        columns: ["Code", "Vendor", "Balance"],
        numeric: [false, false, true],
        rows: demoVendors.map((v, i) => ({ id: v.id, cells: [`V-0000${i + 1}`, v.name, formatMoney(v.balance)] })),
      };
    case "warehouses":
      return {
        columns: ["Code", "Warehouse", "Products held", "Units"],
        numeric: [false, false, true, true],
        rows: warehouses.map((w, i) => ({
          id: w.id,
          cells: [`WH-0${i + 1}`, w.name, String(demoProducts.filter((p) => p.stock[w.id] > 0).length), String(demoProducts.reduce((s, p) => s + p.stock[w.id], 0))],
        })),
      };
    case "categories":
      return {
        columns: ["List", "Name", "Records"],
        numeric: [false, false, true],
        rows: [
          ...[...new Set(demoProducts.map((p) => p.category))].map((c) => ({ id: `pc-${c}`, cells: ["Product category", c, String(demoProducts.filter((p) => p.category === c).length)] })),
          { id: "cc-1", cells: ["Customer category", "Retailers", "2"] },
          { id: "cc-2", cells: ["Customer category", "Wholesale buyers", "2"] },
          { id: "vc-1", cells: ["Vendor category", "Food suppliers", "2"] },
          { id: "vc-2", cells: ["Vendor category", "Household suppliers", "1"] },
        ],
      };
    case "brands":
      return { columns: ["Brand", "Products"], numeric: [false, true], rows: ["Golden Leaf", "Harvest Gold", "Fresh Spring", "Clean Home"].map((b, i) => ({ id: b, cells: [b, String(3 - (i % 2))] })) };
    case "class-origins":
      return { columns: ["Class / origin", "Products"], numeric: [false, true], rows: ["Local", "Imported", "Premium grade"].map((c, i) => ({ id: c, cells: [c, String(5 - i * 2)] })) };
    case "bardana":
      return { columns: ["Packaging (bardana) type", "Products"], numeric: [false, true], rows: ["Jute bag 50 kg", "PP bag 25 kg", "Carton", "Tin"].map((c, i) => ({ id: c, cells: [c, String(i + 1)] })) };
    case "brokers":
      return { columns: ["Broker", "Phone", "Active"], numeric: [false, false, false], rows: ["Market agent A", "Market agent B"].map((b, i) => ({ id: b, cells: [b, "Demo number", i === 0 ? "Yes" : "No"] })) };
  }
}

/** Setup lists (masters) with search, and a product detail panel with stock, cost and margin. */
export function SetupPreview() {
  const [master, setMaster] = useState<MasterKey>("products");
  const [query, setQuery] = useState("");
  const [productId, setProductId] = useState<string | null>("p3");

  const table = tableFor(master);
  const rows = table.rows.filter((r) => r.cells.join(" ").toLowerCase().includes(query.toLowerCase()));
  const product = master === "products" ? demoProducts.find((p) => p.id === productId) : undefined;
  const margin = product ? Math.round(((product.price - product.avgCost) / product.price) * 1000) / 10 : 0;

  return (
    <ProductWindow title="Setup" path={`/app/setup/${master}`} active="settings">
      <div role="group" aria-label="Setup lists" className="scroll-thin mb-3 flex gap-1 overflow-x-auto pb-1">
        {MASTERS.map((m) => (
          <button
            key={m.key}
            type="button"
            aria-pressed={master === m.key}
            onClick={() => {
              setMaster(m.key);
              setQuery("");
            }}
            className={cn("shrink-0 rounded-md px-2.5 py-1.5 text-xs font-medium", master === m.key ? "bg-primary-soft text-primary-text ring-1 ring-primary/30" : "text-fg-2 hover:bg-surface-2 hover:text-fg")}
          >
            {m.label}
          </button>
        ))}
      </div>
      <label className="relative mb-3 block">
        <span className="sr-only">Search {MASTERS.find((m) => m.key === master)?.label}</span>
        <Search aria-hidden className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-fg-3" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search"
          className="w-full rounded-md border border-line-strong bg-bg-deep/60 py-1.5 pr-3 pl-8 text-sm text-fg placeholder:text-fg-3 focus:border-primary focus:outline-none"
        />
      </label>
      <div className={cn("grid gap-3", product && "xl:grid-cols-[1.4fr_1fr]")}>
        <TableWrap label={`${master} list`}>
          <table className="w-full">
            <thead className="bg-surface-2/70">
              <tr>
                {table.columns.map((c, i) => (
                  <th key={c} className={cn(th, table.numeric[i] && "text-right")}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((r) => (
                <tr key={r.id} className={cn(master === "products" && r.id === productId && "bg-primary-soft/50")}>
                  {r.cells.map((c, i) =>
                    master === "products" && i === 1 ? (
                      <td key={i} className={td}>
                        <button type="button" onClick={() => setProductId(r.id)} aria-pressed={r.id === productId} className="text-left text-fg underline-offset-2 hover:text-primary-text hover:underline">
                          {c}
                        </button>
                      </td>
                    ) : (
                      <td key={i} className={table.numeric[i] ? tdNum : td}>
                        {c}
                      </td>
                    ),
                  )}
                </tr>
              ))}
              {!rows.length && (
                <tr>
                  <td colSpan={table.columns.length} className="py-6 text-center text-xs text-fg-3">
                    Nothing matches “{query}”.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </TableWrap>
        {product && (
          <section aria-label={`Product ${product.name}`} className="rounded-md border border-line bg-surface/60 p-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="type-num text-[0.65rem] text-fg-3">{product.sku}</p>
                <p className="font-display text-sm font-semibold text-fg">{product.name}</p>
              </div>
              <button type="button" aria-label="Close product details" onClick={() => setProductId(null)} className="rounded p-1 text-fg-3 hover:bg-surface-2 hover:text-fg">
                <X aria-hidden className="size-4" />
              </button>
            </div>
            <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
              {[
                ["Sale price", formatMoney(product.price)],
                ["Tax", `${product.taxPercent}%`],
                ["Average cost", formatMoney(product.avgCost)],
                ["Margin", `${margin}%`],
              ].map(([k, v]) => (
                <div key={k} className="rounded-md bg-bg-deep/50 p-2">
                  <dt className="text-fg-3">{k}</dt>
                  <dd className="type-num font-semibold text-fg">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs font-semibold text-fg-2">Stock per warehouse</p>
            <ul className="mt-1 space-y-1 text-xs">
              {warehouses.map((w) => (
                <li key={w.id} className="flex justify-between">
                  <span className="text-fg-2">{w.name}</span>
                  <span className="type-num text-fg">{product.stock[w.id]}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 flex items-center gap-2 text-[0.7rem] text-fg-3">
              <Badge>Read-only</Badge> Stock and average cost come from posted transactions.
            </p>
          </section>
        )}
      </div>
      <PreviewNote>All eleven setup lists share one generic engine in the app. Codes such as C-, V- and P- are numbered automatically.</PreviewNote>
    </ProductWindow>
  );
}
