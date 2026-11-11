import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { breadcrumbJsonLd } from "@/lib/metadata";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";

type PageHeroProps = { eyebrow: string; title: ReactNode; description: ReactNode; crumb: string; path: string; children?: ReactNode };

/** Header for supporting pages, with breadcrumb navigation and BreadcrumbList data. */
export function PageHero({ eyebrow, title, description, crumb, path, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-line pt-10 pb-14 sm:pt-14 sm:pb-20" aria-labelledby="page-title">
      <div aria-hidden className="bg-hero pointer-events-none absolute inset-0" />
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
      <Container className="relative">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-1.5 text-xs text-fg-3">
            <li>
              <Link href="/" className="hover:text-fg">
                Home
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="size-3.5" />
            </li>
            <li aria-current="page" className="text-fg-2">
              {crumb}
            </li>
          </ol>
        </nav>
        <div className="max-w-3xl">
          <p className="type-eyebrow animate-rise mb-4">{eyebrow}</p>
          <h1 id="page-title" className="type-hero text-[clamp(2rem,1.4rem+3vw,3.5rem)]">
            {title}
          </h1>
          <div className="type-lead mt-5">{description}</div>
          {children && <div className="animate-rise mt-8 [animation-delay:180ms]">{children}</div>}
        </div>
      </Container>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: crumb, path },
        ])}
      />
    </section>
  );
}
