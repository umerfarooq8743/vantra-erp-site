import { journey } from "@/data/workflows";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/animations/reveal";

/** The software's onboarding as a timeline: what the business owner does, and what the system sets up. */
export function JourneySection() {
  const systemSteps = new Set([2, 3, 4, 5]);
  return (
    <Section id="getting-started" aria-labelledby="journey-title">
      <Container>
        <SectionHeading
          id="journey-title"
          eyebrow="Inside the software: onboarding"
          title="How a business goes from account setup to trading in ten steps"
          description="This is how Vantra ERP onboards a business — on this showcase website there is nothing to sign up for. The company creator becomes its Owner, and steps marked “automatic” are done in the same transaction that creates the company."
        />
        <Stagger as="ol" className="relative mt-12 grid gap-3 md:grid-cols-2">
          <span aria-hidden className="absolute top-2 bottom-2 left-[1.15rem] w-px bg-gradient-to-b from-primary via-accent to-info md:hidden" />
          {journey.map((step, i) => (
            <StaggerItem as="li" key={step.title} className="relative flex gap-4 rounded-[var(--radius-lg)] p-1 md:border md:border-line md:bg-surface/50 md:p-4">
              <span aria-hidden className="type-num relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full bg-surface text-xs font-semibold text-primary-text ring-1 ring-primary/40">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="flex flex-wrap items-center gap-2 font-display text-base font-semibold text-fg">
                  {step.title}
                  {systemSteps.has(i) && <span className="rounded-full bg-success-soft px-2 py-0.5 text-[0.65rem] font-medium text-success-text">automatic</span>}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-fg-2">{step.description}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
