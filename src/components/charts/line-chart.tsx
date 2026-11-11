"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { formatCompact, formatMoney } from "@/lib/utils";

type Point = { label: string; value: number };

/**
 * Area/line chart in SVG. One focusable control: arrow keys move between
 * points and the label and value are announced; pointer users hover.
 */
export function LineChart({ data, label, height = 200, format = (v: number) => formatMoney(v) }: { data: Point[]; label: string; height?: number; format?: (v: number) => string }) {
  const [active, setActive] = useState<number | null>(null);
  const gradientId = `lc${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const W = 600;
  const H = 200;
  const pad = 8;
  const max = Math.max(...data.map((d) => d.value), 1) * 1.08;
  const x = (i: number) => (data.length === 1 ? W / 2 : pad + (i / (data.length - 1)) * (W - pad * 2));
  const y = (v: number) => H - pad - (v / max) * (H - pad * 2);
  const line = data.map((d, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(" ");
  const area = `${line} L${x(data.length - 1).toFixed(1)},${H - pad} L${x(0).toFixed(1)},${H - pad} Z`;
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
        aria-label={`${label}. Use the arrow keys to read each point.`}
        aria-valuemin={0}
        aria-valuemax={data.length - 1}
        aria-valuenow={shown}
        aria-valuetext={`${data[shown]?.label}: ${format(data[shown]?.value ?? 0)}`}
        onKeyDown={onKeyDown}
        onMouseLeave={() => setActive(null)}
        className="relative rounded-sm focus-visible:shadow-[var(--focus-ring)]"
        style={{ height }}
      >
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" aria-hidden>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--color-primary)" stopOpacity="0.32" />
              <stop offset="1" stopColor="var(--color-primary)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0.25, 0.5, 0.75].map((f) => (
            <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} stroke="var(--color-border)" strokeDasharray="4 6" vectorEffect="non-scaling-stroke" />
          ))}
          <path d={area} fill={`url(#${gradientId})`} />
          <path d={line} fill="none" stroke="var(--color-primary)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
          <line x1={x(shown)} x2={x(shown)} y1={pad} y2={H - pad} stroke="var(--color-primary-text)" strokeOpacity="0.35" vectorEffect="non-scaling-stroke" />
        </svg>
        <span
          aria-hidden
          className="pointer-events-none absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-bg bg-primary shadow-[var(--shadow-glow)]"
          style={{ left: `${(x(shown) / W) * 100}%`, top: `${(y(data[shown]?.value ?? 0) / H) * 100}%` }}
        />
        <div aria-hidden className="absolute inset-0 flex">
          {data.map((d, i) => (
            <div key={d.label} className="h-full flex-1" onMouseEnter={() => setActive(i)} />
          ))}
        </div>
      </div>
      <div className="type-num mt-1.5 flex justify-between text-[0.62rem] text-fg-3" aria-hidden>
        <span>{data[0]?.label}</span>
        <span>peak {formatCompact(Math.max(...data.map((d) => d.value)))}</span>
        <span>{data[data.length - 1]?.label}</span>
      </div>
    </div>
  );
}
