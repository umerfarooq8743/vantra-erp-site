"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { m } from "framer-motion";
import { mainNav, trackedSections } from "@/data/navigation";
import { LinkButton } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { MobileNavigation } from "./mobile-navigation";
import { showcaseNotice } from "@/data/showcase-notice";

/** Sticky header: transparent over the hero, a glass bar once the page scrolls. */
export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(trackedSections, isHome);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || !isHome;

  return (
    <header
      data-scrolled={solid ? "true" : "false"}
      className={cn(
        "sticky top-0 z-[var(--z-header)] border-b transition-[background-color,border-color,box-shadow] duration-300",
        solid ? "glass border-line/80 shadow-[var(--shadow-sm)]" : "border-transparent bg-transparent",
      )}
    >
      <nav aria-label="Main" className="mx-auto flex h-[var(--header-h)] max-w-[var(--container-wide)] items-center justify-between gap-4 px-[var(--gutter)]">
        <Logo />
        <ul className="hidden items-center gap-0.5 xl:flex">
          {mainNav.map((item) => {
            const current = item.section === active;
            return (
              <li key={item.href} className="relative">
                <Link
                  href={item.href}
                  aria-current={current ? "location" : undefined}
                  className={cn("relative z-10 block rounded-md px-3 py-2 text-sm font-medium transition-colors", current ? "text-fg" : "text-fg-2 hover:text-fg")}
                >
                  {item.label}
                </Link>
                {current && (
                  <m.span layoutId="nav-active" aria-hidden className="absolute inset-0 rounded-md bg-surface-2 ring-1 ring-line-strong" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                )}
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-2">
          <ThemeToggle className="hidden sm:inline-flex" />
          <LinkButton href={showcaseNotice.cta.href} size="sm" className="hidden sm:inline-flex">
            {showcaseNotice.cta.label}
          </LinkButton>
          <MobileNavigation items={mainNav} active={active} />
        </div>
      </nav>
    </header>
  );
}
