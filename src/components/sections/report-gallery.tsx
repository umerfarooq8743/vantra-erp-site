"use client";

import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { ChartColumn, Landmark, Package, ShoppingCart, Truck, type LucideIcon } from "lucide-react";
import { REPORTS, type ReportGroupName, type ReportKey } from "@/lib/report-tables";
import { cn } from "@/lib/utils";
import { PreviewSkeleton, previews } from "@/components/product/preview-registry";

const ReportViewer = previews.reports;

const GROUP_ICON: Record<ReportGroupName, LucideIcon> = { Sales: ShoppingCart, Purchases: Truck, Inventory: Package, Financial: Landmark };
const GROUPS: ReportGroupName[] = ["Sales", "Purchases", "Inventory", "Financial"];

/** All 20 reports as a gallery; choosing one opens it in the live viewer below. */
export function ReportGallery() {
  const [key, setKey] = useState<ReportKey>("profit-loss");
  const viewerRef = useRef<HTMLDivElement>(null);
  const near = useInView(viewerRef, { once: true, margin: "300px 0px" });

  function open(next: ReportKey) {
    setKey(next);
    viewerRef.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {GROUPS.map((g) => {
          const Icon = GROUP_ICON[g];
          const list = REPORTS.filter((r) => r.group === g);
          return (
            <section key={g} aria-labelledby={`rg-${g}`} className="panel p-4">
              <div className="flex items-center justify-between">
                <h3 id={`rg-${g}`} className="flex items-center gap-2 font-display text-base font-semibold text-fg">
                  <Icon aria-hidden className="size-4 text-primary-text" /> {g}
                </h3>
                <span className="type-num text-xs text-fg-3">{list.length} reports</span>
              </div>
              <ul className="mt-3 space-y-1">
                {list.map((r) => (
                  <li key={r.key}>
                    <button
                      type="button"
                      onClick={() => open(r.key)}
                      aria-pressed={key === r.key}
                      className={cn(
                        "flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-left text-sm transition-colors",
                        key === r.key ? "bg-primary-soft text-primary-text" : "text-fg-2 hover:bg-surface-2 hover:text-fg",
                      )}
                    >
                      {r.name}
                      <ChartColumn aria-hidden className="size-3.5 shrink-0 opacity-60" />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
      <div ref={viewerRef} className="mt-8 scroll-mt-28">
        {near ? <ReportViewer key={key} initial={key} /> : <PreviewSkeleton tall />}
      </div>
    </div>
  );
}
