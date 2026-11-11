import type { ComponentPropsWithoutRef, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import type { Tone } from "@/types/product";
import { cn } from "@/lib/utils";
import { toneIcon } from "./badge";

export function Card({ className, interactive, ...props }: ComponentPropsWithoutRef<"div"> & { interactive?: boolean }) {
  return (
    <div
      className={cn(
        "panel relative p-5 sm:p-6",
        interactive && "transition-[border-color,transform,background-color] duration-300 hover:-translate-y-0.5 hover:border-line-strong",
        className,
      )}
      {...props}
    />
  );
}

export function IconTile({ icon: Icon, tone = "primary", size = "md" }: { icon: LucideIcon; tone?: Tone; size?: "sm" | "md" }) {
  return (
    <span
      aria-hidden
      className={cn("inline-flex shrink-0 items-center justify-center rounded-[var(--radius-md)] ring-1", toneIcon[tone], size === "md" ? "size-10" : "size-8")}
    >
      <Icon className={size === "md" ? "size-5" : "size-4"} strokeWidth={1.8} />
    </span>
  );
}

export function CardTitle({ children, as: Tag = "h3", className }: { children: ReactNode; as?: "h2" | "h3" | "h4"; className?: string }) {
  return <Tag className={cn("type-h3 text-fg", className)}>{children}</Tag>;
}
