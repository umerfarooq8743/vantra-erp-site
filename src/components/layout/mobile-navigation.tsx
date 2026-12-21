"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import type { NavItem } from "@/data/navigation";
import { buttonClasses } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";
import { showcaseNotice } from "@/data/showcase-notice";

const HOME: NavItem = { label: "Home", href: "/" };
const ABOUT: NavItem = { label: "About", href: "/about", description: "Product history and facts" };

/** Mobile menu: a modal sheet with focus trap, Escape to close and focus return. */
export function MobileNavigation({ items, active }: { items: NavItem[]; active: string | null }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  // Close when the route changes (adjusting state during render, per React docs).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const trigger = triggerRef.current;
    panel?.querySelector<HTMLElement>("a, button")?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
      if (event.key !== "Tab" || !panel) return;
      const nodes = Array.from(panel.querySelectorAll<HTMLElement>("a, button"));
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex size-10 items-center justify-center rounded-[var(--radius-md)] border border-line-strong text-fg hover:bg-surface-2"
      >
        <Menu aria-hidden className="size-5" />
      </button>
      <AnimatePresence>
        {open && (
          <m.div className="fixed inset-0 z-[var(--z-overlay)]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            <button type="button" tabIndex={-1} aria-label="Close menu" onClick={() => setOpen(false)} className="absolute inset-0 bg-bg-deep/80 backdrop-blur-sm" />
            <m.div
              ref={panelRef}
              id={panelId}
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 38 }}
              className="scroll-thin absolute inset-y-0 right-0 flex w-[min(22rem,88vw)] flex-col overflow-y-auto border-l border-line-strong bg-surface p-5"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="font-display font-semibold text-fg">Menu</span>
                <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="rounded-md p-2 text-fg-2 hover:bg-surface-2 hover:text-fg">
                  <X aria-hidden className="size-5" />
                </button>
              </div>
              <ul className="flex flex-col gap-1">
                {[HOME, ...items, ABOUT].map((item) => {
                  const current = item.section ? item.section === active : pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={current ? (item.section ? "location" : "page") : undefined}
                        onClick={() => setOpen(false)}
                        className={cn("flex flex-col rounded-[var(--radius-md)] px-3 py-2.5 transition-colors", current ? "bg-primary-soft text-fg" : "text-fg-2 hover:bg-surface-2 hover:text-fg")}
                      >
                        <span className="font-medium">{item.label}</span>
                        {item.description && <span className="text-xs text-fg-3">{item.description}</span>}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <ThemeToggle withLabel className="mt-auto mb-3 w-full" />
              <Link href={showcaseNotice.cta.href} onClick={() => setOpen(false)} className={buttonClasses("primary", "md", "w-full")}>
                {showcaseNotice.cta.label}
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
