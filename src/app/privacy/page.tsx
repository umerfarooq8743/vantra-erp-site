import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/page-hero";
import { Prose } from "@/components/sections/prose-page";

export const metadata = pageMetadata({
  title: "Privacy",
  description: "How this Vantra ERP product showcase website handles information: it is a static site that does not store inquiries, use accounts, or collect payment details.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero crumb="Privacy" path="/privacy" eyebrow="Privacy" title="Privacy on this website" description="This website is a static product showcase for Vantra ERP. It is deliberately simple about data." />
      <Prose>
        <section>
          <h2>What this website is</h2>
          <p>
            This is a marketing and demonstration website for the Vantra ERP software. It has no database, no user accounts and no server-side forms. It is a separate
            application from Vantra ERP itself and has no access to any company’s ERP data.
          </p>
        </section>
        <section>
          <h2>Inquiry and demo request forms</h2>
          <ul>
            <li>The forms check your details in your own browser. They are not stored by this website and not sent to any server by it.</li>
            <li>
              When you continue, your message is handed to a contact channel the site owner has configured: WhatsApp (which opens with your message filled in) or your own
              email app. Your inquiry is only sent when you press send there.
            </li>
            <li>Once sent, your message is handled under the privacy terms of that channel (for example WhatsApp or your email provider) and by the recipient.</li>
            <li>If no channel is configured, nothing is sent; you can copy your message instead.</li>
          </ul>
        </section>
        <section>
          <h2>Product previews</h2>
          <p>
            The interactive ERP screens use synthetic demonstration data. Anything you type into them, such as a POS sale, an invitation or a permission change, stays in
            your browser tab and disappears when you leave the page. CSV files you export are generated in your browser from that demo data.
          </p>
        </section>
        <section>
          <h2>Cookies, analytics and tracking</h2>
          <p>
            This website does not set its own cookies and does not include analytics or advertising scripts. The hosting provider may keep standard technical logs (such
            as IP address and request time) to operate and protect the service.
          </p>
        </section>
        <section>
          <h2>Certifications</h2>
          <p>No compliance certification is claimed for this website or for Vantra ERP.</p>
        </section>
        <section>
          <h2>Questions</h2>
          <p>
            Use the <Link href="/contact" className="text-primary-text underline underline-offset-4">contact page</Link> to reach the site owner through a configured channel.
          </p>
        </section>
      </Prose>
    </>
  );
}
