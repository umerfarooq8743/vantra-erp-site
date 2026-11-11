import { ArrowRight } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/animations/reveal";

export function FinalCtaSection() {
  return (
    <section aria-labelledby="cta-title" className="py-16 sm:py-24">
      <Container>
        <Reveal>
          <div className="ring-brand relative overflow-hidden rounded-[var(--radius-xl)] border border-line-strong bg-surface px-6 py-14 text-center sm:px-12 sm:py-20">
            <div aria-hidden className="bg-hero pointer-events-none absolute inset-0" />
            <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
            <div className="relative mx-auto max-w-2xl">
              <h2 id="cta-title" className="type-h2">
                Bring your operations, inventory and finances <span className="text-gradient">together.</span>
              </h2>
              <p className="type-lead mx-auto mt-5 max-w-xl">
                Vantra ERP is where trading businesses run sales, purchasing, stock, the POS counter and the books as one connected system. See it working on demo data, with your own questions.
              </p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <LinkButton href="/#contact" size="lg">
                  Request a Demo <ArrowRight aria-hidden className="size-4" />
                </LinkButton>
                <LinkButton href="/#product" variant="secondary" size="lg">
                  Explore Vantra ERP
                </LinkButton>
                <LinkButton href="/#contact" variant="ghost" size="lg">
                  Talk to Our Team
                </LinkButton>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
