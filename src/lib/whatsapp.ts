// WhatsApp click-to-chat links. Pure functions, no framework imports, so the
// Node test runner can load this file directly (tests/inquiry.test.mts).

/**
 * Turns a configured number into the digits wa.me expects (international
 * format, no "+", no leading zero). Returns null when the value cannot be a
 * real international number, so callers never build a broken link.
 */
export function normalizeWhatsAppNumber(raw: string | null | undefined): string | null {
  if (!raw || !/^\s*\+?[\d\s\-().]+$/.test(raw)) return null;
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.length < 8 || digits.length > 15 || digits.startsWith("0")) return null;
  return digits;
}

/** Builds https://wa.me/<digits>?text=<message>, or null if the number is invalid. */
export function buildWhatsAppUrl(rawNumber: string | null | undefined, message?: string): string | null {
  const digits = normalizeWhatsAppNumber(rawNumber);
  if (!digits) return null;
  const text = message?.trim();
  return text ? `https://wa.me/${digits}?text=${encodeURIComponent(text)}` : `https://wa.me/${digits}`;
}
