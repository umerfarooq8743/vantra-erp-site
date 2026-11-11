"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { CircleCheck, Minus, Plus, Printer, Search, Trash2 } from "lucide-react";
import { demoProducts, warehouses } from "@/data/demo-data";
import { cn, formatMoney, round2 } from "@/lib/utils";
import { Modal } from "@/components/ui/modal";
import { ProductWindow, PreviewNote } from "./product-window";

type CartLine = { productId: string; qty: number };
type Receipt = { number: string; total: number; paid: number; change: number; items: number };

const FIRST_NUMBER = 129;

export function PosPreview() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [warehouseId, setWarehouseId] = useState<"main" | "city">("main");
  const [cart, setCart] = useState<CartLine[]>([
    { productId: "p1", qty: 1 },
    { productId: "p4", qty: 4 },
  ]);
  const [payOpen, setPayOpen] = useState(false);
  const [tendered, setTendered] = useState("");
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [sequence, setSequence] = useState(FIRST_NUMBER);

  const categories = ["All", ...Array.from(new Set(demoProducts.map((p) => p.category)))];
  const visible = demoProducts.filter(
    (p) => (category === "All" || p.category === category) && (p.name.toLowerCase().includes(query.toLowerCase()) || p.sku.toLowerCase().includes(query.toLowerCase())),
  );

  const lines = useMemo(
    () =>
      cart.flatMap((line) => {
        const product = demoProducts.find((p) => p.id === line.productId);
        if (!product) return [];
        const net = round2(product.price * line.qty);
        const tax = round2((net * product.taxPercent) / 100);
        return [{ ...line, product, net, tax }];
      }),
    [cart],
  );
  const subtotal = round2(lines.reduce((s, l) => s + l.net, 0));
  const tax = round2(lines.reduce((s, l) => s + l.tax, 0));
  const total = round2(subtotal + tax);
  const paid = Number(tendered) || 0;
  const change = round2(paid - total);

  const onHand = (productId: string) => {
    const product = demoProducts.find((p) => p.id === productId);
    return product ? product.stock[warehouseId] : 0;
  };
  const inCart = (productId: string) => cart.find((l) => l.productId === productId)?.qty ?? 0;

  function add(productId: string) {
    setReceipt(null);
    if (inCart(productId) >= onHand(productId)) return;
    setCart((current) =>
      current.some((l) => l.productId === productId) ? current.map((l) => (l.productId === productId ? { ...l, qty: l.qty + 1 } : l)) : [...current, { productId, qty: 1 }],
    );
  }
  function changeQty(productId: string, delta: number) {
    setCart((current) =>
      current
        .map((l) => (l.productId === productId ? { ...l, qty: Math.min(l.qty + delta, onHand(productId)) } : l))
        .filter((l) => l.qty > 0),
    );
  }
  function checkout() {
    if (paid < total || !lines.length) return;
    setReceipt({ number: `SI-${String(sequence).padStart(5, "0")}`, total, paid, change, items: lines.reduce((s, l) => s + l.qty, 0) });
    setSequence((n) => n + 1);
    setCart([]);
    setTendered("");
    setPayOpen(false);
  }

  const toolbar = (
    <label className="flex items-center gap-2 text-xs text-fg-2">
      Warehouse
      <select
        value={warehouseId}
        onChange={(e) => {
          const next = e.target.value === "city" ? "city" : "main";
          setWarehouseId(next);
          setCart((current) => current.map((l) => ({ ...l, qty: Math.min(l.qty, demoProducts.find((p) => p.id === l.productId)?.stock[next] ?? 0) })).filter((l) => l.qty > 0));
        }}
        className="rounded-md border border-line-strong bg-surface px-2 py-1 text-xs text-fg"
      >
        {warehouses.map((w) => (
          <option key={w.id} value={w.id}>
            {w.name}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <ProductWindow title="Point of Sale" path="/app/pos" active="pos" toolbar={toolbar} sidebar={false}>
      <div className="relative grid gap-3 md:grid-cols-[1.5fr_1fr]">
        <section aria-label="Products">
          <div className="mb-3 flex flex-col gap-2 sm:flex-row">
            <label className="relative flex-1">
              <span className="sr-only">Search products by name or SKU</span>
              <Search aria-hidden className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-fg-3" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search or scan (F2)"
                className="w-full rounded-md border border-line-strong bg-bg-deep/60 py-2 pr-3 pl-8 text-sm text-fg placeholder:text-fg-3 focus:border-primary focus:outline-none"
              />
            </label>
            <label className="sm:w-40">
              <span className="sr-only">Category</span>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded-md border border-line-strong bg-surface px-2 py-2 text-sm text-fg">
                {categories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
          </div>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {visible.map((product) => {
              const stock = onHand(product.id) - inCart(product.id);
              const disabled = stock <= 0;
              return (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => add(product.id)}
                    disabled={disabled}
                    aria-label={`Add ${product.name}, ${formatMoney(product.price)}, ${stock} available`}
                    className="flex h-full w-full flex-col rounded-[var(--radius-md)] border border-line bg-surface/70 p-2.5 text-left transition-colors hover:border-primary/50 hover:bg-surface-hover disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <span className="text-[0.65rem] text-fg-3">{product.category}</span>
                    <span className="mt-0.5 line-clamp-2 text-xs font-medium text-fg">{product.name}</span>
                    <span className="mt-auto flex items-end justify-between gap-1 pt-2">
                      <span className="type-num text-xs font-semibold text-primary-text">{formatMoney(product.price)}</span>
                      <span className={cn("type-num text-[0.62rem]", stock <= 0 ? "text-danger-text" : stock <= 10 ? "text-warning-text" : "text-fg-3")}>
                        {stock <= 0 ? "No stock" : `${stock} left`}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
            {!visible.length && <li className="col-span-full py-8 text-center text-sm text-fg-3">No products match “{query}”.</li>}
          </ul>
        </section>

        <section aria-label="Cart" className="flex flex-col rounded-[var(--radius-md)] border border-line bg-surface/60 p-3">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wide text-fg-3">Cart · Walk-in Customer</p>
            {lines.length > 0 && (
              <button type="button" onClick={() => setCart([])} className="text-[0.7rem] text-fg-3 hover:text-danger-text">
                Clear
              </button>
            )}
          </div>
          <ul className="scroll-thin max-h-56 flex-1 space-y-1.5 overflow-y-auto" aria-live="polite">
            {lines.map((line) => (
              <li key={line.productId} className="flex items-center gap-2 rounded-md bg-bg-deep/50 p-2">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium text-fg">{line.product.name}</p>
                  <p className="type-num text-[0.65rem] text-fg-3">
                    {formatMoney(line.product.price)} {line.product.taxPercent ? `+ ${line.product.taxPercent}% tax` : "· no tax"}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <button type="button" aria-label={`Decrease ${line.product.name}`} onClick={() => changeQty(line.productId, -1)} className="rounded border border-line-strong p-1 text-fg-2 hover:text-fg">
                    {line.qty === 1 ? <Trash2 aria-hidden className="size-3" /> : <Minus aria-hidden className="size-3" />}
                  </button>
                  <span className="type-num w-6 text-center text-xs text-fg" aria-label={`Quantity ${line.qty}`}>
                    {line.qty}
                  </span>
                  <button
                    type="button"
                    aria-label={`Increase ${line.product.name}`}
                    onClick={() => changeQty(line.productId, 1)}
                    disabled={line.qty >= onHand(line.productId)}
                    className="rounded border border-line-strong p-1 text-fg-2 hover:text-fg disabled:opacity-40"
                  >
                    <Plus aria-hidden className="size-3" />
                  </button>
                </div>
                <span className="type-num w-20 text-right text-xs text-fg">{formatMoney(line.net)}</span>
              </li>
            ))}
            {!lines.length && !receipt && <li className="py-6 text-center text-xs text-fg-3">Tap a product to add it.</li>}
          </ul>

          <AnimatePresence>
            {receipt && (
              <m.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mb-2 rounded-md border border-success/30 bg-success-soft p-2.5 text-xs" role="status">
                <p className="flex items-center gap-1.5 font-semibold text-success-text">
                  <CircleCheck aria-hidden className="size-4" /> {receipt.number} posted (preview)
                </p>
                <p className="mt-1 text-fg-2">
                  {receipt.items} items · paid {formatMoney(receipt.paid)} · change <span className="type-num font-semibold text-fg">{formatMoney(receipt.change)}</span>
                </p>
                <p className="mt-1 flex items-center gap-1 text-fg-3">
                  <Printer aria-hidden className="size-3" /> In the app, an 80 mm receipt prints here.
                </p>
              </m.div>
            )}
          </AnimatePresence>

          <dl className="mt-2 space-y-1 border-t border-line pt-2 text-xs">
            <div className="flex justify-between text-fg-2">
              <dt>Subtotal</dt>
              <dd className="type-num">{formatMoney(subtotal)}</dd>
            </div>
            <div className="flex justify-between text-fg-2">
              <dt>Sales tax</dt>
              <dd className="type-num">{formatMoney(tax)}</dd>
            </div>
            <div className="flex justify-between text-sm font-semibold text-fg">
              <dt>Total</dt>
              <dd className="type-num">{formatMoney(total)}</dd>
            </div>
          </dl>
          <button
            type="button"
            disabled={!lines.length}
            onClick={() => {
              setTendered(String(Math.ceil(total / 500) * 500));
              setPayOpen(true);
            }}
            className="mt-3 w-full rounded-md bg-success py-2.5 text-sm font-semibold text-bg-deep transition-colors hover:bg-[#34d399] disabled:opacity-40"
          >
            Pay {formatMoney(total)} (F9)
          </button>
        </section>

        <Modal open={payOpen} onClose={() => setPayOpen(false)} title="Payment" description="Walk-in sales are paid in full. Cash or bank." contained>
          <div className="space-y-3">
            <div className="flex justify-between rounded-md bg-bg-deep/60 p-3 text-sm">
              <span className="text-fg-2">Amount due</span>
              <span className="type-num font-semibold text-fg">{formatMoney(total)}</span>
            </div>
            <label className="block text-sm">
              <span className="mb-1 block text-fg-2">Cash received</span>
              <input
                inputMode="decimal"
                value={tendered}
                onChange={(e) => setTendered(e.target.value.replace(/[^\d.]/g, ""))}
                className="type-num w-full rounded-md border border-line-strong bg-bg-deep/60 px-3 py-2 text-fg focus:border-primary focus:outline-none"
              />
            </label>
            <div className="flex flex-wrap gap-1.5">
              {[total, Math.ceil(total / 1000) * 1000, Math.ceil(total / 5000) * 5000].filter((v, i, a) => a.indexOf(v) === i).map((amount) => (
                <button key={amount} type="button" onClick={() => setTendered(String(amount))} className="type-num rounded-md border border-line-strong px-2 py-1 text-xs text-fg-2 hover:text-fg">
                  {formatMoney(amount)}
                </button>
              ))}
            </div>
            <div className={cn("flex justify-between rounded-md p-3 text-sm", change >= 0 ? "bg-success-soft text-success-text" : "bg-danger-soft text-danger-text")} aria-live="polite">
              <span>{change >= 0 ? "Change due" : "Still to pay"}</span>
              <span className="type-num font-semibold">{formatMoney(Math.abs(change))}</span>
            </div>
            <button type="button" onClick={checkout} disabled={change < 0} className="w-full rounded-md bg-action py-2.5 text-sm font-semibold text-white hover:bg-action-hover disabled:opacity-40">
              Complete sale
            </button>
          </div>
        </Modal>
      </div>
      <PreviewNote>
        Preview only: checkout runs in your browser and nothing is saved. In Vantra ERP, one checkout creates a posted sale invoice and a receipt in a single
        transaction, issues stock and updates the books.
      </PreviewNote>
    </ProductWindow>
  );
}
