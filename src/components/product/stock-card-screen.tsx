"use client";

import { useId, useState } from "react";
import { demoProducts, stockStatus, warehouses } from "@/data/demo-data";
import { formatMoney } from "@/lib/utils";
import { Badge, statusTone } from "@/components/ui/badge";
import { ProductWindow, PreviewNote } from "./product-window";
import { StockCard } from "./stock-card-preview";

/** Stock card screen: choose a product to see every movement with a running balance. */
export function StockCardScreen() {
  const [productId, setProductId] = useState("p1");
  const selectId = useId();
  const product = demoProducts.find((p) => p.id === productId) ?? demoProducts[0];
  const onHand = product.stock.main + product.stock.city;
  const status = stockStatus(onHand);

  return (
    <ProductWindow title="Stock card" path={`/app/inventory/stock/${product.id}`} active="inventory">
      <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <label htmlFor={selectId} className="text-xs text-fg-2">
          <span className="mb-1 block">Product</span>
          <select id={selectId} value={productId} onChange={(e) => setProductId(e.target.value)} className="w-full rounded-md border border-line-strong bg-surface px-2 py-1.5 text-sm text-fg sm:w-64">
            {demoProducts.map((p) => (
              <option key={p.id} value={p.id}>
                {p.sku} · {p.name}
              </option>
            ))}
          </select>
        </label>
        <dl className="grid grid-cols-2 gap-2 text-xs sm:flex">
          {warehouses.map((w) => (
            <div key={w.id} className="rounded-md border border-line bg-surface/70 px-3 py-1.5">
              <dt className="text-fg-3">{w.name}</dt>
              <dd className="type-num font-semibold text-fg">{product.stock[w.id]}</dd>
            </div>
          ))}
          <div className="rounded-md border border-line bg-surface/70 px-3 py-1.5">
            <dt className="text-fg-3">Value at avg cost</dt>
            <dd className="type-num font-semibold text-fg">{formatMoney(onHand * product.avgCost)}</dd>
          </div>
          <div className="flex items-center">
            <Badge tone={statusTone(status)}>{status}</Badge>
          </div>
        </dl>
      </div>
      <StockCard product={product} />
      <PreviewNote>The stock card reads the immutable stock ledger. Transfers show as an out and an in; voided movements are kept but no longer counted.</PreviewNote>
    </ProductWindow>
  );
}
