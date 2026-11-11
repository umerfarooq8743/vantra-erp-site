"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { CircleAlert, CircleCheck, Minus, Plus, RotateCcw } from "lucide-react";
import { demoCustomers, demoProducts, warehouses } from "@/data/demo-data";
import { cn, formatMoney, round2 } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { ProductWindow, PreviewNote, TableWrap, td, tdNum, th } from "./product-window";

type Line = { productId: string; qty: number; discountPct: number };

const INVOICE_DAY = 6; // 06 Nov 2026

/** Invoice date + credit days, without reading the clock (November has 30 days). */
function dueDate(creditDays: number): string {
  const day = INVOICE_DAY + creditDays;
  const [d, month] = day <= 30 ? [day, "Nov"] : [day - 30, "Dec"];
  return `${String(d).padStart(2, "0")} ${month} 2026`;
}

export function SalesInvoicePreview() {
  const [customerId, setCustomerId] = useState("c1");
  const [warehouseId, setWarehouseId] = useState<"main" | "city">("main");
  const [lines, setLines] = useState<Line[]>([
    { productId: "p1", qty: 12, discountPct: 2 },
    { productId: "p3", qty: 5, discountPct: 0 },
    { productId: "p4", qty: 40, discountPct: 0 },
  ]);
  const [posted, setPosted] = useState(false);

  const customer = demoCustomers.find((c) => c.id === customerId) ?? demoCustomers[0];

  const rows = useMemo(
    () =>
      lines.flatMap((line) => {
        const product = demoProducts.find((p) => p.id === line.productId);
        if (!product) return [];
        const gross = product.price * line.qty;
        const net = round2(gross * (1 - line.discountPct / 100));
        const tax = round2((net * product.taxPercent) / 100);
        const cost = round2(product.avgCost * line.qty);
        const available = product.stock[warehouseId];
        return [{ ...line, product, net, tax, total: round2(net + tax), cost, available }];
      }),
    [lines, warehouseId],
  );

  const net = round2(rows.reduce((s, r) => s + r.net, 0));
  const tax = round2(rows.reduce((s, r) => s + r.tax, 0));
  const total = round2(net + tax);
  const cost = round2(rows.reduce((s, r) => s + r.cost, 0));
  const overLimit = customer.balance + total > customer.creditLimit;
  const shortStock = rows.filter((r) => r.qty > r.available);

  function setQty(productId: string, delta: number) {
    setLines((current) => current.map((l) => (l.productId === productId ? { ...l, qty: Math.max(1, l.qty + delta) } : l)));
  }

  const journal = [
    { account: "Accounts Receivable", party: customer.name, debit: total, credit: 0 },
    { account: "Cost of Goods Sold", debit: cost, credit: 0 },
    { account: "Sales", debit: 0, credit: net },
    { account: "Sales Tax Payable", debit: 0, credit: tax },
    { account: "Inventory", debit: 0, credit: cost },
  ];

  const toolbar = (
    <div className="flex items-center gap-2">
      <Badge tone={posted ? "success" : "warning"} dot>
        {posted ? "Posted" : "Draft"}
      </Badge>
      <Badge tone={posted ? "danger" : "neutral"}>{posted ? "Unpaid" : "Not posted"}</Badge>
    </div>
  );

  return (
    <ProductWindow title={`Sale Invoice · SI-00128`} path="/app/sales/invoices/new" active="sales" toolbar={toolbar}>
      <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
        <label className="text-xs">
          <span className="mb-1 block text-fg-3">Customer</span>
          <select
            value={customerId}
            disabled={posted}
            onChange={(e) => setCustomerId(e.target.value)}
            className="w-full rounded-md border border-line-strong bg-surface px-2 py-1.5 text-sm text-fg disabled:opacity-70"
          >
            {demoCustomers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs">
          <span className="mb-1 block text-fg-3">Warehouse</span>
          <select
            value={warehouseId}
            disabled={posted}
            onChange={(e) => setWarehouseId(e.target.value === "city" ? "city" : "main")}
            className="w-full rounded-md border border-line-strong bg-surface px-2 py-1.5 text-sm text-fg disabled:opacity-70"
          >
            {warehouses.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name}
              </option>
            ))}
          </select>
        </label>
        <div className="text-xs">
          <span className="mb-1 block text-fg-3">Invoice date</span>
          <p className="type-num rounded-md border border-line bg-bg-deep/40 px-2 py-1.5 text-sm text-fg">06 Nov 2026</p>
        </div>
        <div className="text-xs">
          <span className="mb-1 block text-fg-3">Due date · {customer.creditDays} credit days</span>
          <p className="type-num rounded-md border border-line bg-bg-deep/40 px-2 py-1.5 text-sm text-fg">{dueDate(customer.creditDays)}</p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 rounded-md border border-line bg-surface/50 px-3 py-2 text-xs text-fg-2">
        <span>
          Balance <span className="type-num text-fg">{formatMoney(customer.balance)}</span>
        </span>
        <span>
          Credit limit <span className="type-num text-fg">{formatMoney(customer.creditLimit)}</span>
        </span>
        <span>
          Overdue <span className="type-num text-fg">{formatMoney(customer.aging.slice(1).reduce((s, v) => s + v, 0))}</span>
        </span>
      </div>
      {overLimit && !posted && (
        <p className="mt-2 flex items-center gap-1.5 rounded-md border border-warning/30 bg-warning-soft px-3 py-2 text-xs text-warning-text" role="status">
          <CircleAlert aria-hidden className="size-4 shrink-0" /> Warning: this invoice takes {customer.name} past the credit limit.
        </p>
      )}

      <TableWrap className="mt-3" label="Invoice lines">
        <table className="w-full">
          <thead className="bg-surface-2/70">
            <tr>
              <th className={th}>Product</th>
              <th className={`${th} text-right`}>Qty</th>
              <th className={`${th} text-right`}>Unit price</th>
              <th className={`${th} text-right`}>Disc.</th>
              <th className={`${th} text-right`}>Tax</th>
              <th className={`${th} text-right`}>Line total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((row) => (
              <tr key={row.productId}>
                <td className={td}>
                  <span className="block text-fg">{row.product.name}</span>
                  <span className={cn("type-num text-[0.65rem]", row.qty > row.available ? "text-danger-text" : "text-fg-3")}>
                    {row.available} in {warehouseId === "main" ? "Main Warehouse" : "City Store"}
                  </span>
                </td>
                <td className={tdNum}>
                  <span className="inline-flex items-center gap-1">
                    {!posted && (
                      <button type="button" aria-label={`Decrease ${row.product.name}`} onClick={() => setQty(row.productId, -1)} className="rounded border border-line-strong p-0.5 text-fg-3 hover:text-fg">
                        <Minus aria-hidden className="size-3" />
                      </button>
                    )}
                    <span className="w-7 text-center">{row.qty}</span>
                    {!posted && (
                      <button type="button" aria-label={`Increase ${row.product.name}`} onClick={() => setQty(row.productId, 1)} className="rounded border border-line-strong p-0.5 text-fg-3 hover:text-fg">
                        <Plus aria-hidden className="size-3" />
                      </button>
                    )}
                  </span>
                </td>
                <td className={tdNum}>{formatMoney(row.product.price)}</td>
                <td className={tdNum}>{row.discountPct ? `${row.discountPct}%` : "—"}</td>
                <td className={tdNum}>{row.product.taxPercent ? `${row.product.taxPercent}%` : "0%"}</td>
                <td className={tdNum}>{formatMoney(row.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableWrap>

      <div className="mt-3 grid gap-3 md:grid-cols-[1fr_auto]">
        <div className="flex flex-wrap items-start gap-2">
          {!posted ? (
            <button
              type="button"
              disabled={shortStock.length > 0}
              onClick={() => setPosted(true)}
              className="rounded-md bg-action px-4 py-2 text-sm font-semibold text-white hover:bg-action-hover disabled:opacity-40"
            >
              Save &amp; post (Ctrl+Enter)
            </button>
          ) : (
            <button type="button" onClick={() => setPosted(false)} className="inline-flex items-center gap-1.5 rounded-md border border-line-strong px-4 py-2 text-sm text-fg-2 hover:text-fg">
              <RotateCcw aria-hidden className="size-4" /> Reset preview
            </button>
          )}
          {shortStock.length > 0 && !posted && (
            <p className="text-xs text-danger-text" role="status">
              Posting blocked: not enough stock for {shortStock.map((r) => r.product.name).join(", ")}. Negative stock is not allowed.
            </p>
          )}
        </div>
        <dl className="min-w-56 space-y-1 text-xs">
          <div className="flex justify-between gap-6 text-fg-2">
            <dt>Net (after discount)</dt>
            <dd className="type-num">{formatMoney(net)}</dd>
          </div>
          <div className="flex justify-between gap-6 text-fg-2">
            <dt>Sales tax</dt>
            <dd className="type-num">{formatMoney(tax)}</dd>
          </div>
          <div className="flex justify-between gap-6 border-t border-line pt-1 text-sm font-semibold text-fg">
            <dt>Grand total</dt>
            <dd className="type-num">{formatMoney(total)}</dd>
          </div>
        </dl>
      </div>

      <AnimatePresence>
        {posted && (
          <m.section
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
            aria-label="Posting result"
          >
            <div className="mt-4 grid gap-3 lg:grid-cols-2">
              <div className="rounded-md border border-success/30 bg-success-soft/40 p-3" role="status">
                <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-success-text">
                  <CircleCheck aria-hidden className="size-4" /> Stock issued at average cost
                </p>
                <ul className="space-y-1 text-xs text-fg-2">
                  {rows.map((r) => (
                    <li key={r.productId} className="flex justify-between gap-3">
                      <span className="truncate">{r.product.name}</span>
                      <span className="type-num shrink-0 text-fg">
                        {r.available} → {r.available - r.qty} · cost {formatMoney(r.cost)}
                      </span>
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
                    {journal.map((j) => (
                      <tr key={j.account}>
                        <td className="py-0.5 text-fg-2">
                          {j.account}
                          {j.party && <span className="text-fg-3"> · {j.party}</span>}
                        </td>
                        <td className="type-num py-0.5 text-right text-fg">{j.debit ? formatMoney(j.debit) : ""}</td>
                        <td className="type-num py-0.5 text-right text-fg">{j.credit ? formatMoney(j.credit) : ""}</td>
                      </tr>
                    ))}
                    <tr className="border-t border-line font-semibold">
                      <td className="pt-1 text-fg">Balanced</td>
                      <td className="type-num pt-1 text-right text-success-text">{formatMoney(total + cost)}</td>
                      <td className="type-num pt-1 text-right text-success-text">{formatMoney(net + tax + cost)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </m.section>
        )}
      </AnimatePresence>
      <PreviewNote>Preview only. Change the customer, warehouse or quantities, then post to see the stock issue and the journal the posting rules would create.</PreviewNote>
    </ProductWindow>
  );
}
