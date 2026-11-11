import { benefits } from "@/data/features";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/animations/reveal";

export function BenefitsSection() {
  return (
    <Section aria-labelledby="benefits-title" className="border-y border-line bg-bg-deep/60">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            align="left"
            id="benefits-title"
            eyebrow="Benefits"
            title="Less re-keying. More certainty about the numbers."
            description="What a connected system changes in the day-to-day of a trading business. We describe outcomes of the design, not promised savings."
            className="lg:sticky lg:top-28 lg:self-start"
          />
          <Stagger as="ul" className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {benefits.map((b) => (
              <StaggerItem as="li" key={b.title} className="border-t border-line-strong pt-5">
                <b.icon aria-hidden className="size-5 text-primary-text" strokeWidth={1.8} />
                <h3 className="mt-3 font-display text-base font-semibold text-fg">{b.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-fg-2">{b.description}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </Section>
  );
}
