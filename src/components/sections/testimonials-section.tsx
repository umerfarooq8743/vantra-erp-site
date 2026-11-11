import { BadgeCheck, Quote } from "lucide-react";
import { trustPoints, verificationEvidence } from "@/data/product";
import { businessNeeds, testimonials } from "@/data/testimonials";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/animations/reveal";
import { CountUp } from "@/components/animations/count-up";

/**
 * Testimonials, when verified ones exist (src/data/testimonials.ts). Until then:
 * what businesses need from their ERP, plus the documented QA baseline.
 */
export function TestimonialsSection() {
  const hasTestimonials = testimonials.length > 0;
  return (
    <Section id="trust" aria-labelledby="trust-title">
      <Container>
        <SectionHeading
          id="trust-title"
          eyebrow={hasTestimonials ? "Customers" : "Trust"}
          title={hasTestimonials ? "What our customers say" : "What businesses need from their ERP"}
          description={hasTestimonials ? undefined : "No customer quotes are shown here until real, approved ones exist. Instead: the needs we hear from trading businesses, and how the product answers each."}
        />

        {hasTestimonials ? (
          <Stagger as="ul" className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <StaggerItem as="li" key={`${t.name}-${t.company}`} className="panel p-6">
                <Quote aria-hidden className="size-5 text-primary-text" />
                <blockquote className="mt-3 text-fg">{t.quote}</blockquote>
                <p className="mt-4 text-sm text-fg-2">
                  {t.name}, {t.role} · {t.company}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        ) : (
          <Stagger as="ul" className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
            {businessNeeds.map((n) => (
              <StaggerItem as="li" key={n.need} className="bg-bg p-6">
                <p className="font-display text-lg font-semibold text-fg">“{n.need}”</p>
                <p className="mt-2 text-sm leading-relaxed text-fg-2">{n.answer}</p>
              </StaggerItem>
            ))}
          </Stagger>
        )}

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h3 className="type-h3">Built on verifiable foundations</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {trustPoints.map((t) => (
                <li key={t.title} className="flex gap-2.5">
                  <BadgeCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-success-text" />
                  <span>
                    <span className="block text-sm font-semibold text-fg">{t.title}</span>
                    <span className="block text-sm text-fg-2">{t.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="panel p-5 sm:p-6">
            <h3 className="font-display text-base font-semibold text-fg">Documented development QA baseline</h3>
            <p className="mt-1 text-xs text-fg-3">As reported in the ERP’s own documentation. Not a third-party certification, and not tests of this website.</p>
            <ul className="mt-4 grid grid-cols-2 gap-3">
              {verificationEvidence.map((e) => (
                <li key={e.label} className="rounded-[var(--radius-md)] border border-line bg-bg/60 p-3">
                  <p className="type-num text-2xl font-semibold text-fg">
                    <CountUp value={Number(e.value.split("/")[0])} suffix={e.value.includes("/") ? `/${e.value.split("/")[1]}` : ""} />
                  </p>
                  <p className="text-sm font-semibold text-primary-text">{e.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-fg-2">{e.detail}</p>
                  <p className="mt-1 text-[0.65rem] text-fg-3">{e.source}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
