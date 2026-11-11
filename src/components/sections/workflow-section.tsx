import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { WorkflowStepper } from "./workflow-stepper";

export function WorkflowSection() {
  return (
    <Section id="workflow" aria-labelledby="workflow-title" className="border-y border-line bg-bg-deep/60">
      <Container>
        <SectionHeading
          id="workflow-title"
          eyebrow="Purchase to sale"
          title="Documents that carry the business forward"
          description="Orders convert into invoices, invoices post stock and journals, and payments settle balances. Step through both cycles to see the consequences of each document."
        />
        <div className="mt-12">
          <WorkflowStepper />
        </div>
      </Container>
    </Section>
  );
}
