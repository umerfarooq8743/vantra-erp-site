"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, CircleCheck } from "lucide-react";
import { modules } from "@/data/modules";
import { cn } from "@/lib/utils";
import { toneIcon } from "@/components/ui/badge";
import { TabPanel } from "@/components/ui/tabs";
import { LazyPreview } from "@/components/product/lazy-preview";

/** Seven modules as a vertical tab list, each with its own screen. */
export function ModuleShowcase() {
  const [activeId, setActiveId] = useState(modules[0].id);
  const active = modules.find((mod) => mod.id === activeId) ?? modules[0];

  function onKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    const keys: Record<string, number> = { ArrowDown: (index + 1) % modules.length, ArrowRight: (index + 1) % modules.length, ArrowUp: (index - 1 + modules.length) % modules.length, ArrowLeft: (index - 1 + modules.length) % modules.length, Home: 0, End: modules.length - 1 };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = modules[keys[event.key]];
    setActiveId(next.id);
    document.getElementById(`module-tab-${next.id}`)?.focus();
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[17rem_1fr]">
      <div role="tablist" aria-label="Modules" aria-orientation="vertical" className="scroll-thin flex gap-1.5 overflow-x-auto pb-1 xl:flex-col xl:overflow-visible">
        {modules.map((mod, i) => {
          const selected = mod.id === active.id;
          return (
            <button
              key={mod.id}
              id={`module-tab-${mod.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls="module-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(mod.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                "flex shrink-0 items-center gap-3 rounded-[var(--radius-md)] border px-3 py-2.5 text-left transition-colors",
                selected ? "border-primary/50 bg-primary-soft/60" : "border-transparent hover:bg-surface/70",
              )}
            >
              <span aria-hidden className={cn("flex size-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] ring-1", toneIcon[mod.tone])}>
                <mod.icon className="size-4" strokeWidth={1.8} />
              </span>
              <span className="whitespace-nowrap font-display text-sm font-semibold text-fg xl:whitespace-normal">{mod.name}</span>
            </button>
          );
        })}
      </div>
      <TabPanel idPrefix="module" activeId={active.id} className="min-w-0">
        <AnimatePresence mode="wait">
          <m.div key={active.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22 }} className="grid gap-6 2xl:grid-cols-[0.8fr_1.2fr]">
            <div>
              <h3 className="type-h3">{active.name}</h3>
              <p className="mt-1 font-medium text-primary-text">{active.tagline}</p>
              <p className="mt-3 text-sm leading-relaxed text-fg-2">{active.description}</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2 2xl:grid-cols-1">
                {active.capabilities.map((c) => (
                  <li key={c} className="flex gap-2 text-sm text-fg">
                    <CircleCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-success-text" />
                    {c}
                  </li>
                ))}
              </ul>
              <ol className="mt-5 flex flex-wrap items-center gap-1.5 text-xs" aria-label="Workflow">
                {active.workflow.map((step, i) => (
                  <li key={step} className="flex items-center gap-1.5">
                    <span className="rounded-md bg-surface-2 px-2 py-1 text-fg">{step}</span>
                    {i < active.workflow.length - 1 && <ArrowRight aria-hidden className="size-3.5 text-fg-3" />}
                  </li>
                ))}
              </ol>
              <p className="mt-5 rounded-[var(--radius-md)] border border-primary/25 bg-primary-soft/40 p-3 text-sm text-fg">
                <span className="font-semibold text-primary-text">Business benefit: </span>
                {active.benefit}
              </p>
            </div>
            <div className="min-w-0">
              <LazyPreview preview={active.preview} />
            </div>
          </m.div>
        </AnimatePresence>
      </TabPanel>
    </div>
  );
}
