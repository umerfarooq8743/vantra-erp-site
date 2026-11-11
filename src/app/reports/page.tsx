import { reportCapabilities, reportGroups } from "@/data/reports";
import { pageMetadata } from "@/lib/metadata";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animations/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { LazyPreview } from "@/components/product/lazy-preview";

export const metadata = pageMetadata({
  title: "Reports",
  description: "20 Vantra ERP reports across sales, purchases, inventory and financial statements, with filters, totals, charts, drill-down, CSV export and letterhead printing.",
  path: "/reports",
});

export default function ReportsPage() {
  return (
    <>
      <PageHero
        crumb="Reports"
        path="/reports"
        eyebrow="Reports & analytics"
        title="Twenty reports from the same ledgers you trade on"
        description="One report engine and one viewer. Each report declares its own filters, columns, totals and chart, so every report works the same way."
      />
      <Section aria-labelledby="viewer-title">
        <Container wide>
          <SectionHeading id="viewer-title" eyebrow="Try the viewer" title="Switch reports, change filters, export the rows" description="All 20 reports with illustrative demo data. CSV export downloads the rows shown; print prints just the report." />
          <div className="mt-10">
            <LazyPreview preview="reports" />
          </div>
        </Container>
      </Section>
      <Section aria-labelledby="catalog-title" className="border-y border-line bg-bg-deep/60">
        <Container>
          <SectionHeading id="catalog-title" eyebrow="The catalogue" title="Every report, by group" />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {reportGroups.map((group, i) => (
              <Reveal key={group.id} delay={i * 0.05}>
                <section className="panel h-full p-6" aria-labelledby={`group-${group.id}`}>
                  <div className="flex items-center gap-2">
                    <group.icon aria-hidden className="size-5 text-primary-text" />
                    <h3 id={`group-${group.id}`} className="type-h3">
                      {group.name}
                    </h3>
                    <span className="type-num ml-auto text-xs text-fg-3">{group.reports.length}</span>
                  </div>
                  <dl className="mt-4 divide-y divide-line">
                    {group.reports.map((r) => (
                      <div key={r.name} className="py-2.5">
                        <dt className="font-medium text-fg">{r.name}</dt>
                        <dd className="text-sm text-fg-2">{r.description}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
      <Section aria-labelledby="caps-title">
        <Container>
          <SectionHeading id="caps-title" eyebrow="In every report" title="The same tools, everywhere" />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {reportCapabilities.map((c) => (
              <li key={c.title} className="rounded-[var(--radius-md)] border border-line p-4">
                <h3 className="font-display font-semibold text-fg">{c.title}</h3>
                <p className="mt-1 text-sm text-fg-2">{c.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl text-sm text-fg-3">
            The documentation reports that all 20 reports run, that the balance sheet balances, and that stock valuation equals the Inventory account (36 of 36 report
            checks). These are documentation-reported results for the ERP.
          </p>
        </Container>
      </Section>
      <FinalCtaSection />
    </>
  );
}
