import { Info } from "lucide-react";
import { scenarios } from "@/data/scenarios";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ScenarioExplorer } from "./scenario-explorer";

/** Illustrative business scenarios. Explicitly not customer case studies. */
export function CaseStudiesSection() {
  return (
    <Section id="scenarios" aria-labelledby="scenarios-title" className="border-y border-line bg-bg-2/60">
      <Container>
        <SectionHeading id="scenarios-title" eyebrow="Illustrative Business Scenarios" title="Retail, wholesale and distribution, walked through the product" description="Each scenario follows documented product behaviour step by step.">
          <p className="mx-auto mt-5 inline-flex max-w-2xl items-start gap-2 rounded-[var(--radius-md)] border border-warning/30 bg-warning-soft px-4 py-2.5 text-left text-sm text-warning-text">
            <Info aria-hidden className="mt-0.5 size-4 shrink-0" />
            These are illustrative demonstrations, not client case studies. No client names, logos, results or quotes are implied.
          </p>
        </SectionHeading>
        <div className="mt-12">
          <ScenarioExplorer scenarios={scenarios} />
        </div>
      </Container>
    </Section>
  );
}
