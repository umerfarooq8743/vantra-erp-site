"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { CircleCheck, RotateCcw } from "lucide-react";
import { demoProducts, demoVendors, warehouses } from "@/data/demo-data";
import { formatMoney, round2 } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { ProductWindow, PreviewNote, TableWrap, td, tdNum, th } from "./product-window";

type Line = { productId: string; qty: number; cost: number };

export function PurchasePreview() {
  const [vendorId, setVendorId] = useState("v2");
  const [warehouseId, setWarehouseId] = useState<"main" | "city">("main");
  const [lines, setLines] = useState<Line[]>([
    { productId: "p3", qty: 40, cost: 2560 },
    { productId: "p7", qty: 60, cost: 425 },
  ]);
  const [posted, setPosted] = useState(false);
  const vendor = demoVendors.find((v) => v.id === vendorId) ?? demoVendors[0];

  const rows = useMemo(
    () =>
      lines.flatMap((line) => {
        const product = demoProducts.find((p) => p.id === line.productId);
        if (!product) return [];
        const net = round2(line.qty * line.cost);
        const tax = round2((net * product.taxPercent) / 100);
        // Moving average across all warehouses: (onHand × avg + qty × cost) / (onHand + qty)
        const onHand = product.stock.main + product.stock.city;
        const newAvg = round2((onHand * product.avgCost + line.qty * line.cost) / (onHand + line.qty));
        return [{ ...line, product, net, tax, onHand, newAvg, inWarehouse: product.stock[warehouseId] }];
      }),
    [lines, warehouseId],
  );
  const net = round2(rows.reduce((s, r) => s + r.net, 0));
  const tax = round2(rows.reduce((s, r) => s + r.tax, 0));
  const total = round2(net + tax);

  function setCost(productId: string, value: string) {
    const cost = Number(value.replace(/[^\d.]/g, "")) || 0;
    setLines((current) => current.map((l) => (l.productId === productId ? { ...l, cost } : l)));
  }
  function setQty(productId: string, value: string) {
    const qty = Math.max(1, Math.min(9999, Number(value.replace(/\D/g, "")) || 1));
    setLines((current) => current.map((l) => (l.productId === productId ? { ...l, qty } : l)));
  }

  return (
    <ProductWindow
      title="Purchase Invoice · PI-00048"
      path="/app/purchases/invoices/new"
      active="purchases"
      toolbar={
        <Badge tone={posted ? "success" : "warning"} dot>
          {posted ? "Posted" : "Draft · from PO-00031"}
        </Badge>
      }
    >
      <div className="grid gap-2 sm:grid-cols-3">
        <label className="text-xs">
          <span className="mb-1 block text-fg-3">Vendor</span>
          <select value={vendorId} disabled={posted} onChange={(e) => setVendorId(e.target.value)} className="w-full rounded-md border border-line-strong bg-surface px-2 py-1.5 text-sm text-fg">
            {demoVendors.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs">
          <span className="mb-1 block text-fg-3">Receive into</span>
          <select
            value={warehouseId}
            disabled={posted}
            onChange={(e) => setWarehouseId(e.target.value === "city" ? "city" : "main")}
            className="w-full rounded-md border border-line-strong bg-surface px-2 py-1.5 text-sm text-fg"
          >
            {warehouses.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name}
              </option>
            ))}
          </select>
        </label>
        <div className="text-xs">
          <span className="mb-1 block text-fg-3">Vendor balance</span>
          <p className="type-num rounded-md border border-line bg-bg-deep/40 px-2 py-1.5 text-sm text-fg">{formatMoney(vendor.balance)}</p>
        </div>
      </div>

      <TableWrap className="mt-3" label="Purchase lines">
        <table className="w-full">
          <thead className="bg-surface-2/70">
            <tr>
              <th className={th}>Product</th>
              <th className={`${th} text-right`}>Qty</th>
              <th className={`${th} text-right`}>Unit cost</th>
              <th className={`${th} text-right`}>Tax</th>
              <th className={`${th} text-right`}>Net</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((row) => (
              <tr key={row.productId}>
                <td className={td}>
                  <span className="block text-fg">{row.product.name}</span>
                  <span className="type-num text-[0.65rem] text-fg-3">Avg cost {formatMoney(row.product.avgCost)}</span>
                </td>
                <td className={tdNum}>
                  <input
                    aria-label={`Quantity of ${row.product.name}`}
                    value={row.qty}
                    disabled={posted}
                    inputMode="numeric"
                    onChange={(e) => setQty(row.productId, e.target.value)}
                    className="type-num w-16 rounded border border-line-strong bg-bg-deep/60 px-1.5 py-1 text-right text-xs text-fg disabled:border-transparent disabled:bg-transparent"
                  />
                </td>
                <td className={tdNum}>
                  <input
                    aria-label={`Unit cost of ${row.product.name}`}
                    value={row.cost}
                    disabled={posted}
                    inputMode="decimal"
                    onChange={(e) => setCost(row.productId, e.target.value)}
                    className="type-num w-20 rounded border border-line-strong bg-bg-deep/60 px-1.5 py-1 text-right text-xs text-fg disabled:border-transparent disabled:bg-transparent"
                  />
                </td>
                <td className={tdNum}>{row.product.taxPercent}%</td>
                <td className={tdNum}>{formatMoney(row.net)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableWrap>

      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        {!posted ? (
          <button type="button" onClick={() => setPosted(true)} className="self-start rounded-md bg-action px-4 py-2 text-sm font-semibold text-white hover:bg-action-hover">
            Save &amp; post
          </button>
        ) : (
          <button type="button" onClick={() => setPosted(false)} className="inline-flex items-center gap-1.5 self-start rounded-md border border-line-strong px-4 py-2 text-sm text-fg-2 hover:text-fg">
            <RotateCcw aria-hidden className="size-4" /> Reset preview
          </button>
        )}
        <dl className="min-w-56 space-y-1 text-xs">
          <div className="flex justify-between gap-6 text-fg-2">
            <dt>Net</dt>
            <dd className="type-num">{formatMoney(net)}</dd>
          </div>
          <div className="flex justify-between gap-6 text-fg-2">
            <dt>Input tax</dt>
            <dd className="type-num">{formatMoney(tax)}</dd>
          </div>
          <div className="flex justify-between gap-6 border-t border-line pt-1 text-sm font-semibold text-fg">
            <dt>Total payable</dt>
            <dd className="type-num">{formatMoney(total)}</dd>
          </div>
        </dl>
      </div>

      <AnimatePresence>
        {posted && (
          <m.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
            <div className="mt-4 grid gap-3 lg:grid-cols-2" role="status">
              <div className="rounded-md border border-success/30 bg-success-soft/40 p-3">
                <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-success-text">
                  <CircleCheck aria-hidden className="size-4" /> Stock received · average cost re-calculated
                </p>
                <ul className="space-y-2 text-xs text-fg-2">
                  {rows.map((r) => (
                    <li key={r.productId}>
                      <p className="text-fg">{r.product.name}</p>
                      <p className="type-num text-[0.7rem]">
                        {warehouseId === "main" ? "Main Warehouse" : "City Store"}: {r.inWarehouse} → {r.inWarehouse + r.qty}
                      </p>
                      <p className="type-num text-[0.7rem] text-fg-3">
                        ({r.onHand} × {r.product.avgCost} + {r.qty} × {r.cost}) ÷ {r.onHand + r.qty} = <span className="text-success-text">{formatMoney(r.newAvg, { decimals: 2 })}</span>
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-md border border-line bg-surface/60 p-3">
                <p className="mb-2 text-xs font-semibold text-fg">Journal created automatically</p>
                <table className="w-full text-xs">
                  <thead>
                    <tr className="text-fg-3">
                      <th className="pb-1 text-left font-medium">Account</th>
                      <th className="pb-1 text-right font-medium">Debit</th>
                      <th className="pb-1 text-right font-medium">Credit</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="py-0.5 text-fg-2">Inventory</td>
                      <td className="type-num text-right text-fg">{formatMoney(net)}</td>
                      <td />
                    </tr>
                    <tr>
                      <td className="py-0.5 text-fg-2">Input Tax</td>
                      <td className="type-num text-right text-fg">{formatMoney(tax)}</td>
                      <td />
                    </tr>
                    <tr>
                      <td className="py-0.5 text-fg-2">
                        Accounts Payable <span className="text-fg-3">· {vendor.name}</span>
                      </td>
                      <td />
                      <td className="type-num text-right text-fg">{formatMoney(total)}</td>
                    </tr>
                  </tbody>
                </table>
                <p className="mt-2 text-[0.7rem] text-fg-3">Next step: a vendor payment (PV-) reduces Accounts Payable and Cash or Bank.</p>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
      <PreviewNote>Preview only. Edit quantities or costs and post to see stock received and the moving-average calculation.</PreviewNote>
    </ProductWindow>
  );
}
