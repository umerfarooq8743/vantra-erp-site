import type { ReactNode } from "react";
import type { Tone } from "@/types/product";
import { cn } from "@/lib/utils";

export type BadgeTone = Tone | "neutral";

export const toneClasses: Record<BadgeTone, string> = {
  primary: "bg-primary-soft text-primary-text border-primary/25",
  accent: "bg-accent-soft text-accent-text border-accent/25",
  success: "bg-success-soft text-success-text border-success/25",
  warning: "bg-warning-soft text-warning-text border-warning/25",
  danger: "bg-danger-soft text-danger-text border-danger/25",
  neutral: "bg-surface-2 text-fg-2 border-line-strong",
};

/** Icon tile colours, shared by cards. */
export const toneIcon: Record<Tone, string> = {
  primary: "bg-primary-soft text-primary-text ring-primary/20",
  accent: "bg-accent-soft text-accent-text ring-accent/20",
  success: "bg-success-soft text-success-text ring-success/20",
  warning: "bg-warning-soft text-warning-text ring-warning/20",
  danger: "bg-danger-soft text-danger-text ring-danger/20",
};

export function Badge({ tone = "neutral", children, className, dot }: { tone?: BadgeTone; children: ReactNode; className?: string; dot?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap", toneClasses[tone], className)}>
      {dot && <span aria-hidden className="size-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

/** Status → tone, mirroring the ERP's STATUS_TONE idea. Text always carries the meaning too. */
export function statusTone(status: string): BadgeTone {
  switch (status) {
    case "Posted":
    case "In stock":
    case "Active":
    case "Paid":
      return "success";
    case "Draft":
    case "Open":
    case "Low stock":
    case "Pending":
    case "Partly paid":
      return "warning";
    case "Void":
    case "Out of stock":
    case "Inactive":
    case "Unpaid":
      return "danger";
    default:
      return "neutral";
  }
}
