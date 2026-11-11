"use client";

import { useId, useState } from "react";
import { demoCustomers, demoVendors } from "@/data/demo-data";
import { formatMoney } from "@/lib/utils";
import { TabPanel, Tabs } from "@/components/ui/tabs";
import { ProductWindow, PreviewNote, TableWrap, td, tdNum, th } from "./product-window";

type Side = "customer" | "vendor";
type Entry = { date: string; doc: string; memo: string; debit: number; credit: number };

/**
 * Deterministic ledger lines that end exactly at the party's balance:
 * customers are debited by invoices and credited by receipts; vendors the reverse.
 */
export function buildLedger(side: Side, partyIndex: number, closing: number): { opening: number; entries: Entry[] } {
  const seed = partyIndex + 1;
  const a = 40000 + seed * 13500;
  const b = 25000 + seed * 9200;
  const c = 30000 + seed * 7700;
  if (side === "customer") {
    const entries: Entry[] = [
      { date: "08 Oct", doc: `SI-00${60 + seed * 3}`, memo: "Sale invoice", debit: a, credit: 0 },
      { date: "15 Oct", doc: `RV-00${70 + seed}`, memo: "Receipt · bank", debit: 0, credit: b },
      { date: "22 Oct", doc: `SI-00${90 + seed * 2}`, memo: "Sale invoice", debit: c, credit: 0 },
      { date: "29 Oct", doc: `SR-0000${seed}`, memo: "Sale return", debit: 0, credit: 1500 + seed * 250 },
      { date: "02 Nov", doc: `RV-00${88 + seed}`, memo: "Receipt · cash", debit: 0, credit: Math.round(c / 2) },
    ];
    const net = entries.reduce((s, e) => s + e.debit - e.credit, 0);
    return { opening: closing - net, entries };
  }
  const entries: Entry[] = [
    { date: "10 Oct", doc: `PI-000${20 + seed * 2}`, memo: "Purchase invoice", debit: 0, credit: a / 2 },
    { date: "18 Oct", doc: `PV-000${30 + seed}`, memo: "Payment · bank", debit: b / 2, credit: 0 },
    { date: "27 Oct", doc: `PR-0000${seed}`, memo: "Purchase return", debit: 2000 + seed * 400, credit: 0 },
    { date: "04 Nov", doc: `PI-000${40 + seed}`, memo: "Purchase invoice", debit: 0, credit: c / 2 },
  ];
  const net = entries.reduce((s, e) => s + e.credit - e.debit, 0);
  return { opening: closing - net, entries };
}

/** Customer and vendor ledgers with opening, running and closing balances. */
export function LedgerPreview({ initial }: { initial?: string }) {
  const [side, setSide] = useState<Side>(initial === "vendor" ? "vendor" : "customer");
  const [partyIndex, setPartyIndex] = useState(0);
  const selectId = useId();
  const parties = side === "customer" ? demoCustomers : demoVendors;
  const party = parties[Math.min(partyIndex, parties.length - 1)];
  const { opening, entries } = buildLedger(side, Math.min(partyIndex, parties.length - 1), party.balance);
  const sign = side === "customer" ? 1 : -1; // customer balances are debit, vendor balances credit

  // Running balance after each line (customers: debit balance; vendors: credit balance).
  const rows = entries.reduce<(Entry & { balance: number })[]>((acc, e) => {
    const previous = acc.length ? acc[acc.length - 1].balance : opening;
    return [...acc, { ...e, balance: previous + sign * (e.debit - e.credit) }];
  }, []);

  return (
    <ProductWindow title={side === "customer" ? "Customer ledger" : "Vendor ledger"} path="/app/accounts/ledger" active="accounts">
      <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <Tabs
          idPrefix="ledger"
          label="Ledger type"
          size="sm"
          value={side}
          onChange={(v) => {
            setSide(v);
            setPartyIndex(0);
          }}
          items={[
            { id: "customer", label: "Customer ledger" },
            { id: "vendor", label: "Vendor ledger" },
          ]}
        />
        <label htmlFor={selectId} className="flex items-center gap-2 text-xs text-fg-2">
          {side === "customer" ? "Customer" : "Vendor"}
          <select id={selectId} value={partyIndex} onChange={(e) => setPartyIndex(Number(e.target.value))} className="rounded-md border border-line-strong bg-surface px-2 py-1.5 text-sm text-fg">
            {parties.map((p, i) => (
              <option key={p.id} value={i}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <TabPanel idPrefix="ledger" activeId={side}>
        <p className="mb-2 text-xs text-fg-3">08 Oct – 06 Nov 2026 · {side === "customer" ? "Accounts Receivable" : "Accounts Payable"} · party lines from posted journals</p>
        <TableWrap label={`${party.name} ledger`}>
          <table className="w-full">
            <thead className="bg-surface-2/70">
              <tr>
                <th className={th}>Date</th>
                <th className={th}>Document</th>
                <th className={th}>Memo</th>
                <th className={`${th} text-right`}>Debit</th>
                <th className={`${th} text-right`}>Credit</th>
                <th className={`${th} text-right`}>Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              <tr className="bg-surface-2/40">
                <td className={td}>07 Oct</td>
                <td className={td} colSpan={2}>
                  Opening balance
                </td>
                <td className={tdNum} />
                <td className={tdNum} />
                <td className={tdNum}>{formatMoney(opening)}</td>
              </tr>
              {rows.map((r) => (
                <tr key={r.doc}>
                  <td className={td}>{r.date}</td>
                  <td className={`${td} type-num text-primary-text`}>{r.doc}</td>
                  <td className={td}>{r.memo}</td>
                  <td className={tdNum}>{r.debit ? formatMoney(r.debit) : ""}</td>
                  <td className={tdNum}>{r.credit ? formatMoney(r.credit) : ""}</td>
                  <td className={tdNum}>{formatMoney(r.balance)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="border-t border-line-strong bg-surface-2/50">
              <tr>
                <td className={`${td} font-semibold text-fg`} colSpan={5}>
                  Closing balance ({side === "customer" ? "owed to you" : "you owe"})
                </td>
                <td className={`${tdNum} font-semibold`}>{formatMoney(party.balance)}</td>
              </tr>
            </tfoot>
          </table>
        </TableWrap>
      </TabPanel>
      <PreviewNote>Party ledgers read the customer or vendor carried on each journal line, so the closing balance always matches the party’s balance and the aging report.</PreviewNote>
    </ProductWindow>
  );
}
