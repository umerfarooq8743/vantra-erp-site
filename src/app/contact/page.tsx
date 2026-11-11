import { pageMetadata } from "@/lib/metadata";
import { ContactSection } from "@/components/sections/contact-section";
import { FaqSection } from "@/components/sections/faq-section";

export const metadata = pageMetadata({
  title: "Request a demo",
  description: "Request a Vantra ERP demonstration. Tell us about your retail, wholesale or distribution business and continue on WhatsApp or email.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <ContactSection headingLevel="h1" />
      <FaqSection />
    </>
  );
}
