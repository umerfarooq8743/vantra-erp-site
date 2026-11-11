"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowLeft, ArrowRight, CircleCheck } from "lucide-react";
import { workflows } from "@/data/workflows";
import type { JournalEffect } from "@/types/product";
import { cn } from "@/lib/utils";
import { TabPanel, Tabs } from "@/components/ui/tabs";

function Journal({ effect, title }: { effect: JournalEffect; title: string }) {
  return (
    <div className="rounded-[var(--radius-md)] border border-line bg-bg/60 p-3">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-fg-3">{title}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <p className="text-xs font-semibold text-primary-text">Debit</p>
          <ul className="mt-1 space-y-0.5 text-sm text-fg">
            {effect.debit.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold text-accent-text">Credit</p>
          <ul className="mt-1 space-y-0.5 text-sm text-fg">
            {effect.credit.map((c) => (
              <li key={c} className="pl-3">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/** Four documented workflows. Selecting a step reveals what it does and its business impact. */
export function WorkflowStepper() {
  const [cycle, setCycle] = useState(workflows[0].id);
  const [step, setStep] = useState(0);
  const workflow = workflows.find((w) => w.id === cycle) ?? workflows[0];
  const current = workflow.steps[Math.min(step, workflow.steps.length - 1)];

  return (
    <div className="panel p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Tabs
          idPrefix="cycle"
          label="Workflow"
          value={cycle}
          onChange={(value) => {
            setCycle(value);
            setStep(0);
          }}
          items={workflows.map((w) => ({ id: w.id, label: w.name }))}
        />
        <p className="text-sm text-fg-3">{workflow.summary}</p>
      </div>
      <TabPanel idPrefix="cycle" activeId={cycle} className="mt-6">
        <ol className={cn("grid gap-2", workflow.steps.length > 4 ? "grid-cols-2 md:grid-cols-3 xl:grid-cols-6" : "grid-cols-1 sm:grid-cols-3")}>
          {workflow.steps.map((s, i) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => setStep(i)}
                aria-current={i === step ? "step" : undefined}
                className={cn(
                  "relative flex h-full w-full flex-col rounded-[var(--radius-md)] border px-3 py-3 text-left transition-colors",
                  i === step ? "border-primary/50 bg-primary-soft" : i < step ? "border-line bg-surface" : "border-line bg-transparent hover:bg-surface/70",
                )}
              >
                <span className="flex items-center gap-2 text-[0.7rem] text-fg-3">
                  {i < step ? <CircleCheck aria-hidden className="size-3.5 text-success-text" /> : <span className="type-num">{String(i + 1).padStart(2, "0")}</span>}
                  {s.document && <span className="type-num rounded bg-surface-2 px-1.5 text-fg-2">{s.document}</span>}
                </span>
                <span className="mt-1 font-display text-sm font-semibold text-fg">{s.label}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="mt-2 h-1 overflow-hidden rounded-full bg-surface-2" aria-hidden>
          <m.div className="h-full bg-[image:var(--gradient-brand)]" animate={{ width: `${((step + 1) / workflow.steps.length) * 100}%` }} transition={{ duration: 0.4 }} />
        </div>
        <AnimatePresence mode="wait">
          <m.div key={`${cycle}-${step}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.22 }} className="mt-6 grid gap-5 md:grid-cols-[1.1fr_1fr]" aria-live="polite">
            <div>
              <h3 className="type-h3">{current.label}</h3>
              <p className="mt-2 leading-relaxed text-fg-2">{current.description}</p>
              <ul className="mt-4 space-y-2" aria-label="Business impact">
                {current.effects.map((effect) => (
                  <li key={effect} className="flex items-start gap-2 text-sm text-fg">
                    <CircleCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-success-text" />
                    {effect}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-3">
              {current.journal && <Journal effect={current.journal} title="Journal for this step" />}
              {workflow.journal && !current.journal && <Journal effect={workflow.journal} title={`Financial effect of the ${workflow.name.toLowerCase()} posting`} />}
              {!current.journal && !workflow.journal && <p className="rounded-[var(--radius-md)] border border-line p-3 text-sm text-fg-2">Each return posts its own balanced journal; select a return above to see it.</p>}
            </div>
          </m.div>
        </AnimatePresence>
        <div className="mt-6 flex justify-between gap-3">
          <button type="button" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="inline-flex items-center gap-1.5 rounded-md border border-line-strong px-3 py-2 text-sm text-fg-2 hover:text-fg disabled:opacity-40">
            <ArrowLeft aria-hidden className="size-4" /> Previous
          </button>
          <button
            type="button"
            onClick={() => setStep((s) => Math.min(workflow.steps.length - 1, s + 1))}
            disabled={step === workflow.steps.length - 1}
            className="inline-flex items-center gap-1.5 rounded-md bg-action px-3 py-2 text-sm font-medium text-white hover:bg-action-hover disabled:opacity-40"
          >
            Next step <ArrowRight aria-hidden className="size-4" />
          </button>
        </div>
      </TabPanel>
    </div>
  );
}
