"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, MoreHorizontal, Plus, Search } from "lucide-react";
import { cn, formatMoney } from "@/lib/utils";
import { Badge, statusTone } from "@/components/ui/badge";
import { ProductWindow, PreviewNote, TableWrap, td, tdNum, th } from "./product-window";

type Status = "Draft" | "Posted" | "Void";
type Payment = "Paid" | "Partly paid" | "Unpaid" | "—";
type Row = { number: string; date: string; customer: string; due: string; total: number; paid: number; status: Status };

const INITIAL: Row[] = [
  { number: "SI-00128", date: "06 Nov", customer: "Green Valley Stores", due: "06 Dec", total: 53651, paid: 0, status: "Posted" },
  { number: "SI-00127", date: "06 Nov", customer: "Walk-in Customer", due: "06 Nov", total: 4820, paid: 4820, status: "Posted" },
  { number: "SI-00126", date: "05 Nov", customer: "Metro Cash Traders", due: "20 Nov", total: 38250, paid: 0, status: "Draft" },
  { number: "SI-00125", date: "05 Nov", customer: "City Mart", due: "05 Dec", total: 40870, paid: 20000, status: "Posted" },
  { number: "SI-00124", date: "05 Nov", customer: "Hilltop Grocers", due: "12 Nov", total: 21180, paid: 0, status: "Posted" },
  { number: "SI-00123", date: "04 Nov", customer: "Metro Cash Traders", due: "19 Nov", total: 47740, paid: 47740, status: "Posted" },
  { number: "SI-00122", date: "04 Nov", customer: "Walk-in Customer", due: "04 Nov", total: 6890, paid: 6890, status: "Posted" },
  { number: "SI-00121", date: "03 Nov", customer: "Green Valley Stores", due: "03 Dec", total: 15400, paid: 0, status: "Void" },
  { number: "SI-00120", date: "03 Nov", customer: "Green Valley Stores", due: "03 Dec", total: 65230, paid: 30000, status: "Posted" },
  { number: "SI-00119", date: "02 Nov", customer: "Metro Cash Traders", due: "17 Nov", total: 89640, paid: 80000, status: "Posted" },
  { number: "SI-00118", date: "02 Nov", customer: "City Mart", due: "02 Dec", total: 12300, paid: 0, status: "Draft" },
  { number: "SI-00117", date: "01 Nov", customer: "Hilltop Grocers", due: "08 Nov", total: 27950, paid: 27950, status: "Posted" },
];

const PAGE_SIZE = 8;
const FILTERS = ["All", "Draft", "Posted", "Void"] as const;
type Filter = (typeof FILTERS)[number];

function paymentOf(row: Row): Payment {
  if (row.status !== "Posted") return "—";
  if (row.paid >= row.total) return "Paid";
  return row.paid > 0 ? "Partly paid" : "Unpaid";
}

