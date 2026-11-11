import { Building2, CircleCheck, Lock, Mail, Search } from "lucide-react";
import type { FeatureVisualKey } from "@/types/product";
import { cn } from "@/lib/utils";

const box = "rounded-[var(--radius-md)] border border-line bg-bg-deep/60 p-3 text-xs";
const row = "flex items-center justify-between gap-2 rounded bg-surface/80 px-2.5 py-1.5";
const num = "type-num text-fg";

/** A compact, illustrative UI fragment for each feature (demo values). */
export function FeatureVisual({ visual }: { visual: FeatureVisualKey }) {
  switch (visual) {
    case "companies":
      return (
        <div className={box}>
          {["Vantra Demo Traders · Owner", "Demo Wholesale Co. · Manager"].map((c, i) => (
            <div key={c} className={cn(row, "mb-1.5", i === 0 && "ring-1 ring-primary/40")}>
              <span className="flex items-center gap-2 text-fg">
                <Building2 aria-hidden className="size-3.5 text-primary-text" />
                {c}
              </span>
              {i === 0 && <span className="text-[0.65rem] text-primary-text">current</span>}
            </div>
          ))}
          <p className="mt-2 text-fg-3">Separate data, team, books and settings per company.</p>
        </div>
      );
    case "sales":
    case "purchases":
      return (
        <div className={box}>
          <div className="flex flex-wrap items-center gap-1.5">
            {(visual === "sales" ? ["SO-00052", "SI-00128", "RV-00094"] : ["PO-00031", "PI-00048", "PV-00036"]).map((d, i, a) => (
              <span key={d} className="flex items-center gap-1.5">
                <span className={cn("type-num rounded px-2 py-1", i === 1 ? "bg-primary-soft text-primary-text" : "bg-surface text-fg")}>{d}</span>
                {i < a.length - 1 && <span aria-hidden className="text-fg-3">→</span>}
              </span>
            ))}
          </div>
          <p className="mt-2 text-fg-3">{visual === "sales" ? "Order → invoice → receipt, with returns from the invoice." : "Order → invoice → payment, stock received on posting."}</p>
        </div>
      );
    case "inventory":
    case "warehouses":
      return (
        <div className={box}>
          {[
            ["Main Warehouse", 64, 80],
            ["City Store", 12, 20],
          ].map(([w, q, max]) => (
            <div key={String(w)} className="mb-2">
              <div className="flex justify-between text-fg-2">
                <span>{w}</span>
                <span className={num}>{q} tins</span>
              </div>
              <div className="mt-1 h-1.5 rounded-full bg-surface-2">
                <div className="h-full rounded-full bg-success" style={{ width: `${(Number(q) / Number(max)) * 100}%` }} />
              </div>
            </div>
          ))}
          <p className="text-fg-3">{visual === "inventory" ? "Cooking Oil 5 L · avg cost Rs 2,510" : "TRF-00013 moved 12 tins at cost"}</p>
        </div>
      );
    case "pos":
      return (
        <div className={cn(box, "grid grid-cols-[1fr_auto] gap-2")}>
          <div className="grid grid-cols-2 gap-1.5">
            {["Rice 5 kg", "Sugar 1 kg", "Oil 5 L", "Tea 900 g"].map((p) => (
              <span key={p} className="rounded bg-surface px-2 py-1.5 text-fg">
                {p}
              </span>
            ))}
          </div>
          <div className="flex w-24 flex-col justify-between rounded bg-surface p-2">
            <span className="text-fg-3">Total</span>
            <span className={num}>Rs 3,229</span>
            <span className="rounded bg-success px-1 py-0.5 text-center text-[0.65rem] font-semibold text-bg-deep">Pay</span>
          </div>
        </div>
      );
    case "journal":
      return (
        <div className={box}>
          {[
            ["Accounts Receivable", "53,651", ""],
            ["Cost of Goods Sold", "43,190", ""],
            ["  Sales", "", "49,862"],
            ["  Sales Tax Payable", "", "3,789"],
            ["  Inventory", "", "43,190"],
          ].map(([a, d, c]) => (
            <div key={a} className="grid grid-cols-[1fr_4.5rem_4.5rem] gap-2 py-0.5">
              <span className={cn("text-fg-2", a.startsWith("  ") && "pl-3")}>{a.trim()}</span>
              <span className={cn(num, "text-right")}>{d}</span>
              <span className={cn(num, "text-right")}>{c}</span>
            </div>
          ))}
          <p className="mt-1 flex items-center gap-1 text-success-text">
            <CircleCheck aria-hidden className="size-3.5" /> Balanced: 96,841 = 96,841
          </p>
        </div>
      );
    case "reports":
    case "csv":
      return (
        <div className={box}>
          <div className="flex h-14 items-end gap-1">
            {[48, 62, 55, 78, 66, 90, 72].map((h, i) => (
              <div key={i} className="flex-1 rounded-t-sm bg-primary/70" style={{ height: `${h}%` }} />
            ))}
          </div>
          <p className="mt-2 flex justify-between text-fg-3">
            <span>{visual === "csv" ? "vantra-demo-sales-summary.csv" : "Profit & Loss · Balance Sheet · 18 more"}</span>
          </p>
        </div>
      );
    case "customer":
    case "vendor":
      return (
        <div className={box}>
          <p className="font-semibold text-fg">{visual === "customer" ? "Green Valley Stores" : "National Oil Mills"}</p>
          <dl className="mt-2 grid grid-cols-3 gap-1.5">
            {(visual === "customer"
              ? [
                  ["Balance", "248,600"],
                  ["Limit", "400,000"],
                  ["Credit days", "30"],
                ]
              : [
                  ["Owed", "151,200"],
                  ["Not due", "148,090"],
                  ["1–30 days", "3,110"],
                ]
            ).map(([k, v]) => (
              <div key={k} className="rounded bg-surface px-2 py-1">
                <dt className="text-fg-3">{k}</dt>
                <dd className={num}>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      );
    case "product":
      return (
        <div className={box}>
          <p className="font-semibold text-fg">Cooking Oil 5 L · P-00003</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {["Edible Oil", "Golden Leaf", "Tin", "Tax 18%"].map((t) => (
              <span key={t} className="rounded-full bg-surface px-2 py-0.5 text-fg-2">
                {t}
              </span>
            ))}
          </div>
          <p className="mt-2 text-fg-3">
            Price Rs 2,890 · avg cost Rs 2,510 · margin <span className={num}>13.1%</span>
          </p>
        </div>
      );
    case "permissions":
      return (
        <div className={box}>
          <div className="grid grid-cols-[4.5rem_repeat(4,1fr)] gap-1 text-center text-[0.65rem]">
            {["", "view", "create", "post", "void"].map((h) => (
              <span key={h} className="text-fg-3">
                {h}
              </span>
            ))}
            {[
              ["sales", [1, 1, 1, 0]],
              ["pos", [1, 0, 0, 0]],
              ["payments", [1, 1, 0, 0]],
            ].map(([m, flags]) => [
              <span key={String(m)} className="text-left text-fg-2">
                {String(m)}
              </span>,
              ...(flags as number[]).map((f, i) => (
                <span key={`${m}-${i}`} className={cn("rounded py-0.5", f ? "bg-primary-soft text-primary-text" : "bg-surface text-fg-3")}>
                  {f ? "✓" : "–"}
                </span>
              )),
            ])}
          </div>
          <p className="mt-2 text-fg-3">Cashier role, illustrative.</p>
        </div>
      );
    case "activity":
      return (
        <div className={box}>
          <p className="text-fg">
            <span className="font-semibold">Bilal A.</span> updated Cooking Oil 5 L
          </p>
          <p className="mt-1.5 flex gap-2">
            <span className="text-fg-3">Sale price</span>
            <span className="text-danger-text line-through">Rs 2,790</span>
            <span className="text-success-text">Rs 2,890</span>
          </p>
        </div>
      );
    case "settings":
      return (
        <div className={box}>
          {[
            ["Currency", "PKR · Rs"],
            ["Timezone", "Asia/Karachi"],
            ["Low-stock level", "10"],
          ].map(([k, v]) => (
            <div key={k} className={cn(row, "mb-1.5")}>
              <span className="text-fg-3">{k}</span>
              <span className="text-fg">{v}</span>
            </div>
          ))}
        </div>
      );
    case "numbering":
      return (
        <div className={box}>
          <div className="flex flex-wrap gap-1.5">
            {["SO", "SI", "SR", "PO", "PI", "PR", "ADJ", "TRF", "RV", "PV", "JV"].map((p) => (
              <span key={p} className="type-num rounded bg-surface px-1.5 py-0.5 text-fg-2">
                {p}
              </span>
            ))}
          </div>
          <p className="mt-2">
            Next sale invoice: <span className={cn(num, "text-primary-text")}>SI-00129</span>
          </p>
        </div>
      );
    case "invite":
      return (
        <div className={box}>
          <p className="flex items-center gap-2 text-fg">
            <Mail aria-hidden className="size-3.5 text-accent-text" /> Invitation to Vantra Demo Traders
          </p>
          <p className="mt-1.5 text-fg-3">Role: Cashier · single-use link · expires in 72 h</p>
          <span className="mt-2 inline-block rounded bg-action px-2 py-1 text-[0.65rem] font-semibold text-white">Accept invitation</span>
        </div>
      );
    case "recovery":
      return (
        <div className={box}>
          <p className="flex items-center gap-2 text-fg">
            <Lock aria-hidden className="size-3.5 text-danger-text" /> Reset your password
          </p>
          <p className="mt-1.5 text-fg-3">Link valid 60 minutes, single use. Other sessions end after the reset.</p>
        </div>
      );
    case "search":
      return (
        <div className={box}>
          <div className="flex items-center gap-2 rounded bg-surface px-2 py-1.5 text-fg-2">
            <Search aria-hidden className="size-3.5" /> green val
            <kbd className="ml-auto rounded border border-line-strong px-1 text-[0.6rem]">Ctrl K</kbd>
          </div>
          <ul className="mt-1.5 space-y-1">
            {["Customer · Green Valley Stores", "SI-00128 · Green Valley Stores", "RV-00090 · Green Valley Stores"].map((r) => (
              <li key={r} className="rounded px-2 py-1 text-fg">
                {r}
              </li>
            ))}
          </ul>
        </div>
      );
    case "printing":
      return (
        <div className={cn(box, "grid grid-cols-[1fr_auto] gap-2")}>
          <div className="rounded bg-white p-2 text-[0.6rem] text-slate-700">
            <p className="font-bold text-slate-900">TAX INVOICE · SI-00128</p>
            <p>Vantra Demo Traders</p>
            <p className="mt-1 border-t border-slate-200 pt-1">Total Rs 53,651</p>
          </div>
          <div className="w-14 rounded bg-white p-1.5 font-mono text-[0.5rem] text-slate-700">
            <p className="text-center font-bold">RECEIPT</p>
            <p>80 mm</p>
          </div>
        </div>
      );
  }
}
