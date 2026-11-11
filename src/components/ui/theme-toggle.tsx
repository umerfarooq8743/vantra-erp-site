"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";

/** Icons follow <html data-theme> through CSS, so the right one shows before hydration. */
export function ThemeToggle({ className, withLabel = false }: { className?: string; withLabel?: boolean }) {
  const { theme, toggle } = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className={cn(
        "inline-flex h-10 items-center justify-center gap-2 rounded-[var(--radius-md)] border border-line-strong text-fg-2 transition-colors hover:bg-surface-2 hover:text-fg",
        withLabel ? "px-3 text-sm" : "w-10",
        className,
      )}
    >
      <Sun aria-hidden className="size-[18px] in-data-[theme=light]:hidden" />
      <Moon aria-hidden className="hidden size-[18px] in-data-[theme=light]:block" />
      {withLabel && <span>{theme === "dark" ? "Light theme" : "Dark theme"}</span>}
    </button>
  );
}
