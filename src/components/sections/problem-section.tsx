import { ArrowRight, CircleCheck, X } from "lucide-react";
import { problems } from "@/data/features";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/animations/reveal";

/** Before / after: common pains of disconnected systems and how a connected ERP answers each. */
export function ProblemSection() {
  return (
    <Section aria-labelledby="problem-title" className="border-y border-line bg-bg-2/60">
      <Container>
        <SectionHeading
          id="problem-title"
          eyebrow="Why businesses outgrow disconnected tools"
          title="When every activity has its own record, nothing quite agrees"
          description="Not every business meets all of these, but most trading businesses meet several. Each one is a gap Vantra ERP is built to close."
        />
        <div className="mt-12 hidden grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 pb-3 text-xs font-semibold uppercase tracking-wider md:grid">
          <span className="text-danger-text">Before: disconnected</span>
          <span aria-hidden />
          <span className="text-success-text">After: connected in Vantra ERP</span>
        </div>
        <Stagger as="ul" className="space-y-2.5">
          {problems.map((p) => (
            <StaggerItem as="li" key={p.title} className="grid gap-3 rounded-[var(--radius-lg)] border border-line bg-surface/60 p-4 md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-4 md:p-5">
              <div className="flex gap-3">
                <span aria-hidden className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-danger-soft text-danger-text">
                  <X className="size-3.5" />
                </span>
                <div>
                  <h3 className="font-display text-[0.95rem] font-semibold text-fg">
                    <span className="sr-only">Before: </span>
                    {p.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-fg-2">{p.text}</p>
                </div>
              </div>
              <ArrowRight aria-hidden className="hidden size-4 text-fg-3 md:block" />
              <p className="flex gap-3 rounded-[var(--radius-md)] bg-success-soft/50 p-3 text-sm text-fg">
                <CircleCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-success-text" />
                <span>
                  <span className="sr-only">After: </span>
                  {p.fix}
                </span>
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
