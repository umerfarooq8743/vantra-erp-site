import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FeatureExplorer } from "./feature-explorer";

export function FeaturesSection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  return (
    <Section id="features" aria-labelledby="features-title">
      <Container wide>
        <SectionHeading
          as={headingLevel}
          id="features-title"
          eyebrow="Features"
          title="Twenty capabilities. One connected system."
          description="Smarter inventory, automated accounting and complete visibility. Every capability below is documented and part of Vantra ERP 2.0.0 today. Select one to see what it does and why it matters."
        />
        <div className="mt-10">
          <FeatureExplorer />
        </div>
      </Container>
    </Section>
  );
}
