import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/page-hero";
import { Prose } from "@/components/sections/prose-page";

export const metadata = pageMetadata({
  title: "Terms of use",
  description: "Terms for using the Vantra ERP product showcase website, its interactive previews and demonstration data.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero crumb="Terms" path="/terms" eyebrow="Terms" title="Terms of use for this website" description="These terms cover this showcase website only. Any use of the Vantra ERP software itself is agreed separately." />
      <Prose>
        <section>
          <h2>Information on this website</h2>
          <p>
            Product descriptions on this website are based on the Vantra ERP project documentation (updated 6 November 2026) and technical audit (updated 25 October 2026).
            We aim to keep them accurate, but features can change between versions. The documentation-reported test results describe the ERP application, not this
            website.
          </p>
        </section>
        <section>
          <h2>Demonstration data and previews</h2>
          <ul>
            <li>All names, products, figures and documents in the product previews are synthetic demonstration data. They are not customer data or customer results.</li>
            <li>The previews are recreated interfaces that run in your browser. They do not connect to any Vantra ERP installation and do not save anything.</li>
            <li>Illustrative business scenarios show how the product works; they are not case studies of real customers.</li>
          </ul>
        </section>
        <section>
          <h2>No offer, pricing or warranty</h2>
          <p>
            Nothing on this website is an offer, a price list or a contract. Licensing, pricing, hosting, support and implementation terms, if any, are agreed separately in
            writing.
          </p>
        </section>
        <section>
          <h2>Trademarks</h2>
          <p>Vantra ERP and its logo are the product’s name and mark. Third-party technology names on this site are used only to describe the software’s stack.</p>
        </section>
        <section>
          <h2>Contact</h2>
          <p>
            Questions about these terms can be sent through the <Link href="/contact" className="text-primary-text underline underline-offset-4">contact page</Link>.
          </p>
        </section>
      </Prose>
    </>
  );
}
