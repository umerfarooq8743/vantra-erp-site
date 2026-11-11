import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ScreenGallery } from "@/components/product/screen-gallery";

/** The product tour: 24 recreated, interactive Vantra ERP screens. */
export function GallerySection() {
  return (
    <Section id="product" aria-labelledby="product-title">
      <Container wide>
        <SectionHeading
          id="product-title"
          eyebrow="Product tour"
          title="Explore the platform, screen by screen"
          description="24 recreated Vantra ERP screens, from the dashboard to the trial balance. Open any screen full-size and use it: post an invoice, run a POS sale, switch a report, edit a role. Recreated interfaces with illustrative data, not customer screenshots."
        />
        <div className="mt-10">
          <ScreenGallery />
        </div>
      </Container>
    </Section>
  );
}
