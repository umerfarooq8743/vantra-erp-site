"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import type { Scenario } from "@/types/product";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export function ScenarioExplorer({ scenarios }: { scenarios: Scenario[] }) {
  const [activeId, setActiveId] = useState(scenarios[0]?.id);
  const active = scenarios.find((s) => s.id === activeId) ?? scenarios[0];
  if (!active) return null;

  return (
    <div className="grid gap-4 lg:grid-cols-[18rem_1fr]">
      <ul className="scroll-thin flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible" aria-label="Scenarios">
        {scenarios.map((s, i) => (
          <li key={s.id} className="shrink-0">
            <button
              type="button"
              onClick={() => setActiveId(s.id)}
              aria-pressed={s.id === active.id}
              className={cn(
                "w-full rounded-[var(--radius-md)] border px-4 py-3 text-left transition-colors",
                s.id === active.id ? "border-primary/40 bg-primary-soft" : "border-line bg-surface/50 hover:bg-surface-hover",
              )}
            >
              <span className="type-num block text-[0.7rem] text-fg-3">Scenario {i + 1}</span>
              <span className="font-display text-sm font-semibold text-fg">{s.title}</span>
            </button>
          </li>
        ))}
      </ul>
      <AnimatePresence mode="wait">
        <m.article
          key={active.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22 }}
          className="panel p-5 sm:p-7"
          aria-live="polite"
        >
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="warning">Illustrative</Badge>
            {active.modules.map((mod) => (
              <Badge key={mod}>{mod}</Badge>
            ))}
          </div>
          <h3 className="type-h3 mt-4">{active.title}</h3>
          <p className="mt-1.5 text-fg-2">{active.setting}</p>
          <ol className="mt-6 space-y-3">
            {active.steps.map((step, i) => (
              <li key={step} className="flex gap-3">
                <span aria-hidden className="type-num flex size-6 shrink-0 items-center justify-center rounded-full bg-surface-2 text-xs text-primary-text ring-1 ring-line-strong">
                  {i + 1}
                </span>
                <span className="text-sm leading-relaxed text-fg">{step}</span>
              </li>
            ))}
          </ol>
          <div className="mt-6 rounded-[var(--radius-md)] border border-success/25 bg-success-soft/40 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-success-text">What the system records</p>
            <p className="mt-1 text-sm text-fg">{active.outcome}</p>
          </div>
        </m.article>
      </AnimatePresence>
    </div>
  );
}
