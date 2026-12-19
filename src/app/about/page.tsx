import { productFacts } from "@/data/product";
import { pageMetadata } from "@/lib/metadata";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animations/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { AboutSection } from "@/components/sections/about-section";
import { IndustriesSection } from "@/components/sections/industries-section";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { AuthorSpotlight } from "@/components/layout/author-credit";

export const metadata = pageMetadata({
  title: "About",
  description: "About Vantra ERP, formerly Cuba POS V2: a multi-company business management system for retail, wholesale and distribution, version 2.0.0.",
  path: "/about",
});

/** From DOCUMENTATION §25, change history. */
const timeline = [
  { date: "May 2026", text: "First audit of the original Cuba POS: invoices only, built on older Angular modules and Bootstrap." },
  { date: "17 Oct 2026", text: "Rebuild: generic backend, one document engine, stock ledger, double-entry accounting, POS, 20 reports, a new UI kit and a demo company." },
  { date: "18 Oct 2026", text: "Renamed to Vantra ERP. Role-based access, activity log, company settings and printing, users and invitations, email, password recovery." },
  { date: "24 Oct 2026", text: "Automated API test suite on an isolated database; financial fixes found by the tests; wiring tests for every module." },
  { date: "25 Oct 2026", text: "Angular 21.2 LTS, HttpOnly cookie sessions with renewal, settings-driven numbering and timezone, Playwright browser tests, phone layout." },
  { date: "5 Nov 2026", text: "Business settings and secure session management committed." },
  { date: "9 Nov 2026", text: "Documentation and technical audit rebuilt from the code: 141 API routes, 27 models, 75 components; API 95/95 and browser 13/13 tests passing." },
];

const facts = [
  ["Product", productFacts.name],
  ["Formerly", productFacts.formerName],
  ["Version", productFacts.version],
  ["Category", productFacts.category],
  ["Built for", `${productFacts.audienceSummary}: ${productFacts.audience.join(", ").toLowerCase()}`],
  ["Default currency", productFacts.defaultCurrency],
  ["Repository maintainer", productFacts.maintainer],
  ["Documentation updated", productFacts.documentsUpdated],
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        path="/about"
        eyebrow="About Vantra ERP"
        title="From a point-of-sale app to a connected business system"
        description="Vantra ERP began as Cuba POS. Version 2 was rebuilt around one document engine, a stock ledger and automatic double-entry accounting, then given access control, an audit trail and a full test suite."
      />
      <AboutSection />
      <Section aria-labelledby="facts-title" className="border-y border-line bg-bg-deep/60">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading align="left" id="facts-title" eyebrow="Project facts" title="The essentials" />
              <dl className="mt-8 divide-y divide-line rounded-[var(--radius-lg)] border border-line">
                {facts.map(([k, v]) => (
                  <div key={k} className="grid gap-1 px-5 py-3 sm:grid-cols-[11rem_1fr]">
                    <dt className="text-sm text-fg-3">{k}</dt>
                    <dd className="text-sm text-fg">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[var(--radius-md)] border border-line p-4">
                  <h3 className="text-sm font-semibold text-fg">Outside the current scope</h3>
                  <ul className="mt-2 space-y-1 text-sm text-fg-2">
                    {productFacts.outOfScope.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-[var(--radius-md)] border border-line p-4">
                  <h3 className="text-sm font-semibold text-fg">On the later list</h3>
                  <ul className="mt-2 space-y-1 text-sm text-fg-2">
                    {productFacts.roadmap.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div>
              <SectionHeading align="left" eyebrow="History" title="How version 2 came together" />
              <ol className="relative mt-8 space-y-6 border-l border-line-strong pl-6">
                {timeline.map((t) => (
                  <Reveal as="li" key={t.date} className="relative">
                    <span aria-hidden className="absolute top-1.5 -left-[1.95rem] size-3 rounded-full bg-primary ring-4 ring-bg" />
                    <p className="type-num text-xs text-primary-text">{t.date}</p>
                    <p className="mt-1 text-sm leading-relaxed text-fg-2">{t.text}</p>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </Section>
      <IndustriesSection />
      <AuthorSpotlight />
      <FinalCtaSection />
    </>
  );
}
