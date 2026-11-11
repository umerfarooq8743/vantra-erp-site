import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import { modules } from "@/data/modules";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/container";
import { IconTile } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/button";
import { Reveal } from "@/components/animations/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { LazyPreview } from "@/components/product/lazy-preview";

export const metadata = pageMetadata({
  title: "Modules",
  description: "Sales, Purchases, Inventory, Point of Sale, Accounts, Reports and Administration: what each Vantra ERP module does, how it connects, and an interactive preview of each.",
  path: "/modules",
});

export default function ModulesPage() {
  return (
    <>
      <PageHero
        crumb="Modules"
        path="/modules"
        eyebrow="Seven modules"
        title="One application, seven connected modules"
        description="Each module below has its capabilities, the workflow it belongs to, the business benefit and an interactive preview with demo data."
      >
        <nav aria-label="Jump to module">
          <ul className="flex flex-wrap gap-2">
            {modules.map((m) => (
              <li key={m.id}>
                <Link href={`#${m.id}`} className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface/60 px-3 py-1.5 text-sm text-fg-2 hover:border-primary/50 hover:text-fg">
                  <m.icon aria-hidden className="size-3.5" />
                  {m.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      {modules.map((module, index) => (
        <section key={module.id} id={module.id} aria-labelledby={`${module.id}-title`} className={index % 2 ? "border-y border-line bg-bg-deep/60 py-16 sm:py-24" : "py-16 sm:py-24"}>
          <Container wide>
            <div className="grid gap-10 xl:grid-cols-[0.75fr_1.25fr] xl:gap-14">
              <Reveal className="xl:sticky xl:top-28 xl:self-start">
                <div className="flex items-center gap-3">
                  <IconTile icon={module.icon} tone={module.tone} />
                  <span className="type-num text-xs text-fg-3">Module {index + 1} of {modules.length}</span>
                </div>
                <h2 id={`${module.id}-title`} className="type-h2 mt-5">
                  {module.name}
                </h2>
                <p className="mt-2 font-display text-lg font-medium text-fg-2">{module.tagline}</p>
                <p className="mt-4 leading-relaxed text-fg-2">{module.description}</p>
                <h3 className="mt-7 text-sm font-semibold uppercase tracking-wide text-fg-3">Main capabilities</h3>
                <ul className="mt-3 space-y-2">
                  {module.capabilities.map((c) => (
                    <li key={c} className="flex items-start gap-2 text-sm text-fg">
                      <CircleCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-success-text" />
                      {c}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 rounded-[var(--radius-md)] border border-primary/25 bg-primary-soft/40 p-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-primary-text">Business benefit</h3>
                  <p className="mt-1 text-sm text-fg">{module.benefit}</p>
                </div>
                <div className="mt-5">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-fg-3">Workflow</h3>
                  <ol className="mt-2 flex flex-wrap items-center gap-1.5 text-sm">
                    {module.workflow.map((step, i) => (
                      <li key={step} className="flex items-center gap-1.5">
                        <span className="rounded-md bg-surface-2 px-2 py-1 text-fg">{step}</span>
                        {i < module.workflow.length - 1 && <ArrowRight aria-hidden className="size-3.5 text-fg-3" />}
                      </li>
                    ))}
                  </ol>
                </div>
                <p className="type-num mt-5 text-xs text-fg-3">App screens: {module.screens.join(" · ")}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <LinkButton href="/#contact" size="sm">
                    See {module.name} in a demo
                  </LinkButton>
                  <LinkButton href="/workflows" variant="secondary" size="sm">
                    How it connects
                  </LinkButton>
                </div>
              </Reveal>
              <div className="min-w-0">
                <LazyPreview preview={module.preview} />
                {module.id === "administration" && (
                  <div className="mt-6 grid grid-cols-1 gap-6">
                    <LazyPreview preview="team" />
                    <LazyPreview preview="activity" />
                  </div>
                )}
              </div>
            </div>
          </Container>
        </section>
      ))}
      <FinalCtaSection />
    </>
  );
}
