"use client";

import { useState } from "react";
import { CircleCheck } from "lucide-react";
import { demoAccounts, demoJournals, type AccountType } from "@/data/demo-data";
import { cn, formatMoney } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { TabPanel, Tabs } from "@/components/ui/tabs";
import { ProductWindow, PreviewNote, TableWrap, td, tdNum, th } from "./product-window";

type View = "chart" | "journals" | "trial";
const TYPES: AccountType[] = ["Assets", "Liabilities", "Equity", "Income", "Expenses"];
const VIEW_PATH: Record<View, string> = { chart: "/app/accounts/chart", journals: "/app/accounts/journals", trial: "/app/accounts/trial-balance" };

const VIEWS: View[] = ["chart", "journals", "trial"];

export function AccountingPreview({ initial }: { initial?: string }) {
  const [view, setView] = useState<View>(VIEWS.find((v) => v === initial) ?? "chart");
  const [journalId, setJournalId] = useState(demoJournals[0].id);
  const journal = demoJournals.find((j) => j.id === journalId) ?? demoJournals[0];

  const totalDebit = demoAccounts.reduce((s, a) => s + Math.max(a.balance, 0), 0);
  const totalCredit = demoAccounts.reduce((s, a) => s + Math.max(-a.balance, 0), 0);
  const jDebit = journal.lines.reduce((s, l) => s + l.debit, 0);
  const jCredit = journal.lines.reduce((s, l) => s + l.credit, 0);

  return (
    <ProductWindow title="Accounts" path={VIEW_PATH[view]} active="accounts">
      <Tabs
        idPrefix="acc"
        label="Accounting views"
        value={view}
        onChange={setView}
        className="mb-3"
        items={[
          { id: "chart", label: "Chart of accounts" },
          { id: "journals", label: "Journals" },
          { id: "trial", label: "Trial balance" },
        ]}
      />
      <TabPanel idPrefix="acc" activeId={view}>
        {view === "chart" && (
          <TableWrap label="Chart of accounts">
            <table className="w-full">
              <thead className="bg-surface-2/70">
                <tr>
                  <th className={th}>Code</th>
                  <th className={th}>Account</th>
                  <th className={`${th} text-right`}>Balance</th>
                </tr>
              </thead>
              <tbody>
                {TYPES.map((type) => {
                  const accounts = demoAccounts.filter((a) => a.type === type);
                  const groupTotal = accounts.reduce((s, a) => s + a.balance, 0);
                  return [
                    <tr key={type} className="border-t border-line bg-surface-2/30">
                      <td className={`${td} font-semibold text-fg`} colSpan={2}>
                        {type} <span className="font-normal text-fg-3">(group)</span>
                      </td>
                      <td className={`${tdNum} font-semibold`}>{formatMoney(Math.abs(groupTotal))}</td>
                    </tr>,
                    ...accounts.map((a) => (
                      <tr key={a.code} className="border-t border-line/60">
                        <td className={`${td} type-num pl-6`}>{a.code}</td>
                        <td className={td}>
                          {a.name}
                          {a.system && <span className="ml-2 text-[0.6rem] uppercase tracking-wide text-fg-3">system</span>}
                        </td>
                        <td className={tdNum}>
                          {formatMoney(Math.abs(a.balance))} <span className="text-fg-3">{a.balance >= 0 ? "Dr" : "Cr"}</span>
                        </td>
                      </tr>
                    )),
                  ];
                })}
              </tbody>
            </table>
          </TableWrap>
        )}

        {view === "journals" && (
          <div className="grid gap-3 lg:grid-cols-[0.9fr_1.4fr]">
            <ul className="space-y-1.5" aria-label="Journal entries">
              {demoJournals.map((j) => (
                <li key={j.id}>
                  <button
                    type="button"
                    onClick={() => setJournalId(j.id)}
                    aria-pressed={j.id === journalId}
                    className={cn(
                      "w-full rounded-md border px-3 py-2 text-left transition-colors",
                      j.id === journalId ? "border-primary/40 bg-primary-soft" : "border-line bg-surface/60 hover:bg-surface-hover",
                    )}
                  >
                    <span className="flex justify-between gap-2 text-xs">
                      <span className="type-num text-fg">{j.number}</span>
                      <span className="text-fg-3">{j.date}</span>
                    </span>
                    <span className="mt-0.5 block text-xs text-fg-2">
                      {j.memo} · <span className="type-num text-primary-text">{j.source}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <div>
              <TableWrap label={`Journal ${journal.number}`}>
                <table className="w-full">
                  <thead className="bg-surface-2/70">
                    <tr>
                      <th className={th}>Account</th>
                      <th className={`${th} text-right`}>Debit</th>
                      <th className={`${th} text-right`}>Credit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {journal.lines.map((l, i) => (
                      <tr key={i}>
                        <td className={td}>
                          <span className={cn(l.credit > 0 && "pl-4")}>{l.account}</span>
                          {l.party && <span className="block text-[0.65rem] text-fg-3">Party: {l.party}</span>}
                        </td>
                        <td className={tdNum}>{l.debit ? formatMoney(l.debit) : ""}</td>
                        <td className={tdNum}>{l.credit ? formatMoney(l.credit) : ""}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="border-t border-line-strong bg-surface-2/50">
                    <tr>
                      <td className={`${td} font-semibold text-fg`}>Total</td>
                      <td className={`${tdNum} font-semibold`}>{formatMoney(jDebit)}</td>
                      <td className={`${tdNum} font-semibold`}>{formatMoney(jCredit)}</td>
                    </tr>
                  </tfoot>
                </table>
              </TableWrap>
              <p className="mt-2 flex items-center gap-1.5 text-xs text-success-text">
                <CircleCheck aria-hidden className="size-4" /> Debits equal credits. Created by the posting rule for {journal.source.split("-")[0]} documents.
              </p>
            </div>
          </div>
        )}

        {view === "trial" && (
          <div>
            <TableWrap label="Trial balance">
              <table className="w-full">
                <thead className="bg-surface-2/70">
                  <tr>
                    <th className={th}>Code</th>
                    <th className={th}>Account</th>
                    <th className={`${th} text-right`}>Debit</th>
                    <th className={`${th} text-right`}>Credit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {demoAccounts.map((a) => (
                    <tr key={a.code}>
                      <td className={`${td} type-num`}>{a.code}</td>
                      <td className={td}>{a.name}</td>
                      <td className={tdNum}>{a.balance > 0 ? formatMoney(a.balance) : ""}</td>
                      <td className={tdNum}>{a.balance < 0 ? formatMoney(-a.balance) : ""}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="border-t border-line-strong bg-surface-2/50">
                  <tr>
                    <td className={`${td} font-semibold text-fg`} colSpan={2}>
                      Total
                    </td>
                    <td className={`${tdNum} font-semibold`}>{formatMoney(totalDebit)}</td>
                    <td className={`${tdNum} font-semibold`}>{formatMoney(totalCredit)}</td>
                  </tr>
                </tfoot>
              </table>
            </TableWrap>
            <div className="mt-2">
              <Badge tone={totalDebit === totalCredit ? "success" : "danger"} dot>
                {totalDebit === totalCredit ? "Balanced: difference Rs 0" : `Out of balance by ${formatMoney(totalDebit - totalCredit)}`}
              </Badge>
            </div>
          </div>
        )}
      </TabPanel>
      <PreviewNote>Every posted document creates one balanced journal through the posting rules. Credits are indented, as in the classic journal layout.</PreviewNote>
    </ProductWindow>
  );
}
