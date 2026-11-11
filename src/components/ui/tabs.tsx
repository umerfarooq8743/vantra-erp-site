"use client";

import { useRef, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";

export type TabItem<T extends string> = { id: T; label: string; badge?: string };

type TabsProps<T extends string> = {
  items: TabItem<T>[];
  value: T;
  onChange: (value: T) => void;
  idPrefix: string;
  label: string;
  size?: "sm" | "md";
  className?: string;
};

/** WAI-ARIA tabs: arrow keys, Home and End move between tabs (automatic activation). */
export function Tabs<T extends string>({ items, value, onChange, idPrefix, label, size = "md", className }: TabsProps<T>) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = items.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    onChange(items[next].id);
    refs.current[next]?.focus();
  }

  return (
    <div role="tablist" aria-label={label} className={cn("scroll-thin flex gap-1 overflow-x-auto", className)}>
      {items.map((item, index) => {
        const selected = item.id === value;
        return (
          <button
            key={item.id}
            ref={(el) => {
              refs.current[index] = el;
            }}
            id={`${idPrefix}-tab-${item.id}`}
            role="tab"
            type="button"
            aria-selected={selected}
            aria-controls={`${idPrefix}-panel`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(item.id)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={cn(
              "shrink-0 whitespace-nowrap rounded-[var(--radius-md)] font-medium transition-colors",
              size === "md" ? "px-3.5 py-2 text-sm" : "px-2.5 py-1.5 text-xs",
              selected ? "bg-primary-soft text-primary-text ring-1 ring-primary/30" : "text-fg-2 hover:bg-surface-2 hover:text-fg",
            )}
          >
            {item.label}
            {item.badge && <span className="ml-1.5 text-fg-3">{item.badge}</span>}
          </button>
        );
      })}
    </div>
  );
}

export function TabPanel({ idPrefix, activeId, children, className }: { idPrefix: string; activeId: string; children: React.ReactNode; className?: string }) {
  return (
    <div role="tabpanel" id={`${idPrefix}-panel`} aria-labelledby={`${idPrefix}-tab-${activeId}`} tabIndex={0} className={cn("focus-visible:shadow-none", className)}>
      {children}
    </div>
  );
}
