import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site-config";

export function AnnouncementBar() {
  return (
    <div className="border-b border-line bg-bg-deep text-center text-xs text-fg-2 sm:text-sm">
      <p className="mx-auto max-w-[var(--container-wide)] px-[var(--gutter)] py-2">
        <span className="type-num mr-2 rounded bg-primary-soft px-1.5 py-0.5 text-[0.7rem] text-primary-text">v{siteConfig.version}</span>
        <span className="hidden sm:inline">Sales, purchases, inventory, POS, accounts, reports and administration in one system. </span>
        <span className="sm:hidden">Seven modules, one connected system. </span>
        <Link href="/modules" className="inline-flex items-center gap-1 font-medium text-primary-text underline-offset-4 hover:underline">
          See the modules
          <ArrowRight aria-hidden className="size-3.5" />
        </Link>
      </p>
    </div>
  );
}
