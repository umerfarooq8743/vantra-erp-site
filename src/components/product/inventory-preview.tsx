"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { demoProducts, stockStatus, warehouses, type DemoProduct, type StockStatus } from "@/data/demo-data";
import { cn, formatMoney } from "@/lib/utils";
import { Badge, statusTone } from "@/components/ui/badge";
import { ProductWindow, PreviewNote, TableWrap, td, tdNum, th } from "./product-window";
import { StockCard } from "./stock-card-preview";

type WarehouseFilter = "all" | "main" | "city";
type StatusFilter = "all" | StockStatus;
const STATUSES: StatusFilter[] = ["all", "In stock", "Low stock", "Out of stock"];

function qtyIn(product: DemoProduct, warehouse: WarehouseFilter): number {
  return warehouse === "all" ? product.stock.main + product.stock.city : product.stock[warehouse];
}

export function InventoryPreview({ initial }: { initial?: string }) {
  const [warehouse, setWarehouse] = useState<WarehouseFilter>(initial === "main" || initial === "city" ? initial : "all");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("p3");

  const rows = demoProducts
    .map((p) => ({ product: p, qty: qtyIn(p, warehouse) }))
    .map((r) => ({ ...r, value: r.qty * r.product.avgCost, status: stockStatus(r.qty) }))
    .filter((r) => (status === "all" || r.status === status) && r.product.name.toLowerCase().includes(query.toLowerCase()));
  const totalValue = rows.reduce((s, r) => s + r.value, 0);
  const selected = demoProducts.find((p) => p.id === selectedId) ?? demoProducts[0];

  return (
    <ProductWindow title="Stock on hand" path="/app/inventory/stock" active="inventory">
      <div className="mb-3 grid gap-2 sm:grid-cols-[1fr_auto_auto]">
        <label className="relative">
          <span className="sr-only">Search products</span>
          <Search aria-hidden className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-fg-3" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products"
            className="w-full rounded-md border border-line-strong bg-bg-deep/60 py-1.5 pr-3 pl-8 text-sm text-fg placeholder:text-fg-3 focus:border-primary focus:outline-none"
          />
        </label>
        <label className="flex items-center gap-2 text-xs text-fg-2">
          Warehouse
          <select value={warehouse} onChange={(e) => setWarehouse(e.target.value === "main" ? "main" : e.target.value === "city" ? "city" : "all")} className="rounded-md border border-line-strong bg-surface px-2 py-1.5 text-sm text-fg">
            <option value="all">All warehouses</option>
            {warehouses.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 text-xs text-fg-2">
          Status
          <select value={status} onChange={(e) => setStatus(STATUSES.find((v) => v === e.target.value) ?? "all")} className="rounded-md border border-line-strong bg-surface px-2 py-1.5 text-sm text-fg">
            <option value="all">All</option>
            <option>In stock</option>
            <option>Low stock</option>
            <option>Out of stock</option>
          </select>
        </label>
      </div>

      <div className="grid gap-3 xl:grid-cols-[1.35fr_1fr]">
        <TableWrap label="Stock on hand">
          <table className="w-full">
            <thead className="bg-surface-2/70">
              <tr>
                <th className={th}>Product</th>
                <th className={`${th} text-right`}>On hand</th>
                <th className={`${th} text-right`}>Avg cost</th>
                <th className={`${th} text-right`}>Value</th>
                <th className={th}>Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((r) => (
                <tr key={r.product.id} className={cn(r.product.id === selectedId && "bg-primary-soft/50")}>
                  <td className={td}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(r.product.id)}
                      aria-pressed={r.product.id === selectedId}
                      className="text-left text-fg underline-offset-2 hover:text-primary-text hover:underline"
                    >
                      {r.product.name}
                    </button>
                    <span className="type-num block text-[0.65rem] text-fg-3">{r.product.sku}</span>
                  </td>
                  <td className={tdNum}>
                    {r.qty} <span className="text-fg-3">{r.product.unit}</span>
                  </td>
                  <td className={tdNum}>{formatMoney(r.product.avgCost)}</td>
                  <td className={tdNum}>{formatMoney(r.value)}</td>
                  <td className={td}>
                    <Badge tone={statusTone(r.status)}>{r.status}</Badge>
                  </td>
                </tr>
              ))}
              {!rows.length && (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-xs text-fg-3">
                    No products match these filters.
                  </td>
                </tr>
              )}
            </tbody>
            <tfoot className="border-t border-line-strong bg-surface-2/50">
              <tr>
                <td className={`${td} font-semibold text-fg`} colSpan={3}>
                  Total stock value
                </td>
                <td className={`${tdNum} font-semibold`}>{formatMoney(totalValue)}</td>
                <td />
              </tr>
            </tfoot>
          </table>
        </TableWrap>
        <StockCard product={selected} />
      </div>
      <PreviewNote>Select a product name to open its stock card. Values are quantity × moving-average cost; in the app the total reconciles with the Inventory account.</PreviewNote>
    </ProductWindow>
  );
}
