"use client";

import { useEffect, useState } from "react";
import { Printer } from "lucide-react";
import { demoProducts } from "@/data/demo-data";
import { cn, formatMoney, round2 } from "@/lib/utils";
import { LogoMark } from "@/components/layout/logo";
import { ProductWindow, PreviewNote } from "./product-window";

/** SI-00128, the same invoice as the sales invoice form and its journal. */
const LINES = [
  { productId: "p1", qty: 12, discountPct: 2 },
  { productId: "p3", qty: 5, discountPct: 0 },
  { productId: "p4", qty: 40, discountPct: 0 },
];

/** Document printing: the invoice as printed on the company letterhead, with print options. */
export function InvoicePrintPreview() {
  const [title, setTitle] = useState("Tax Invoice");
  const [showBank, setShowBank] = useState(true);
  const [printing, setPrinting] = useState(false);

  useEffect(() => {
    if (!printing) return;
    const done = () => setPrinting(false);
    window.addEventListener("afterprint", done);
    window.print();
    return () => window.removeEventListener("afterprint", done);
  }, [printing]);

  const rows = LINES.flatMap((l) => {
    const p = demoProducts.find((x) => x.id === l.productId);
    if (!p) return [];
    const net = round2(p.price * l.qty * (1 - l.discountPct / 100));
    const tax = round2((net * p.taxPercent) / 100);
    return [{ ...l, name: p.name, unit: p.unit, price: p.price, taxPercent: p.taxPercent, net, tax, total: round2(net + tax) }];
  });
  const net = rows.reduce((s, r) => s + r.net, 0);
  const tax = rows.reduce((s, r) => s + r.tax, 0);

  return (
    <ProductWindow title="Invoice preview · SI-00128" path="/app/sales/invoices/128/print" active="sales">
      <div className="no-print mb-3 flex flex-wrap items-center gap-3 text-xs text-fg-2">
        <label className="flex items-center gap-1.5">
          Title
          <select value={title} onChange={(e) => setTitle(e.target.value)} className="rounded-md border border-line-strong bg-surface px-2 py-1 text-xs text-fg">
            <option>Tax Invoice</option>
            <option>Sale Invoice</option>
          </select>
        </label>
        <label className="flex items-center gap-1.5">
          <input type="checkbox" checked={showBank} onChange={(e) => setShowBank(e.target.checked)} className="accent-primary" />
          Bank details
        </label>
        <button type="button" onClick={() => setPrinting(true)} className="ml-auto inline-flex items-center gap-1.5 rounded-md bg-action px-3 py-1.5 font-semibold text-white hover:bg-action-hover">
          <Printer aria-hidden className="size-3.5" /> Print
        </button>
      </div>
      <div className="scroll-thin overflow-x-auto rounded-md bg-surface-2 p-2 sm:p-4">
        <article className={cn("mx-auto min-w-[34rem] max-w-2xl rounded-sm bg-white p-6 text-[0.72rem] leading-relaxed text-slate-700 shadow-sm", printing && "is-printing")} aria-label="Printed invoice">
          <header className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
            <div className="flex items-center gap-3">
              <LogoMark className="size-10" />
              <div>
                <p className="text-sm font-bold text-slate-900">Vantra Demo Traders</p>
                <p>Demo address, City · Demo number</p>
                <p>NTN 0000000-0 · STRN 00-00-0000-000-00</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-base font-bold tracking-wide text-slate-900 uppercase">{title}</p>
              <p className="type-num">SI-00128</p>
            </div>
          </header>
          <section className="grid grid-cols-2 gap-4 py-4">
            <div>
              <p className="font-semibold text-slate-900">Bill to</p>
              <p>Green Valley Stores</p>
              <p>Customer code C-00002</p>
            </div>
            <dl className="grid grid-cols-2 gap-x-3 text-right">
              <dt>Invoice date</dt>
              <dd className="type-num">06 Nov 2026</dd>
              <dt>Due date</dt>
              <dd className="type-num">06 Dec 2026</dd>
              <dt>Warehouse</dt>
              <dd>Main Warehouse</dd>
            </dl>
          </section>
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-y border-slate-300 text-left text-slate-900">
                <th className="py-1.5 font-semibold">Item</th>
                <th className="py-1.5 text-right font-semibold">Qty</th>
                <th className="py-1.5 text-right font-semibold">Price</th>
                <th className="py-1.5 text-right font-semibold">Disc.</th>
                <th className="py-1.5 text-right font-semibold">Tax</th>
                <th className="py-1.5 text-right font-semibold">Amount</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.productId} className="border-b border-slate-100">
                  <td className="py-1.5">{r.name}</td>
                  <td className="type-num py-1.5 text-right">
                    {r.qty} {r.unit}
                  </td>
                  <td className="type-num py-1.5 text-right">{formatMoney(r.price, { symbol: false })}</td>
                  <td className="type-num py-1.5 text-right">{r.discountPct ? `${r.discountPct}%` : "—"}</td>
                  <td className="type-num py-1.5 text-right">{r.taxPercent}%</td>
                  <td className="type-num py-1.5 text-right">{formatMoney(r.total, { symbol: false })}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <dl className="ml-auto mt-3 w-56 space-y-0.5">
            <div className="flex justify-between">
              <dt>Net</dt>
              <dd className="type-num">{formatMoney(net)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Sales tax</dt>
              <dd className="type-num">{formatMoney(tax)}</dd>
            </div>
            <div className="flex justify-between border-t border-slate-300 pt-1 text-sm font-bold text-slate-900">
              <dt>Total</dt>
              <dd className="type-num">{formatMoney(net + tax)}</dd>
            </div>
          </dl>
          <footer className="mt-6 grid grid-cols-2 gap-6 border-t border-slate-200 pt-4">
            <div>
              {showBank && (
                <p>
                  <span className="font-semibold text-slate-900">Bank:</span> Demo Bank Ltd. · PK00 DEMO 0000 0000 0000 0000
                </p>
              )}
              <p className="mt-1 text-slate-500">Terms: goods once sold are returned only against this invoice.</p>
            </div>
            <div className="self-end text-right">
              <p className="inline-block border-t border-slate-400 px-6 pt-1">Authorised signature</p>
            </div>
          </footer>
        </article>
      </div>
      <PreviewNote>Letterhead, title, tax numbers, bank details and terms come from Company Settings. Totals match the posted invoice and its journal.</PreviewNote>
    </ProductWindow>
  );
}
