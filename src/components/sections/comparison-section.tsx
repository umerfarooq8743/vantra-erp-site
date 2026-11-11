import { CircleCheck, X } from "lucide-react";
import { comparisonRows } from "@/data/features";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animations/reveal";

/** Approach vs approach. No named competitors, no superiority claims. */
export function ComparisonSection() {
  return (
    <Section id="comparison" aria-labelledby="comparison-title">
      <Container>
        <SectionHeading
          id="comparison-title"
          eyebrow="Two ways to work"
          title="Disconnected workflows vs. connected operations"
          description="A comparison of operating approaches, not of products. The right column describes Vantra ERP’s documented behaviour."
        />
        <Reveal className="mt-12">
          <div className="overflow-hidden rounded-[var(--radius-lg)] border border-line">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Comparison of disconnected workflows with Vantra ERP’s connected workflow</caption>
              <thead className="hidden bg-surface-2/70 md:table-header-group">
                <tr>
                  <th scope="col" className="w-1/5 px-5 py-3 text-xs font-semibold uppercase tracking-wide text-fg-3">
                    Area
                  </th>
                  <th scope="col" className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-fg-3">
                    Disconnected workflows
                  </th>
                  <th scope="col" className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-primary-text">
                    Vantra ERP
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {comparisonRows.map((row) => (
                  <tr key={row.category} className="grid gap-2 px-5 py-4 md:table-row md:px-0 md:py-0">
                    <th scope="row" className="font-display text-sm font-semibold text-fg md:px-5 md:py-4">
                      {row.category}
                    </th>
                    <td className="flex items-start gap-2 text-sm text-fg-2 md:px-5 md:py-4">
                      <X aria-hidden className="mt-0.5 size-4 shrink-0 text-danger-text" />
                      <span>
                        <span className="sr-only">Disconnected: </span>
                        {row.disconnected}
                      </span>
                    </td>
                    <td className="flex items-start gap-2 bg-primary-soft/30 text-sm text-fg md:bg-primary-soft/20 md:px-5 md:py-4">
                      <CircleCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-success-text" />
                      <span>
                        <span className="sr-only">Vantra ERP: </span>
                        {row.connected}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
