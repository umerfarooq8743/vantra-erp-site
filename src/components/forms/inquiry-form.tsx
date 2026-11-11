"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Copy, Mail, MessageCircle, Send } from "lucide-react";
import {
  BUSINESS_TYPES,
  INQUIRY_TYPES,
  buildMailtoUrl,
  formatInquiryMessage,
  validateInquiry,
  type InquiryErrors,
  type InquiryField,
  type InquiryInput,
  type InquiryKind,
} from "@/lib/validation";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { buttonClasses } from "@/components/ui/button";
import { FormField, describedBy, inputClasses } from "@/components/ui/form-field";

export type InquiryChannels = { whatsappDigits: string | null; email: string | null; isDevelopment: boolean };

const ORDER: InquiryField[] = ["name", "businessName", "email", "phone", "businessType", "inquiryType", "message"];

type Handoff = { channel: "whatsapp" | "email" | "none"; url: string | null; message: string };

/**
 * Demo request / contact form. It validates, then hands the inquiry to a
 * configured channel (WhatsApp first, then the visitor's email app). Nothing
 * is stored or sent by this website.
 */
export function InquiryForm({ kind, channels }: { kind: InquiryKind; channels: InquiryChannels }) {
  const uid = useId();
  const [values, setValues] = useState<InquiryInput>({
    name: "",
    businessName: "",
    email: "",
    phone: "",
    businessType: "",
    inquiryType: kind === "demo" ? "Product demonstration" : "Sales inquiry",
    message: "",
  });
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [handoff, setHandoff] = useState<Handoff | null>(null);
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const id = (field: InquiryField) => `${uid}-${field}`;
  const subject = kind === "demo" ? "Vantra ERP demo request" : "Vantra ERP sales inquiry";

  function update(field: InquiryField, value: string) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (submitted) setErrors(validateInquiry(next, kind));
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitted(true);
    const found = validateInquiry(values, kind);
    setErrors(found);
    const firstInvalid = ORDER.find((f) => found[f]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(id(firstInvalid))}`)?.focus();
      return;
    }

    const message = formatInquiryMessage(values, kind);
    const whatsapp = buildWhatsAppUrl(channels.whatsappDigits, message);
    const mailto = buildMailtoUrl(channels.email, subject, message);
    if (whatsapp) {
      window.open(whatsapp, "_blank", "noopener,noreferrer");
      setHandoff({ channel: "whatsapp", url: whatsapp, message });
    } else if (mailto) {
      window.location.href = mailto;
      setHandoff({ channel: "email", url: mailto, message });
    } else {
      setHandoff({ channel: "none", url: null, message });
    }
  }

  async function copyMessage() {
    if (!handoff) return;
    try {
      await navigator.clipboard.writeText(handoff.message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const errorCount = Object.keys(errors).length;
  const emailFallback = handoff ? buildMailtoUrl(channels.email, subject, handoff.message) : null;
  const field = (name: InquiryField, hint?: string) => ({
    id: id(name),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": describedBy(id(name), Boolean(hint), Boolean(errors[name])),
  });

  return (
    <div>
      <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2" aria-describedby={`${uid}-note`}>
        {submitted && errorCount > 0 && (
          <p role="alert" className="rounded-[var(--radius-md)] border border-danger/30 bg-danger-soft px-3 py-2 text-sm text-danger-text sm:col-span-2">
            Please fix {errorCount === 1 ? "1 field" : `${errorCount} fields`} below.
          </p>
        )}
        <FormField id={id("name")} label="Your name" required error={errors.name}>
          <input {...field("name")} autoComplete="name" value={values.name} onChange={(e) => update("name", e.target.value)} className={inputClasses} />
        </FormField>
        <FormField id={id("businessName")} label="Business name" required error={errors.businessName}>
          <input {...field("businessName")} autoComplete="organization" value={values.businessName} onChange={(e) => update("businessName", e.target.value)} className={inputClasses} />
        </FormField>
        <FormField id={id("email")} label="Email" required error={errors.email}>
          <input {...field("email")} type="email" autoComplete="email" inputMode="email" value={values.email} onChange={(e) => update("email", e.target.value)} className={inputClasses} />
        </FormField>
        <FormField id={id("phone")} label="Phone" hint="Include the country code if you are outside your region." error={errors.phone}>
          <input {...field("phone", "hint")} type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={(e) => update("phone", e.target.value)} className={inputClasses} />
        </FormField>
        <FormField id={id("businessType")} label="Business type" required error={errors.businessType}>
          <select {...field("businessType")} value={values.businessType} onChange={(e) => update("businessType", e.target.value)} className={inputClasses}>
            <option value="">Choose one</option>
            {BUSINESS_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </FormField>
        <FormField id={id("inquiryType")} label="Inquiry type" required error={errors.inquiryType}>
          <select {...field("inquiryType")} value={values.inquiryType} onChange={(e) => update("inquiryType", e.target.value)} className={inputClasses}>
            <option value="">Choose one</option>
            {INQUIRY_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </FormField>
        <FormField
          id={id("message")}
          label={kind === "demo" ? "What would you like to see?" : "Your requirements"}
          required={kind === "sales"}
          hint={kind === "demo" ? "For example: number of warehouses, POS counters, or companies." : "Tell us about your business, warehouses, team size and current tools."}
          error={errors.message}
          className="sm:col-span-2"
        >
          <textarea {...field("message", "hint")} rows={4} value={values.message} onChange={(e) => update("message", e.target.value)} className={inputClasses} />
        </FormField>
        <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <p id={`${uid}-note`} className="text-xs text-fg-3">
            {channels.whatsappDigits
              ? "Continuing opens WhatsApp with your message filled in. You review it and press send yourself."
              : channels.email
                ? "Continuing opens your email app with your message filled in. You review it and send it yourself."
                : "This website does not store or send your details."}
          </p>
          <button type="submit" className={buttonClasses("primary", "md", "shrink-0")}>
            {channels.whatsappDigits ? <MessageCircle aria-hidden className="size-4" /> : channels.email ? <Mail aria-hidden className="size-4" /> : <Send aria-hidden className="size-4" />}
            {kind === "demo" ? "Request a Demo" : "Contact Sales"}
          </button>
        </div>
      </form>

      <AnimatePresence>
        {handoff && (
          <m.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="status"
            className="mt-5 rounded-[var(--radius-md)] border border-line-strong bg-surface p-4 text-sm"
          >
            {handoff.channel === "whatsapp" && (
              <>
                <p className="font-semibold text-fg">WhatsApp should now be open with your message.</p>
                <p className="mt-1 text-fg-2">Your inquiry is not sent until you press send in WhatsApp. If nothing opened, use the button below.</p>
              </>
            )}
            {handoff.channel === "email" && (
              <>
                <p className="font-semibold text-fg">Your email app should now be open with your message.</p>
                <p className="mt-1 text-fg-2">Your inquiry is not sent until you send that email. If nothing opened, copy the message below.</p>
              </>
            )}
            {handoff.channel === "none" && (
              <>
                <p className="font-semibold text-fg">Your message is ready, but no contact channel is set up on this website yet.</p>
                <p className="mt-1 text-fg-2">
                  Nothing has been sent. Copy the message to keep it.
                  {channels.isDevelopment && " Site owner: set NEXT_PUBLIC_WHATSAPP_NUMBER or NEXT_PUBLIC_CONTACT_EMAIL (see .env.example)."}
                </p>
              </>
            )}
            <div className="mt-3 flex flex-wrap gap-2">
              {handoff.channel === "whatsapp" && handoff.url && (
                <a href={handoff.url} target="_blank" rel="noopener noreferrer" className={buttonClasses("success", "sm")}>
                  <MessageCircle aria-hidden className="size-4" /> Open WhatsApp
                </a>
              )}
              {handoff.channel === "whatsapp" && emailFallback && (
                <a href={emailFallback} className={buttonClasses("secondary", "sm")}>
                  <Mail aria-hidden className="size-4" /> Use email instead
                </a>
              )}
              <button type="button" onClick={copyMessage} className={buttonClasses("secondary", "sm")}>
                <Copy aria-hidden className="size-4" /> {copied ? "Copied" : "Copy message"}
              </button>
            </div>
            <pre className="type-num scroll-thin mt-3 max-h-40 overflow-auto rounded-md bg-bg-deep/70 p-3 text-xs whitespace-pre-wrap text-fg-2">{handoff.message}</pre>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
