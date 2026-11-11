import type { ReactNode } from "react";
import {
  ChartColumn,
  FileText,
  History,
  Landmark,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  Store,
  Truck,
  Users,
  Warehouse,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DEMO_LABEL } from "@/data/demo-data";
import { LogoMark } from "@/components/layout/logo";

export type ChromeNav = "dashboard" | "pos" | "sales" | "purchases" | "inventory" | "accounts" | "reports" | "settings" | "users" | "activity";

const NAV: { id: ChromeNav; label: string; icon: typeof LayoutDashboard; group: string }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, group: "" },
  { id: "pos", label: "Point of Sale", icon: Store, group: "" },
  { id: "sales", label: "Sales", icon: FileText, group: "Trading" },
  { id: "purchases", label: "Purchases", icon: Truck, group: "Trading" },
  { id: "inventory", label: "Inventory", icon: Warehouse, group: "Trading" },
  { id: "accounts", label: "Accounts", icon: Landmark, group: "Finance" },
  { id: "reports", label: "Reports", icon: ChartColumn, group: "Finance" },
  { id: "settings", label: "Company Settings", icon: Settings, group: "Administration" },
  { id: "users", label: "Users & Roles", icon: Users, group: "Administration" },
  { id: "activity", label: "Activity Log", icon: History, group: "Administration" },
];

type ProductWindowProps = {
  title: string;
  path: string;
  active?: ChromeNav;
  children: ReactNode;
  className?: string;
  /** Optional content for the window's top bar, e.g. a company switcher. */
  toolbar?: ReactNode;
  sidebar?: boolean;
};

/**
 * Browser-style frame around a recreated Vantra ERP screen. The sidebar
 * mirrors the app's navigation and is hidden on narrow screens, like the app.
 */
export function ProductWindow({ title, path, active, children, className, toolbar, sidebar = true }: ProductWindowProps) {
  return (
    <figure
      className={cn("ring-brand w-full min-w-0 overflow-hidden rounded-[var(--radius-xl)] border border-line-strong bg-bg shadow-[var(--shadow-lg)]", className)}
      aria-label={`Product preview: ${title} screen with demonstration data`}
    >
      <div className="flex items-center gap-3 border-b border-line bg-bg-deep px-3 py-2.5 sm:px-4">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-[#ef4444]/70" />
          <span className="size-2.5 rounded-full bg-[#f59e0b]/70" />
          <span className="size-2.5 rounded-full bg-[#10b981]/70" />
        </div>
        <div className="type-num min-w-0 flex-1 truncate rounded-md bg-surface px-3 py-1 text-[0.7rem] text-fg-3">
          vantra-erp <span className="text-fg-2">{path}</span>
        </div>
        <span className="hidden shrink-0 rounded-full border border-warning/30 bg-warning-soft px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-warning-text sm:inline">
          {DEMO_LABEL}
        </span>
      </div>
      <div className="flex min-w-0">
        {sidebar && (
          <aside aria-hidden className="hidden w-48 shrink-0 flex-col gap-0.5 border-r border-line bg-surface/50 p-3 lg:flex">
            <div className="mb-3 flex items-center gap-2 px-2">
              <LogoMark className="size-6" />
              <span className="font-display text-sm font-bold text-fg">Vantra ERP</span>
            </div>
            {NAV.map((item, index) => (
              <div key={item.id}>
                {item.group && NAV[index - 1]?.group !== item.group && (
                  <p className="mt-3 mb-1 px-2 text-[0.6rem] font-semibold uppercase tracking-wider text-fg-3">{item.group}</p>
                )}
                <div
                  className={cn(
                    "flex items-center gap-2 rounded-md px-2 py-1.5 text-xs",
                    item.id === active ? "bg-primary-soft text-primary-text" : "text-fg-2",
                  )}
                >
                  <item.icon className="size-3.5" strokeWidth={1.8} />
                  {item.label}
                </div>
              </div>
            ))}
            <div className="mt-auto flex items-center gap-2 rounded-md border border-line px-2 py-1.5 text-[0.65rem] text-fg-3">
              <ShieldCheck className="size-3.5 text-success-text" />
              Role-aware menu
            </div>
          </aside>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-3 py-2.5 sm:px-5">
            <p className="font-display text-sm font-semibold text-fg sm:text-base">{title}</p>
            {toolbar}
          </div>
          <div className="p-3 sm:p-5">{children}</div>
        </div>
      </div>
      <figcaption className="sr-only">Recreated interface of the {title} screen. All names and figures are synthetic demonstration data.</figcaption>
    </figure>
  );
}

/** Small labelled value box used across previews. */
export function Stat({ label, value, hint, tone = "default" }: { label: string; value: string; hint?: string; tone?: "default" | "success" | "warning" | "danger" | "primary" }) {
  const toneClass = { default: "text-fg", success: "text-success-text", warning: "text-warning-text", danger: "text-danger-text", primary: "text-primary-text" }[tone];
  return (
    <div className="min-w-0 rounded-[var(--radius-md)] border border-line bg-surface/70 p-3">
      <p className="truncate text-[0.7rem] font-medium uppercase tracking-wide text-fg-3">{label}</p>
      <p className={cn("type-num mt-1 truncate text-base font-semibold sm:text-lg", toneClass)}>{value}</p>
      {hint && <p className="mt-0.5 truncate text-[0.7rem] text-fg-3">{hint}</p>}
    </div>
  );
}

/** Shared table styling for previews. Wrap tables in TableWrap so they scroll inside the card on phones. */
export const th = "px-3 py-2 text-left text-[0.68rem] font-semibold uppercase tracking-wide text-fg-3 whitespace-nowrap";
export const td = "px-3 py-2 text-xs text-fg-2 whitespace-nowrap sm:text-[0.8rem]";
export const tdNum = "px-3 py-2 text-right type-num text-xs text-fg whitespace-nowrap sm:text-[0.8rem]";

export function TableWrap({ children, className, label }: { children: ReactNode; className?: string; label?: string }) {
  return (
    <div className={cn("scroll-thin overflow-x-auto rounded-[var(--radius-md)] border border-line", className)} role={label ? "region" : undefined} aria-label={label} tabIndex={label ? 0 : undefined}>
      {children}
    </div>
  );
}

export function PreviewNote({ children }: { children: ReactNode }) {
  return <p className="mt-3 text-[0.72rem] leading-relaxed text-fg-3">{children}</p>;
}
