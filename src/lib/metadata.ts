import type { Metadata } from "next";
import { authorPersonJsonLd } from "@/data/author";
import { siteConfig } from "@/data/site-config";
import { features } from "@/data/features";
import type { FaqItem } from "@/types/product";

/** The generated share image (app/opengraph-image.tsx), set explicitly so every page carries it. */
const OG_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: `${siteConfig.name}: sales, purchases, inventory, POS and accounting in one connected system` };

type PageMeta = { title: string; description: string; path: string };

/** Per-page metadata with canonical URL, Open Graph and Twitter card. */
export function pageMetadata({ title, description, path }: PageMeta): Metadata {
  // The homepage title is complete as given (it already names the product).
  const fullTitle = path === "/" ? title : `${title} · ${siteConfig.name}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description, url: path, siteName: siteConfig.name, type: "website", locale: siteConfig.locale, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [OG_IMAGE.url] },
  };
}

/** WebSite + SoftwareApplication. No ratings, prices, user counts or addresses: none are documented. */
export function siteJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
      description: siteConfig.description,
      creator: authorPersonJsonLd(),
      inLanguage: "en",
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: siteConfig.name,
      alternateName: siteConfig.formerName,
      softwareVersion: siteConfig.version,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Enterprise resource planning",
      operatingSystem: "Web browser",
      url: siteConfig.url,
      description: siteConfig.description,
      author: { "@id": authorPersonJsonLd()["@id"] },
      featureList: features.map((feature) => feature.title),
      audience: { "@type": "BusinessAudience", audienceType: "Retail, wholesale and distribution businesses" },
    },
  ];
}

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: `${siteConfig.url}${item.path}` })),
  };
}
