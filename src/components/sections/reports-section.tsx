import { reportCapabilities } from "@/data/reports";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { AnalyticsShowcase } from "@/components/charts/analytics-showcase";
import { ReportGallery } from "./report-gallery";

/** Analytics charts plus the gallery of all 20 documented reports. */
export function ReportsSection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  return (
    <Section id="reports" aria-labelledby="reports-title" className="border-y border-line bg-bg-2/60">
      <Container wide>
        <SectionHeading
          as={headingLevel}
          id="reports-title"
          eyebrow="Reports & analytics"
          title="See the whole business. Down to the invoice."
          description="Eight views over the same ledgers the business runs on, and all 20 documented reports with filters, totals, charts, CSV export and print. Every figure below is illustrative demo data, and every figure reconciles."
        />
        <div className="mt-12">
          <AnalyticsShowcase />
        </div>
        <h3 className="type-h3 mt-16 text-center">All 20 reports</h3>
        <ul className="mx-auto mt-3 flex max-w-3xl flex-wrap justify-center gap-2" aria-label="Report capabilities">
          {reportCapabilities.map((c) => (
            <li key={c.title} className="rounded-full border border-line-strong bg-surface/60 px-3 py-1 text-xs text-fg-2">
              {c.title}
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <ReportGallery />
        </div>
      </Container>
    </Section>
  );
}
