"use client";

import { useState, type KeyboardEvent } from "react";
import { cn, formatCompact, formatMoney } from "@/lib/utils";

export type Series = { name: string; tone: "primary" | "info" | "accent" | "success" | "warning" | "danger"; values: number[] };

const FILL: Record<Series["tone"], string> = {
  primary: "bg-primary",
  info: "bg-info",
  accent: "bg-accent",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
};

/**
 * Two or more series side by side per label, with a legend. One focusable
 * control: arrow keys move between groups and announce every series value.
 */
export function GroupedBars({ labels, series, label, height = 180, format = (v: number) => formatMoney(v) }: { labels: string[]; series: Series[]; label: string; height?: number; format?: (v: number) => string }) {
  const [active, setActive] = useState<number | null>(null);
  const max = Math.max(...series.flatMap((s) => s.values), 1);
  const shown = active ?? labels.length - 1;
  const describe = (i: number) => `${labels[i]}: ${series.map((s) => `${s.name} ${format(s.values[i] ?? 0)}`).join(", ")}`;

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const last = labels.length - 1;
    const keys: Record<string, number> = { ArrowLeft: Math.max(0, shown - 1), ArrowRight: Math.min(last, shown + 1), Home: 0, End: last };
    if (!(event.key in keys)) return;
    event.preventDefault();
    setActive(keys[event.key]);
  }

  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs" aria-hidden>
        <ul className="flex flex-wrap gap-3">
          {series.map((s) => (
            <li key={s.name} className="flex items-center gap-1.5 text-fg-2">
              <span className={cn("size-2.5 rounded-sm", FILL[s.tone])} />
              {s.name}
            </li>
          ))}
        </ul>
        <span className="type-num text-fg">
          <span className="text-fg-3">{labels[shown]} · </span>
          {series.map((s) => format(s.values[shown] ?? 0)).join(" / ")}
        </span>
      </div>
      <div
        role="slider"
        tabIndex={0}
        aria-label={`${label}. Use the arrow keys to read each group.`}
        aria-valuemin={0}
        aria-valuemax={labels.length - 1}
        aria-valuenow={shown}
        aria-valuetext={describe(shown)}
        onKeyDown={onKeyDown}
        onMouseLeave={() => setActive(null)}
        className="flex items-end gap-1.5 rounded-sm focus-visible:shadow-[var(--focus-ring)] sm:gap-2"
        style={{ height }}
      >
        {labels.map((l, i) => (
          <div key={l} onMouseEnter={() => setActive(i)} className="flex h-full min-w-0 flex-1 items-end gap-[2px]">
            {series.map((s) => (
              <span
                key={s.name}
                className={cn("block flex-1 rounded-t-[3px] transition-opacity", FILL[s.tone], shown === i ? "opacity-100" : "opacity-55")}
                style={{ height: `${Math.max(((s.values[i] ?? 0) / max) * 100, (s.values[i] ?? 0) > 0 ? 2 : 0)}%` }}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="type-num mt-1.5 flex justify-between text-[0.62rem] text-fg-3" aria-hidden>
        <span>{labels[0]}</span>
        <span>max {formatCompact(max)}</span>
        <span>{labels[labels.length - 1]}</span>
      </div>
    </div>
  );
}
