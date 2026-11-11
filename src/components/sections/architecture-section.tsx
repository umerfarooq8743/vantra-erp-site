import { ArrowDown, ArrowRight } from "lucide-react";
import { designDecisions, engines, requestFlow } from "@/data/technology";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/reveal";

/** The ERP's documented architecture: request pipeline, shared engines and design decisions. */
export function ArchitectureSection({ id = "architecture" }: { id?: string }) {
  return (
    <Section id={id} aria-labelledby={`${id}-title`} className="border-y border-line bg-bg-2/60">
      <Container>
        <SectionHeading
          id={`${id}-title`}
          eyebrow="Architecture"
          title="Every request passes the same checks"
          description="The Vantra ERP application (not this website) is an Angular single-page app talking to an Express and TypeScript API over MySQL 8, with Nodemailer for email. A company-scoped request travels through this pipeline before any business rule runs."
        />

        <Stagger as="ol" className="mt-12 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {requestFlow.map((step, i) => (
            <StaggerItem as="li" key={step.label} className="relative">
              <div className="panel h-full p-4">
                <p className="type-num text-[0.7rem] text-primary-text">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 font-display text-sm font-semibold text-fg">{step.label}</h3>
                <p className="mt-1 text-xs leading-relaxed text-fg-2">{step.detail}</p>
              </div>
              {i < requestFlow.length - 1 && (
                <>
                  {i % 5 !== 4 && <ArrowRight aria-hidden className="pulse-arrow absolute top-1/2 -right-2.5 z-10 hidden size-4 -translate-y-1/2 text-primary-text lg:block" />}
                  <ArrowDown aria-hidden className="pulse-arrow absolute -bottom-2.5 left-1/2 z-10 size-4 -translate-x-1/2 text-primary-text sm:hidden" />
                </>
              )}
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-10 grid gap-4 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <div className="panel ring-brand h-full p-5 sm:p-7">
              <h3 className="type-h3">Shared business engines</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-2">
                Modules do not keep private copies of the truth. Sales, purchases, POS and inventory documents go through one document engine, which calls the stock service and
                the posting rules inside one database transaction. Reports and ledgers read the results.
              </p>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {engines.map((engine) => (
                  <li key={engine.name} className="rounded-[var(--radius-md)] border border-line bg-bg/60 p-3">
                    <p className="font-display text-sm font-semibold text-fg">{engine.name}</p>
                    <p className="mt-0.5 text-xs text-fg-2">{engine.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Stagger as="ul" className="grid gap-3 sm:grid-cols-2">
            {designDecisions.map((d) => (
              <StaggerItem as="li" key={d.title} className="rounded-[var(--radius-md)] border border-line p-4">
                <h3 className="font-display text-sm font-semibold text-fg">{d.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-fg-2">{d.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        <p className="mt-6 text-center text-xs text-fg-3">No microservices, Kubernetes or distributed cloud architecture are claimed: the ERP is one API process and one MySQL database, as documented.</p>
      </Container>
    </Section>
  );
}