/** Sale invoice list: search, status filter, paging and row actions that change the rows. */
export function SalesListPreview() {
  const [rows, setRows] = useState<Row[]>(INITIAL);
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const [menu, setMenu] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const visible = rows.filter((r) => (filter === "All" || r.status === filter) && `${r.number} ${r.customer}`.toLowerCase().includes(query.toLowerCase()));
  const pages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const current = Math.min(page, pages - 1);
  const shown = visible.slice(current * PAGE_SIZE, current * PAGE_SIZE + PAGE_SIZE);
  const outstanding = rows.filter((r) => r.status === "Posted").reduce((s, r) => s + r.total - r.paid, 0);

  function act(number: string, action: "post" | "receipt" | "void") {
    setRows((all) =>
      all.map((r) => {
        if (r.number !== number) return r;
        if (action === "post") return { ...r, status: "Posted" };
        if (action === "void") return { ...r, status: "Void" };
        return { ...r, paid: r.total };
      }),
    );
    setNotice(action === "post" ? `${number} posted: stock issued and journal created.` : action === "void" ? `${number} voided: stock and journal reversed.` : `Receipt recorded against ${number}.`);
    setMenu(null);
  }

  return (
    <ProductWindow
      title="Sale invoices"
      path="/app/sales/invoices"
      active="sales"
      toolbar={
        <span className="inline-flex items-center gap-1.5 rounded-md bg-action px-2.5 py-1.5 text-xs font-semibold text-white">
          <Plus aria-hidden className="size-3.5" /> New invoice
        </span>
      }
    >
      <nav aria-label="Breadcrumb" className="mb-3 text-[0.7rem] text-fg-3">
        Sales <span aria-hidden>/</span> <span className="text-fg-2">Sale invoices</span>
      </nav>
      <div className="mb-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {(["Draft", "Posted", "Void"] as const).map((s) => (
          <div key={s} className="rounded-md border border-line bg-surface/70 p-2.5">
            <p className="text-[0.65rem] uppercase tracking-wide text-fg-3">{s}</p>
            <p className="type-num text-base font-semibold text-fg">{rows.filter((r) => r.status === s).length}</p>
          </div>
        ))}
        <div className="rounded-md border border-line bg-surface/70 p-2.5">
          <p className="text-[0.65rem] uppercase tracking-wide text-fg-3">Outstanding</p>
          <p className="type-num truncate text-base font-semibold text-warning-text">{formatMoney(outstanding)}</p>
        </div>
      </div>
      <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center">
        <label className="relative flex-1">
          <span className="sr-only">Search invoices</span>
          <Search aria-hidden className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-fg-3" />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(0);
            }}
            placeholder="Search number or customer"
            className="w-full rounded-md border border-line-strong bg-bg-deep/60 py-1.5 pr-3 pl-8 text-sm text-fg placeholder:text-fg-3 focus:border-primary focus:outline-none"
          />
        </label>
        <div role="group" aria-label="Filter by status" className="flex gap-1">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => {
                setFilter(f);
                setPage(0);
              }}
              className={cn("rounded-full border px-2.5 py-1 text-xs", filter === f ? "border-primary bg-primary-soft text-primary-text" : "border-line-strong text-fg-2 hover:text-fg")}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      {notice && (
        <p role="status" className="mb-2 rounded-md border border-success/30 bg-success-soft px-3 py-1.5 text-xs text-success-text">
          {notice}
        </p>
      )}
      <TableWrap label="Sale invoices">
        <table className="w-full">
          <thead className="bg-surface-2/70">
            <tr>
              <th className={th}>Number</th>
              <th className={th}>Date</th>
              <th className={th}>Customer</th>
              <th className={th}>Due</th>
              <th className={`${th} text-right`}>Total</th>
              <th className={th}>Status</th>
              <th className={th}>Payment</th>
              <th className={th}>
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {shown.map((r) => {
              const payment = paymentOf(r);
              return (
                <tr key={r.number} className="hover:bg-surface-2/40">
                  <td className={`${td} type-num text-primary-text`}>{r.number}</td>
                  <td className={td}>{r.date}</td>
                  <td className={td}>{r.customer}</td>
                  <td className={td}>{r.due}</td>
                  <td className={tdNum}>{formatMoney(r.total)}</td>
                  <td className={td}>
                    <Badge tone={statusTone(r.status)}>{r.status}</Badge>
                  </td>
                  <td className={td}>{payment === "—" ? <span className="text-fg-3">—</span> : <Badge tone={statusTone(payment)}>{payment}</Badge>}</td>
                  <td className={`${td} relative`}>
                    <button
                      type="button"
                      aria-label={`Actions for ${r.number}`}
                      aria-expanded={menu === r.number}
                      onClick={() => setMenu(menu === r.number ? null : r.number)}
                      className="rounded p-1 text-fg-3 hover:bg-surface-2 hover:text-fg"
                    >
                      <MoreHorizontal aria-hidden className="size-4" />
                    </button>
                    {menu === r.number && (
                      <div className="absolute right-2 z-10 mt-1 w-44 rounded-md border border-line-strong bg-surface p-1 shadow-[var(--shadow-lg)]">
                        {r.status === "Draft" && (
                          <button type="button" onClick={() => act(r.number, "post")} className="block w-full rounded px-2 py-1.5 text-left text-xs text-fg hover:bg-surface-2">
                            Post
                          </button>
                        )}
                        {r.status === "Posted" && payment !== "Paid" && (
                          <button type="button" onClick={() => act(r.number, "receipt")} className="block w-full rounded px-2 py-1.5 text-left text-xs text-fg hover:bg-surface-2">
                            Record receipt
                          </button>
                        )}
                        {r.status === "Posted" && r.paid === 0 && (
                          <button type="button" onClick={() => act(r.number, "void")} className="block w-full rounded px-2 py-1.5 text-left text-xs text-danger-text hover:bg-surface-2">
                            Void
                          </button>
                        )}
                        {r.status === "Posted" && r.paid > 0 && <p className="px-2 py-1.5 text-[0.7rem] text-fg-3">Void is refused while payments exist.</p>}
                        {r.status === "Void" && <p className="px-2 py-1.5 text-[0.7rem] text-fg-3">Voided documents are read-only.</p>}
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
            {!shown.length && (
              <tr>
                <td colSpan={8} className="py-6 text-center text-xs text-fg-3">
                  No invoices match.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </TableWrap>
      <div className="mt-2 flex items-center justify-between text-xs text-fg-3">
        <span>
          {visible.length ? current * PAGE_SIZE + 1 : 0}–{Math.min((current + 1) * PAGE_SIZE, visible.length)} of {visible.length}
        </span>
        <div className="flex items-center gap-1">
          <button type="button" aria-label="Previous page" disabled={current === 0} onClick={() => setPage(current - 1)} className="rounded border border-line-strong p-1 disabled:opacity-40">
            <ChevronLeft aria-hidden className="size-3.5" />
          </button>
          <span className="type-num px-1">
            {current + 1} / {pages}
          </span>
          <button type="button" aria-label="Next page" disabled={current >= pages - 1} onClick={() => setPage(current + 1)} className="rounded border border-line-strong p-1 disabled:opacity-40">
            <ChevronRight aria-hidden className="size-3.5" />
          </button>
        </div>
      </div>
      <PreviewNote>Preview only. Row actions follow the documented rules: drafts can be posted, posted invoices take receipts, and void is refused while payments exist.</PreviewNote>
    </ProductWindow>
  );
}
