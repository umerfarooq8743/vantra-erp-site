"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { connectedFlows } from "@/data/features";
import { TabPanel, Tabs } from "@/components/ui/tabs";

type FlowId = (typeof connectedFlows)[number]["id"];

/** Animated diagram of what one posting triggers, for each documented flow. */
export function ConnectedFlow() {
  const [active, setActive] = useState<FlowId>("sales");
  const flow = connectedFlows.find((f) => f.id === active) ?? connectedFlows[0];

  return (
    <div className="panel ring-brand p-4 sm:p-6">
      <Tabs idPrefix="flow" label="Connected flow" value={active} onChange={setActive} items={connectedFlows.map((f) => ({ id: f.id, label: f.title }))} className="mb-6" />
      <TabPanel idPrefix="flow" activeId={active}>
        <AnimatePresence mode="wait">
          <m.ol key={flow.id} className="grid gap-3 md:grid-cols-4" initial="hidden" animate="show" exit="hidden" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}>
            {flow.steps.map((step, i) => (
              <m.li
                key={step}
                variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.3 } } }}
                className="relative flex items-center gap-3 rounded-[var(--radius-md)] border border-line bg-bg/60 p-4 md:flex-col md:items-start"
              >
                <span className="type-num flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white">{i + 1}</span>
                <span className="text-sm font-medium text-fg">{step}</span>
                {i < flow.steps.length - 1 && (
                  <>
                    {/* Moving dashes: the posting flowing on to the next step. */}
                    <span aria-hidden className="flow-line-x absolute top-1/2 -right-3 z-10 hidden h-[2px] w-3 -translate-y-1/2 md:block" />
                    <span aria-hidden className="flow-line-y absolute -bottom-3 left-7 z-10 h-3 w-[2px] md:hidden" />
                  </>
                )}
              </m.li>
            ))}
          </m.ol>
        </AnimatePresence>
        <p className="mt-5 text-sm text-fg-2">
          Posting a transaction triggers these steps automatically, inside one database transaction: either everything is recorded, or nothing is.
        </p>
      </TabPanel>
    </div>
  );
}
