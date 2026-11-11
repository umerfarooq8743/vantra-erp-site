"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { activityEntries, type ActivityEntry } from "@/data/demo-data";
import { cn } from "@/lib/utils";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { ProductWindow, PreviewNote } from "./product-window";

type Filter = "All" | ActivityEntry["recordType"];
const FILTERS: Filter[] = ["All", "Document", "Payment", "Product", "Settings", "Member"];

const actionTone: Record<ActivityEntry["action"], BadgeTone> = {
  Created: "success",
  Updated: "primary",
  Posted: "success",
  Voided: "danger",
  Invited: "accent",
  "Role changed": "accent",
  Deleted: "danger",
};

export function ActivityPreview() {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>("a4");

  const entries = activityEntries.filter(
    (e) => (filter === "All" || e.recordType === filter) && `${e.summary} ${e.user} ${e.record}`.toLowerCase().includes(query.toLowerCase()),
  );
  const days = ["Today", "Yesterday"] as const;

  return (
    <ProductWindow title="Activity Log" path="/app/admin/activity" active="activity">
      <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center">
        <label className="flex-1">
          <span className="sr-only">Search activity</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search activity"
            className="w-full rounded-md border border-line-strong bg-bg-deep/60 px-3 py-1.5 text-sm text-fg placeholder:text-fg-3 focus:border-primary focus:outline-none"
          />
        </label>
        <div className="scroll-thin flex gap-1 overflow-x-auto" role="group" aria-label="Filter by record type">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={cn("shrink-0 rounded-full border px-2.5 py-1 text-xs", filter === f ? "border-primary bg-primary-soft text-primary-text" : "border-line-strong text-fg-2 hover:text-fg")}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      {days.map((day) => {
        const items = entries.filter((e) => e.day === day);
        if (!items.length) return null;
        return (
          <section key={day} className="mb-3" aria-label={day}>
            <p className="mb-1.5 text-[0.68rem] font-semibold uppercase tracking-wide text-fg-3">{day}</p>
            <ul className="space-y-1.5">
              {items.map((entry) => {
                const isOpen = open === entry.id;
                return (
                  <li key={entry.id} className="rounded-md border border-line bg-surface/60">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`act-${entry.id}`}
                      onClick={() => setOpen(isOpen ? null : entry.id)}
                      className="flex w-full items-start gap-3 px-3 py-2 text-left"
                    >
                      <span aria-hidden className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-surface-hover text-[0.65rem] font-semibold text-fg">
                        {entry.user.slice(0, 2).toUpperCase()}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-1.5 text-xs">
                          <span className="font-medium text-fg">{entry.user}</span>
                          <span className="text-fg-3">{entry.role}</span>
                          <Badge tone={actionTone[entry.action]}>{entry.action}</Badge>
                          <span className="type-num text-primary-text">{entry.record}</span>
                        </span>
                        <span className="mt-0.5 block text-xs text-fg-2">{entry.summary}</span>
                      </span>
                      <span className="type-num shrink-0 text-[0.7rem] text-fg-3">{entry.time}</span>
                      <ChevronDown aria-hidden className={cn("size-4 shrink-0 text-fg-3 transition-transform", isOpen && "rotate-180")} />
                    </button>
                    {isOpen && (
                      <div id={`act-${entry.id}`} className="border-t border-line px-3 py-2">
                        <table className="w-full text-xs">
                          <caption className="sr-only">Field changes</caption>
                          <thead>
                            <tr className="text-fg-3">
                              <th className="pb-1 text-left font-medium">Field</th>
                              <th className="pb-1 text-left font-medium">Before</th>
                              <th className="pb-1 text-left font-medium">After</th>
                            </tr>
                          </thead>
                          <tbody>
                            {entry.changes.map((c) => (
                              <tr key={c.field}>
                                <td className="py-0.5 pr-2 text-fg-2">{c.field}</td>
                                <td className="py-0.5 pr-2 text-danger-text line-through decoration-danger/50">{c.before}</td>
                                <td className="py-0.5 text-success-text">{c.after}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
      {!entries.length && <p className="py-6 text-center text-xs text-fg-3">No activity matches these filters.</p>}
      <PreviewNote>Every write records who, their role, when, the record and field-level before → after values. Logging never blocks the business action.</PreviewNote>
    </ProductWindow>
  );
}
