// The one place for product identity, contact channels, URLs and SEO defaults.
// Contact values come from NEXT_PUBLIC_* environment variables (see .env.example).
// Nothing here is invented: an empty value hides that channel on the site.
import { author } from "@/data/author";
import { buildWhatsAppUrl, normalizeWhatsAppNumber } from "@/lib/whatsapp";
import { buildTelUrl, isValidEmail } from "@/lib/validation";
import type { ContactChannels } from "@/types/contact";

function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const siteConfig = {
  name: "Vantra ERP",
  formerName: "Cuba POS V2",
  version: "2.0.0",
  /** Owning company: not filled in in the product documentation, so not shown anywhere. */
  companyName: null as string | null,
  url: resolveSiteUrl(),
  tagline: "One Platform. Complete Business Control.",
  description:
    "Manage sales, purchases, inventory, POS, and accounting with Vantra ERP. A unified multi-company ERP platform for retail, wholesale, and distribution businesses.",
  maintainer: author.name,
  locale: "en_US",
  seo: {
    title: "Vantra ERP | Complete Business Management & ERP Software",
    description:
      "Manage sales, purchases, inventory, POS, and accounting with Vantra ERP. A unified multi-company ERP platform for retail, wholesale, and distribution businesses.",
    themeColor: "#080b14",
  },
  /** Documented in the ERP docs. Not linked while the repository is not public (it returned 404 on 2026-11-10). */
  githubRepository: { url: "https://github.com/umerfarooq8743/vantra-erp", isPublic: false },
  /** No verified social profiles yet. Add { label, url } entries to show them in the footer. */
  social: [] as { label: string; url: string }[],
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ?? "",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() ?? "",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() ?? "",
    businessAddress: process.env.NEXT_PUBLIC_BUSINESS_ADDRESS?.trim() ?? "",
  },
} as const;

/** Validated channels. A channel is null when it is not configured or not valid. */
export function getContactChannels(): ContactChannels {
  const { email: rawEmail, phone, whatsappNumber, businessAddress } = siteConfig.contact;
  const email = isValidEmail(rawEmail) ? rawEmail : null;
  const phoneHref = buildTelUrl(phone);
  const whatsappDigits = normalizeWhatsAppNumber(whatsappNumber);
  return {
    email: email ? { value: email, href: `mailto:${email}` } : null,
    phone: phoneHref ? { value: phone, href: phoneHref } : null,
    whatsapp: whatsappDigits ? { value: `+${whatsappDigits}`, href: buildWhatsAppUrl(whatsappDigits) ?? "", digits: whatsappDigits } : null,
    address: businessAddress || null,
    isDevelopment: process.env.NODE_ENV !== "production",
    hasAny: Boolean(email || phoneHref || whatsappDigits),
  };
}
