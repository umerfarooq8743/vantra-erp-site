import { faqs } from "@/data/faq";
import { faqJsonLd } from "@/lib/metadata";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Accordion } from "@/components/ui/accordion";
import { JsonLd } from "@/components/ui/json-ld";

export function FaqSection() {
  return (
    <Section id="faq" aria-labelledby="faq-title">
      <Container className="max-w-3xl">
        <SectionHeading id="faq-title" eyebrow="FAQ" title="Questions, answered from the documentation" description="Including what Vantra ERP does not do today." />
        <div className="mt-10">
          <Accordion items={faqs} />
        </div>
      </Container>
      <JsonLd data={faqJsonLd(faqs)} />
    </Section>
  );
}
