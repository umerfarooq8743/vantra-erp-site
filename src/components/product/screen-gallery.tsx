"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ChartColumn, ChevronLeft, ChevronRight, FileText, Landmark, LayoutDashboard, Maximize2, Settings, Store, Truck, Warehouse, type LucideIcon } from "lucide-react";
import { screenCategories, screens, type ScreenCategory } from "@/data/screenshots";
import { cn } from "@/lib/utils";
import { Modal } from "@/components/ui/modal";
import { previews } from "./preview-registry";

const ICONS: Record<ScreenCategory, LucideIcon> = {
  Dashboard: LayoutDashboard,
  Sales: FileText,
  Purchases: Truck,
  Inventory: Warehouse,
  POS: Store,
  Accounting: Landmark,
  Reports: ChartColumn,
  Administration: Settings,
};

/** A light schematic of a screen layout for the card; the real screen opens in the viewer. */
function Schematic({ category }: { category: ScreenCategory }) {
  const Icon = ICONS[category];
  return (
    <div aria-hidden className="relative h-28 overflow-hidden rounded-[var(--radius-md)] border border-line bg-bg-deep/70 p-2.5">
      <div className="flex gap-2">
        <div className="hidden w-10 shrink-0 space-y-1.5 sm:block">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className={cn("h-1.5 rounded-full", i === 1 ? "bg-primary/70" : "bg-surface-hover")} />
          ))}
        </div>
        <div className="flex-1 space-y-1.5">
          <div className="flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-5 flex-1 rounded bg-surface-2" />
            ))}
          </div>
          {category === "Reports" || category === "Dashboard" ? (
            <div className="flex h-12 items-end gap-1">
              {[40, 65, 50, 80, 58, 90, 72, 60].map((h, i) => (
                <div key={i} className="flex-1 rounded-t-sm bg-primary/50" style={{ height: `${h}%` }} />
              ))}
            </div>
          ) : (
            [0, 1, 2, 3].map((i) => <div key={i} className="h-2 rounded-full bg-surface-hover" style={{ width: `${92 - i * 11}%` }} />)
          )}
        </div>
      </div>
      <span className="absolute right-2.5 bottom-2.5 flex size-8 items-center justify-center rounded-md bg-primary-soft text-primary-text">
        <Icon className="size-4" />
      </span>
    </div>
  );
}

/** Interactive product tour: filter by category, open any of the 24 screens full-size. */
export function ScreenGallery() {
  const [category, setCategory] = useState<ScreenCategory | "All">("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const visible = screens.filter((s) => category === "All" || s.category === category);
  const current = openIndex === null ? null : visible[openIndex];
  const Preview = current ? previews[current.preview] : null;

  function step(delta: number) {
    setOpenIndex((i) => (i === null ? null : (i + delta + visible.length) % visible.length));
  }

  // Left/right arrows move between screens, unless the visitor is typing or using a control inside the screen.
  useEffect(() => {
    if (openIndex === null) return;
    function onKey(event: KeyboardEvent) {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      const target = event.target instanceof HTMLElement ? event.target : null;
      if (target?.closest("input, select, textarea, [role='slider'], [role='tab'], [role='tablist']")) return;
      event.preventDefault();
      setOpenIndex((i) => (i === null ? null : (i + (event.key === "ArrowRight" ? 1 : -1) + visible.length) % visible.length));
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openIndex, visible.length]);

  return (
    <div>
      <div role="group" aria-label="Filter screens by category" className="scroll-thin mb-6 flex gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:justify-center">
        {(["All", ...screenCategories] as const).map((c) => {
          const count = c === "All" ? screens.length : screens.filter((s) => s.category === c).length;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={cn(
                "shrink-0 rounded-full border px-3.5 py-1.5 text-sm transition-colors",
                category === c ? "border-primary bg-primary-soft text-primary-text" : "border-line-strong text-fg-2 hover:border-primary/40 hover:text-fg",
              )}
            >
              {c} <span className="type-num text-xs text-fg-3">{count}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        {visible.length} screens shown
      </p>
      <m.ul layout className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence initial={false}>
          {visible.map((s, i) => (
            <m.li key={s.id} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.2 }}>
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                className="group panel flex h-full w-full flex-col p-3 text-left transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-primary/40"
              >
                <Schematic category={s.category} />
                <span className="mt-3 flex items-center justify-between gap-2">
                  <span className="text-[0.68rem] font-semibold uppercase tracking-wider text-fg-3">{s.category}</span>
                  <Maximize2 aria-hidden className="size-3.5 text-fg-3 transition-colors group-hover:text-primary-text" />
                </span>
                <span className="mt-1 font-display text-sm font-semibold text-fg">{s.title}</span>
                <span className="mt-1 text-xs leading-relaxed text-fg-2">{s.description}</span>
              </button>
            </m.li>
          ))}
        </AnimatePresence>
      </m.ul>

      <Modal
        open={current !== null}
        onClose={() => setOpenIndex(null)}
        title={current ? `${current.title} · ${(openIndex ?? 0) + 1} of ${visible.length}` : ""}
        description={current?.description}
        className="max-h-[92dvh] max-w-6xl overflow-y-auto"
      >
        {current && Preview && (
          <div>
            <div className="mb-3 flex items-center justify-between gap-2">
              <button type="button" onClick={() => step(-1)} className="inline-flex items-center gap-1 rounded-md border border-line-strong px-3 py-1.5 text-sm text-fg-2 hover:text-fg">
                <ChevronLeft aria-hidden className="size-4" /> Previous
              </button>
              <p className="hidden text-xs text-fg-3 sm:block">Use ← and → to move between screens. Illustrative demo data.</p>
              <button type="button" onClick={() => step(1)} className="inline-flex items-center gap-1 rounded-md border border-line-strong px-3 py-1.5 text-sm text-fg-2 hover:text-fg">
                Next <ChevronRight aria-hidden className="size-4" />
              </button>
            </div>
            <AnimatePresence mode="wait">
              <m.div key={current.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}>
                <Preview initial={current.initial} />
              </m.div>
            </AnimatePresence>
          </div>
        )}
      </Modal>
    </div>
  );
}
