"use client";

import { useState, type KeyboardEvent } from "react";
import { m } from "framer-motion";
import { cn, formatCompact, formatMoney } from "@/lib/utils";

type Datum = { label: string; value: number };

type BarChartProps = {
  data: Datum[];
  label: string;
  tone?: "primary" | "accent" | "success";
  height?: number;
  format?: (value: number) => string;
};

const toneFill = { primary: "bg-primary", accent: "bg-accent", success: "bg-success" };

/**
 * Vertical bars. The chart is one focusable control: Left/Right/Home/End move
 * between bars and the selected label and value are announced. Pointer users
 * hover. This keeps tap targets out of the thin bars.
 */
export function BarChart({ data, label, tone = "primary", height = 150, format = (v) => formatMoney(v) }: BarChartProps) {
  const [active, setActive] = useState<number | null>(null);
  const max = Math.max(...data.map((d) => d.value), 1);
  const shown = active ?? data.length - 1;

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const last = data.length - 1;
    const keys: Record<string, number> = { ArrowLeft: Math.max(0, shown - 1), ArrowRight: Math.min(last, shown + 1), Home: 0, End: last };
    if (!(event.key in keys)) return;
    event.preventDefault();
    setActive(keys[event.key]);
  }

  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-2 text-xs" aria-hidden>
        <span className="text-fg-3">{data[shown]?.label}</span>
        <span className="type-num font-semibold text-fg">{format(data[shown]?.value ?? 0)}</span>
      </div>
      <div
        role="slider"
        tabIndex={0}
        aria-label={`${label}. Use the arrow keys to read each day.`}
        aria-valuemin={0}
        aria-valuemax={data.length - 1}
        aria-valuenow={shown}
        aria-valuetext={`${data[shown]?.label}: ${format(data[shown]?.value ?? 0)}`}
        onKeyDown={onKeyDown}
        onMouseLeave={() => setActive(null)}
        className="flex items-end gap-[3px] rounded-sm focus-visible:shadow-[var(--focus-ring)] sm:gap-1"
        style={{ height }}
      >
        {data.map((d, i) => {
          const pct = (d.value / max) * 100;
          return (
            <div key={d.label} onMouseEnter={() => setActive(i)} className="group relative flex h-full min-w-0 flex-1 items-end">
              <m.span
                className={cn("block w-full origin-bottom rounded-t-[3px] transition-opacity", toneFill[tone], shown === i ? "opacity-100" : "opacity-55 group-hover:opacity-90")}
                style={{ height: `${Math.max(pct, d.value > 0 ? 2 : 0)}%` }}
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.02, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-1.5 flex justify-between text-[0.62rem] text-fg-3 type-num" aria-hidden>
        <span>{data[0]?.label}</span>
        <span>max {formatCompact(max)}</span>
        <span>{data[data.length - 1]?.label}</span>
      </div>
    </div>
  );
}

/** Horizontal bars for ranked lists (top products, report rows). */
export function HBars({ data, format = (v: number) => formatMoney(v), tone = "primary" }: { data: Datum[]; format?: (v: number) => string; tone?: "primary" | "accent" | "success" }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <ul className="space-y-2.5">
      {data.map((d, i) => (
        <li key={d.label}>
          <div className="mb-1 flex justify-between gap-3 text-xs">
            <span className="truncate text-fg-2">{d.label}</span>
            <span className="type-num shrink-0 text-fg">{format(d.value)}</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-surface-2" aria-hidden>
            <m.div
              className={cn("h-full origin-left rounded-full", toneFill[tone])}
              style={{ width: `${(d.value / max) * 100}%` }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
