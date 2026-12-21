import Link from "next/link";
import { ArrowRight, Eye } from "lucide-react";
import { showcaseNotice } from "@/data/showcase-notice";

/** Bar at the top of every page: says this site is a showcase and points to the modules. The header carries "Get software like this". */
export function AnnouncementBar() {
  return (
    <aside aria-label="About this website" className="border-b border-line bg-bg-deep text-center text-xs text-fg-2 sm:text-sm">
      <p className="mx-auto max-w-[var(--container-wide)] px-[var(--gutter)] py-2">
        <span className="mr-2 inline-flex items-center gap-1 rounded bg-primary-soft px-1.5 py-0.5 text-[0.7rem] font-semibold text-primary-text">
          <Eye aria-hidden className="size-3" />
          {showcaseNotice.label}
        </span>
        <span className="hidden xl:inline">{showcaseNotice.short} </span>
        <span className="xl:hidden">{showcaseNotice.compact} </span>
        <Link href="/modules" className="inline-flex items-center gap-1 whitespace-nowrap font-medium text-primary-text underline-offset-4 hover:underline">
          See the modules
          <ArrowRight aria-hidden className="size-3.5" />
        </Link>
      </p>
    </aside>
  );
}
