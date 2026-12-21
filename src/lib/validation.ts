// Inquiry form validation and message formatting. Pure, framework-free
// (imported by tests/inquiry.test.mts through Node's type stripping).

export const BUSINESS_TYPES = ["Retail", "Wholesale", "Distribution", "Other trading business"] as const;
export type BusinessType = (typeof BUSINESS_TYPES)[number];

export const INQUIRY_TYPES = [
  "Software like this for my business",
  "Custom features or changes",
  "Question about a module or screen",
  "Technical question",
  "General question",
] as const;
export type InquiryType = (typeof INQUIRY_TYPES)[number];

/** "build" = Get software like this form; "question" = Ask a question form (message required). */
export type InquiryKind = "build" | "question";

/** Per-form wording, so the form component and the message stay in step. */
export const INQUIRY_KINDS: Readonly<
  Record<InquiryKind, { tab: string; submit: string; subject: string; defaultType: InquiryType; messageLabel: string; messageHint: string; closing: string }>
> = {
  build: {
    tab: "Get software like this",
    submit: "Get software like this",
    subject: "Software like Vantra ERP",
    defaultType: "Software like this for my business",
    messageLabel: "Which modules do you need?",
    messageHint: "For example: number of warehouses, POS counters, or companies.",
    closing: "I would like to discuss getting software like this built for my business.",
  },
  question: {
    tab: "Ask a question",
    submit: "Ask a question",
    subject: "Question about Vantra ERP",
    defaultType: "Question about a module or screen",
    messageLabel: "Your question",
    messageHint: "Ask about any module or screen, or tell us about your business, warehouses, team size and current tools.",
    closing: "I would like to discuss my business requirements.",
  },
};

export type InquiryInput = {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  businessType: string;
  inquiryType: string;
  message: string;
};

export type InquiryField = keyof InquiryInput;
export type InquiryErrors = Partial<Record<InquiryField, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: string | null | undefined): value is string {
  return !!value && value.length <= 254 && EMAIL_RE.test(value.trim());
}

/** Accepts local or international phone numbers: 7–15 digits, optional +, spaces, dashes, brackets. */
export function isValidPhone(value: string): boolean {
  const trimmed = value.trim();
  if (!/^\+?[\d\s\-().]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export function validateInquiry(input: InquiryInput, kind: InquiryKind): InquiryErrors {
  const errors: InquiryErrors = {};
  const name = input.name.trim();
  const business = input.businessName.trim();
  const message = input.message.trim();

  if (name.length < 2) errors.name = "Please enter your name.";
  else if (name.length > 80) errors.name = "Please keep your name under 80 characters.";

  if (business.length < 2) errors.businessName = "Please enter your business name.";
  else if (business.length > 120) errors.businessName = "Please keep the business name under 120 characters.";

  if (!input.email.trim()) errors.email = "Please enter your email address.";
  else if (!isValidEmail(input.email)) errors.email = "Please enter a valid email address, like name@business.com.";

  if (input.phone.trim() && !isValidPhone(input.phone)) {
    errors.phone = "Please enter a valid phone number (7–15 digits, + allowed).";
  }

  if (!(BUSINESS_TYPES as readonly string[]).includes(input.businessType)) {
    errors.businessType = "Please choose the type of business.";
  }

  if (!(INQUIRY_TYPES as readonly string[]).includes(input.inquiryType)) {
    errors.inquiryType = "Please choose what your inquiry is about.";
  }

  if (kind === "question" && message.length < 10) {
    errors.message = "Please tell us a little more (at least 10 characters).";
  } else if (message.length > 1500) {
    errors.message = "Please keep the message under 1,500 characters.";
  }
  return errors;
}

/**
 * The plain-text inquiry handed to WhatsApp or the visitor's email app, in the
 * agreed format. Optional fields (phone, message) are left out when empty.
 */
export function formatInquiryMessage(input: InquiryInput, kind: InquiryKind, productName = "Vantra ERP"): string {
  const lines = [
    "Hello,",
    "",
    `I explored the ${productName} showcase and I am interested in software like it.`,
    "",
    `Name: ${input.name.trim()}`,
    `Company: ${input.businessName.trim()}`,
    `Business Type: ${input.businessType}`,
    `Inquiry Type: ${input.inquiryType}`,
    `Email: ${input.email.trim()}`,
  ];
  if (input.phone.trim()) lines.push(`Phone: ${input.phone.trim()}`);
  if (input.message.trim()) lines.push("", "Message:", input.message.trim());
  lines.push("", INQUIRY_KINDS[kind].closing, "", "Thank you.");
  return lines.join("\n");
}

/** mailto: link that opens the visitor's own email app. Null if the address is not valid. */
export function buildMailtoUrl(email: string | null | undefined, subject: string, body: string): string | null {
  if (!isValidEmail(email)) return null;
  return `mailto:${email.trim()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** tel: link from a configured number, or null. */
export function buildTelUrl(phone: string | null | undefined): string | null {
  if (!phone || !isValidPhone(phone)) return null;
  const trimmed = phone.trim();
  return `tel:${trimmed.startsWith("+") ? "+" : ""}${trimmed.replace(/\D/g, "")}`;
}
