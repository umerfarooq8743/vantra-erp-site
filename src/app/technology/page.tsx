import { Info } from "lucide-react";
import { designDecisions } from "@/data/technology";
import { pageMetadata } from "@/lib/metadata";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/animations/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { ArchitectureSection } from "@/components/sections/architecture-section";
import { TechnologySection } from "@/components/sections/technology-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { FinalCtaSection } from "@/components/sections/final-cta-section";

export const metadata = pageMetadata({
  title: "Technology & architecture",
  description: "Vantra ERP’s documented architecture: Angular 21.2, Node.js and Express 4.19, MySQL 8 with Sequelize, JWT with HttpOnly cookie sessions, a shared document engine and posting rules.",
  path: "/technology",
});

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        crumb="Technology"
        path="/technology"
        eyebrow="Technology"
        title="Engineered so the books always balance"
        description="A typed stack, one document engine, a posting-rules table and a stock ledger, with an automated test suite on an isolated database."
      >
        <p className="inline-flex items-start gap-2 rounded-[var(--radius-md)] border border-line-strong bg-surface/70 px-4 py-2.5 text-sm text-fg-2">
          <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-primary-text" />
          This page describes the Vantra ERP application. This marketing website is a separate, static Next.js site.
        </p>
      </PageHero>
      <ArchitectureSection id="architecture" />
      <TechnologySection />
      <Section aria-labelledby="decisions-title" className="border-y border-line bg-bg-deep/60">
        <Container>
          <SectionHeading id="decisions-title" eyebrow="Design decisions" title="Choices that keep the system consistent" />
          <Stagger as="ul" className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {designDecisions.map((d) => (
              <StaggerItem as="li" key={d.title} className="panel p-5">
                <h3 className="font-display font-semibold text-fg">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-2">{d.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>
      <TestimonialsSection />
      <FinalCtaSection />
    </>
  );
}
