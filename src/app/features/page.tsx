import { pageMetadata } from "@/lib/metadata";
import { LinkButton } from "@/components/ui/button";
import { PageHero } from "@/components/sections/page-hero";
import { FeaturesSection } from "@/components/sections/features-section";
import { BenefitsSection } from "@/components/sections/benefits-section";
import { ComparisonSection } from "@/components/sections/comparison-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { showcaseNotice } from "@/data/showcase-notice";

export const metadata = pageMetadata({
  title: "Features",
  description:
    "Multi-company management, sales and purchase documents, inventory with moving-average costing, POS, automatic double-entry accounting, 20 reports, role-based access and activity history.",
  path: "/features",
});

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        crumb="Features"
        path="/features"
        eyebrow="Features"
        title="Everything a trading business runs on, in one place"
        description="Twenty capabilities that share one set of records. Each one is documented and part of Vantra ERP 2.0.0 today."
      >
        <div className="flex flex-wrap gap-3">
          <LinkButton href={showcaseNotice.cta.href}>{showcaseNotice.cta.label}</LinkButton>
          <LinkButton href="#product" variant="secondary">
            Explore the screens
          </LinkButton>
        </div>
      </PageHero>
      <FeaturesSection />
      <GallerySection />
      <BenefitsSection />
      <ComparisonSection />
      <FinalCtaSection />
    </>
  );
}
