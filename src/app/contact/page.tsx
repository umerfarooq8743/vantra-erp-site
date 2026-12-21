import { pageMetadata } from "@/lib/metadata";
import { ContactSection } from "@/components/sections/contact-section";
import { FaqSection } from "@/components/sections/faq-section";

export const metadata = pageMetadata({
  title: "Get software like this",
  description: "This website is a showcase of Vantra ERP. Want software like it for your retail, wholesale or distribution business, or have a question about a screen? Continue on WhatsApp or email.",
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
