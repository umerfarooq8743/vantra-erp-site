import { Info, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getContactChannels } from "@/data/site-config";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { InquiryForms } from "@/components/forms/inquiry-forms";

const NEXT_STEPS = [
  "Choose “Get software like this” or “Ask a question” and fill in the form. It is checked in your browser first.",
  "Your inquiry opens in WhatsApp (or your email app) with every detail filled in. You review it and press send.",
  "The conversation continues there: what your business needs, and how software like Vantra ERP would be built for it.",
];

/** Inquiry form plus every configured contact channel. Unconfigured channels are hidden. */
export function ContactSection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const channels = getContactChannels();
  return (
    <Section id="contact" aria-labelledby="contact-title">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <SectionHeading
              as={headingLevel}
              align="left"
              id="contact-title"
              eyebrow="Get in touch"
              title="Want software like Vantra ERP for your business?"
              description="This website is a showcase: every module and screen above is open to explore, with no sign-up or login. If you want software like this built for how you trade, or have a question about a screen, get in touch."
            />
            <ol className="mt-8 space-y-3">
              {NEXT_STEPS.map((step, i) => (
                <li key={step} className="flex gap-3 text-sm text-fg-2">
                  <span aria-hidden className="type-num flex size-6 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs text-primary-text">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>

            {channels.hasAny ? (
              <ul className="mt-8 space-y-2" aria-label="Other ways to reach us">
                {channels.whatsapp && (
                  <li>
                    <a href={channels.whatsapp.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-[var(--radius-md)] border border-line p-3 text-sm text-fg hover:border-success/50">
                      <MessageCircle aria-hidden className="size-5 text-success-text" /> WhatsApp <span className="type-num ml-auto text-fg-2">{channels.whatsapp.value}</span>
                    </a>
                  </li>
                )}
                {channels.email && (
                  <li>
                    <a href={channels.email.href} className="flex items-center gap-3 rounded-[var(--radius-md)] border border-line p-3 text-sm text-fg hover:border-primary/50">
                      <Mail aria-hidden className="size-5 text-primary-text" /> Email <span className="ml-auto truncate text-fg-2">{channels.email.value}</span>
                    </a>
                  </li>
                )}
                {channels.phone && (
                  <li>
                    <a href={channels.phone.href} className="flex items-center gap-3 rounded-[var(--radius-md)] border border-line p-3 text-sm text-fg hover:border-primary/50">
                      <Phone aria-hidden className="size-5 text-primary-text" /> Phone <span className="type-num ml-auto text-fg-2">{channels.phone.value}</span>
                    </a>
                  </li>
                )}
                {channels.address && (
                  <li className="flex items-center gap-3 rounded-[var(--radius-md)] border border-line p-3 text-sm text-fg-2">
                    <MapPin aria-hidden className="size-5 text-primary-text" /> {channels.address}
                  </li>
                )}
              </ul>
            ) : (
              channels.isDevelopment && (
                <p className="mt-8 flex items-start gap-2 rounded-[var(--radius-md)] border border-warning/30 bg-warning-soft p-3 text-xs text-warning-text">
                  <Info aria-hidden className="mt-0.5 size-4 shrink-0" />
                  Development note: no contact channel is configured, so WhatsApp, email and phone links are hidden. Set the NEXT_PUBLIC_* contact variables from
                  .env.example. This note is not shown in production builds.
                </p>
              )
            )}
          </div>
          <div className="panel ring-brand p-5 sm:p-8">
            <InquiryForms channels={{ whatsappDigits: channels.whatsapp?.digits ?? null, email: channels.email?.value ?? null, isDevelopment: channels.isDevelopment }} />
          </div>
        </div>
      </Container>
    </Section>
  );
}
