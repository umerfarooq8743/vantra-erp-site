import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/data/site-config";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { ProblemSection } from "@/components/sections/problem-section";
import { SolutionSection } from "@/components/sections/solution-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { ModulesSection } from "@/components/sections/modules-section";
import { WorkflowSection } from "@/components/sections/workflow-section";
import { JourneySection } from "@/components/sections/journey-section";
import { BenefitsSection } from "@/components/sections/benefits-section";
import { IndustriesSection } from "@/components/sections/industries-section";
import { ReportsSection } from "@/components/sections/reports-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { ArchitectureSection } from "@/components/sections/architecture-section";
import { TechnologySection } from "@/components/sections/technology-section";
import { ComparisonSection } from "@/components/sections/comparison-section";
import { CaseStudiesSection } from "@/components/sections/case-studies-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { FaqSection } from "@/components/sections/faq-section";
import { ContactSection } from "@/components/sections/contact-section";
import { FinalCtaSection } from "@/components/sections/final-cta-section";

export const metadata = pageMetadata({ title: siteConfig.seo.title, description: siteConfig.seo.description, path: "/" });

/**
 * The story, in order: what it is → the problem → how it connects → what it
 * does → how it looks → who it is for → proof → questions → contact.
 */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProblemSection />
      <SolutionSection />
      <FeaturesSection />
      <ModulesSection />
      <WorkflowSection />
      <JourneySection />
      <BenefitsSection />
      <IndustriesSection />
      <ReportsSection />
      <GallerySection />
      <ArchitectureSection />
      <TechnologySection />
      <ComparisonSection />
      <CaseStudiesSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />
      <FinalCtaSection />
    </>
  );
}
