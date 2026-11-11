"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { features, featureCategories } from "@/data/features";
import { cn } from "@/lib/utils";
import { toneIcon } from "@/components/ui/badge";
import { FeatureVisual } from "@/components/product/feature-visual";

type Category = (typeof featureCategories)[number] | "All";

/** All 20 features as a selectable list, with a detail panel and a visual for the selected one. */
export function FeatureExplorer() {
  const [category, setCategory] = useState<Category>("All");
  const [selectedId, setSelectedId] = useState(features[0].id);
  const list = features.filter((f) => category === "All" || f.category === category);
  const selected = features.find((f) => f.id === selectedId) ?? features[0];

  return (
    <div>
      <div role="group" aria-label="Filter features" className="scroll-thin mb-6 flex gap-2 overflow-x-auto pb-1 lg:justify-center">
        {(["All", ...featureCategories] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={category === c}
            onClick={() => {
              setCategory(c);
              const first = features.find((f) => c === "All" || f.category === c);
              if (first) setSelectedId(first.id);
            }}
            className={cn("shrink-0 rounded-full border px-3.5 py-1.5 text-sm", category === c ? "border-primary bg-primary-soft text-primary-text" : "border-line-strong text-fg-2 hover:text-fg")}
          >
            {c} <span className="type-num text-xs text-fg-3">{c === "All" ? features.length : features.filter((f) => f.category === c).length}</span>
          </button>
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
        <ul className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2" aria-label="Features">
          {list.map((f) => {
            const active = f.id === selected.id;
            return (
              <li key={f.id}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedId(f.id)}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-[var(--radius-md)] border p-3 text-left transition-colors",
                    active ? "border-primary/50 bg-primary-soft/60" : "border-transparent hover:border-line hover:bg-surface/70",
                  )}
                >
                  <span aria-hidden className={cn("flex size-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] ring-1", toneIcon[f.tone])}>
                    <f.icon className="size-4" strokeWidth={1.8} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-sm font-semibold text-fg">{f.title}</span>
                    <span className="block text-xs text-fg-2">{f.summary}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <AnimatePresence mode="wait">
            <m.article
              key={selected.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="panel ring-brand p-5 sm:p-7"
              aria-live="polite"
            >
              <p className="type-eyebrow">{selected.category}</p>
              <h3 className="type-h3 mt-2">{selected.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-fg-2">{selected.detail}</p>
              <p className="mt-4 rounded-[var(--radius-md)] border border-success/25 bg-success-soft/40 p-3 text-sm text-fg">
                <span className="font-semibold text-success-text">Business benefit: </span>
                {selected.benefit}
              </p>
              <div className="mt-5">
                <FeatureVisual visual={selected.visual} />
              </div>
              <p className="mt-2 text-[0.7rem] text-fg-3">Illustrative interface fragment with demo data.</p>
            </m.article>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
