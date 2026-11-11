import { CodeXml, Database, Globe, Lock, Mail, Monitor, TestTube, type LucideIcon } from "lucide-react";
import { productCounts } from "@/data/product";
import { techLayers, techStack, websiteStack } from "@/data/technology";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animations/reveal";
import { CountUp } from "@/components/animations/count-up";

const LAYER_ICON: Record<(typeof techLayers)[number], LucideIcon> = {
  Frontend: Monitor,
  Backend: CodeXml,
  Database: Database,
  Security: Lock,
  Communication: Mail,
  Testing: TestTube,
};

/** The ERP's documented stack, kept clearly apart from this website's own stack. */
export function TechnologySection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  return (
    <Section id="technology" aria-labelledby="technology-title">
      <Container>
        <SectionHeading
          as={headingLevel}
          id="technology-title"
          eyebrow="Technology"
          title="A typed stack from browser to database"
          description="The documented technology of the Vantra ERP application, with versions from its documentation. TypeScript runs on both sides, and every screen is built from an in-house UI kit."
        />
        <dl className="mx-auto mt-10 grid max-w-4xl grid-cols-3 gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line sm:grid-cols-6">
          {productCounts.map((c) => (
            <div key={c.label} className="flex flex-col-reverse bg-bg px-3 py-4 text-center">
              <dt className="mt-1 text-xs text-fg-3">{c.label}</dt>
              <dd className="type-num text-2xl font-semibold text-fg">
                <CountUp value={Number(c.value)} />
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-center text-xs text-fg-3">Counts as documented from the code (audit of 9 November 2026).</p>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {techLayers.map((layer, i) => {
            const Icon = LAYER_ICON[layer];
            return (
              <Reveal key={layer} delay={(i % 3) * 0.05}>
                <section className="panel h-full p-5" aria-label={`${layer} technologies`}>
                  <div className="flex items-center gap-2">
                    <Icon aria-hidden className="size-4 text-primary-text" />
                    <h3 className="type-eyebrow">{layer}</h3>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {techStack
                      .filter((t) => t.layer === layer)
                      .map((t) => (
                        <li key={`${layer}-${t.name}`} className="flex gap-3">
                          <span aria-hidden className="type-num flex size-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-surface-2 text-[0.65rem] font-semibold text-fg-2 ring-1 ring-line-strong">
                            {t.name
                              .split(/[\s.]+/)
                              .map((w) => w[0])
                              .join("")
                              .slice(0, 2)
                              .toUpperCase()}
                          </span>
                          <span>
                            <span className="flex flex-wrap items-baseline gap-x-2 font-display text-sm font-semibold text-fg">
                              {t.name}
                              {t.version && <span className="type-num text-xs font-normal text-fg-3">{t.version}</span>}
                            </span>
                            <span className="block text-sm text-fg-2">{t.role}</span>
                          </span>
                        </li>
                      ))}
                  </ul>
                </section>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-8">
          <aside aria-labelledby="website-stack" className="rounded-[var(--radius-lg)] border border-dashed border-line-strong p-5">
            <h3 id="website-stack" className="flex items-center gap-2 font-display text-sm font-semibold text-fg">
              <Globe aria-hidden className="size-4 text-info-text" /> This marketing website is separate
            </h3>
            <p className="mt-1 text-sm text-fg-2">It does not run the ERP and has no database or backend. It is built with:</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {websiteStack.map((w) => (
                <li key={w.name} title={w.role} className="rounded-full border border-line-strong bg-surface/60 px-3 py-1 text-xs text-fg-2">
                  {w.name}
                </li>
              ))}
            </ul>
          </aside>
        </Reveal>
      </Container>
    </Section>
  );
}
