import { test } from "node:test";
import assert from "node:assert/strict";
import { buildWhatsAppUrl, normalizeWhatsAppNumber } from "../src/lib/whatsapp.ts";
import { buildMailtoUrl, buildTelUrl, formatInquiryMessage, isValidEmail, isValidPhone, validateInquiry, type InquiryInput } from "../src/lib/validation.ts";

const valid: InquiryInput = {
  name: "Ali Khan",
  businessName: "Khan Traders",
  email: "ali@khan.example",
  phone: "+92 300 1234567",
  businessType: "Wholesale",
  inquiryType: "Product demonstration",
  message: "We run two warehouses and one POS counter.",
};

test("WhatsApp numbers are normalised to international digits", () => {
  assert.equal(normalizeWhatsAppNumber("+92 300 123-4567"), "923001234567");
  assert.equal(normalizeWhatsAppNumber("0092 300 1234567"), "923001234567");
  assert.equal(normalizeWhatsAppNumber("(92) 300.1234567"), "923001234567");
});

test("invalid or missing WhatsApp numbers never produce a link", () => {
  for (const bad of [undefined, null, "", "   ", "03001234567", "12345", "+1234567890123456", "call me", "92-300-abc"]) {
    assert.equal(normalizeWhatsAppNumber(bad), null, `expected null for ${String(bad)}`);
    assert.equal(buildWhatsAppUrl(bad, "hi"), null);
  }
});

test("WhatsApp URL carries the encoded message", () => {
  const url = buildWhatsAppUrl("+923001234567", "Hello & welcome\nLine 2 #1");
  assert.equal(url, "https://wa.me/923001234567?text=Hello%20%26%20welcome%0ALine%202%20%231");
  assert.equal(buildWhatsAppUrl("923001234567"), "https://wa.me/923001234567");
  assert.equal(buildWhatsAppUrl("923001234567", "   "), "https://wa.me/923001234567");
});

test("a complete demo request passes validation", () => {
  assert.deepEqual(validateInquiry(valid, "demo"), {});
});

test("required fields are reported", () => {
  const errors = validateInquiry({ name: "", businessName: " ", email: "", phone: "", businessType: "", inquiryType: "", message: "" }, "sales");
  assert.deepEqual(Object.keys(errors).sort(), ["businessName", "businessType", "email", "inquiryType", "message", "name"]);
});

test("email, phone and business type are validated", () => {
  const errors = validateInquiry({ ...valid, email: "ali@", phone: "12ab", businessType: "Manufacturing", inquiryType: "Pricing" }, "demo");
  assert.ok(errors.inquiryType, "only listed inquiry types are accepted");
  assert.ok(errors.email);
  assert.ok(errors.phone);
  assert.ok(errors.businessType, "only documented business types are accepted");
  assert.equal(isValidEmail("a@b.co"), true);
  assert.equal(isValidEmail("a@b"), false);
  assert.equal(isValidPhone("+92 (300) 123-4567"), true);
  assert.equal(isValidPhone("123"), false);
});

test("phone is optional; demo message is optional, sales message is not", () => {
  assert.deepEqual(validateInquiry({ ...valid, phone: "", message: "" }, "demo"), {});
  assert.ok(validateInquiry({ ...valid, message: "hi" }, "sales").message);
});

test("inquiry message follows the agreed template", () => {
  const text = formatInquiryMessage(valid, "demo");
  assert.equal(
    text,
    [
      "Hello Vantra ERP Team,",
      "",
      "I am interested in learning more about Vantra ERP.",
      "",
      "Name: Ali Khan",
      "Company: Khan Traders",
      "Business Type: Wholesale",
      "Inquiry Type: Product demonstration",
      "Email: ali@khan.example",
      "Phone: +92 300 1234567",
      "",
      "Message:",
      "We run two warehouses and one POS counter.",
      "",
      "I would like to discuss a product demonstration.",
      "",
      "Thank you.",
    ].join("\n"),
  );
  assert.ok(formatInquiryMessage(valid, "sales").includes("I would like to discuss my business requirements."));
  assert.ok(!formatInquiryMessage({ ...valid, phone: "" }, "demo").includes("Phone:"));
});

test("mailto and tel links are only built from valid values", () => {
  assert.equal(buildMailtoUrl("", "s", "b"), null);
  assert.equal(buildMailtoUrl("not-an-email", "s", "b"), null);
  assert.equal(buildMailtoUrl("sales@vantra.example", "Demo request", "a b&c"), "mailto:sales@vantra.example?subject=Demo%20request&body=a%20b%26c");
  assert.equal(buildTelUrl("+92 300 1234567"), "tel:+923001234567");
  assert.equal(buildTelUrl(""), null);
});

// ── Boundaries and whitespace (added after mutation testing) ──────────────
const contact = (patch: Partial<InquiryInput>) => validateInquiry({ ...valid, ...patch }, "sales");

test("WhatsApp: 8 to 15 digits accepted, 7 and 16 rejected", () => {
  assert.equal(normalizeWhatsAppNumber("12345678"), "12345678");
  assert.equal(normalizeWhatsAppNumber("1234567"), null);
  assert.equal(normalizeWhatsAppNumber("123456789012345"), "123456789012345");
  assert.equal(normalizeWhatsAppNumber("1234567890123456"), null);
});

test("WhatsApp: letters anywhere make the number invalid, padding does not", () => {
  assert.equal(normalizeWhatsAppNumber("92 300 abc 1234567"), null);
  assert.equal(normalizeWhatsAppNumber("  +92 300 1234567  "), "923001234567");
  assert.equal(buildWhatsAppUrl("923001234567", "  hi  "), "https://wa.me/923001234567?text=hi");
});

test("email: padding is ignored, 254 characters max", () => {
  assert.equal(isValidEmail("  a@b.co  "), true);
  const local = "a".repeat(64);
  const at254 = `${local}@${"b".repeat(254 - local.length - 1 - 4)}.com`;
  assert.equal(at254.length, 254);
  assert.equal(isValidEmail(at254), true);
  assert.equal(isValidEmail(`a${at254}`), false);
});

test("phone: 7 to 15 digits, padding ignored", () => {
  assert.equal(isValidPhone("1234567"), true);
  assert.equal(isValidPhone("123456"), false);
  assert.equal(isValidPhone("123456789012345"), true);
  assert.equal(isValidPhone("1234567890123456"), false);
  assert.equal(isValidPhone("  +92 300 1234567  "), true);
});

test("name: 2 to 80 characters after trimming", () => {
  assert.equal(contact({ name: "Al" }).name, undefined);
  assert.ok(contact({ name: " A " }).name);
  assert.equal(contact({ name: "a".repeat(80) }).name, undefined);
  assert.ok(contact({ name: "a".repeat(81) }).name);
});

test("business name: 2 to 120 characters after trimming", () => {
  assert.equal(contact({ businessName: "AB" }).businessName, undefined);
  assert.ok(contact({ businessName: " B " }).businessName);
  assert.equal(contact({ businessName: "b".repeat(120) }).businessName, undefined);
  assert.ok(contact({ businessName: "b".repeat(121) }).businessName);
});

test("email field: blank and whitespace get the 'enter' message", () => {
  assert.equal(contact({ email: "   " }).email, "Please enter your email address.");
  assert.match(contact({ email: "x@" }).email ?? "", /valid email/);
});

test("phone field: whitespace counts as empty (optional)", () => {
  assert.equal(contact({ phone: "   " }).phone, undefined);
});

test("message: contact needs 10+ characters after trimming; 1500 max", () => {
  assert.equal(contact({ message: "a".repeat(10) }).message, undefined);
  assert.ok(contact({ message: `   ${"a".repeat(9)}   ` }).message);
  assert.equal(contact({ message: "a".repeat(1500) }).message, undefined);
  assert.ok(contact({ message: "a".repeat(1501) }).message);
  assert.ok(validateInquiry({ ...valid, message: "a".repeat(1501) }, "demo").message, "limit also applies to demo requests");
});

test("formatted message and links trim what the visitor typed", () => {
  const text = formatInquiryMessage(
    { name: " Ali ", businessName: " Khan Traders ", email: " ali@khan.example ", phone: " 0300 1234567 ", businessType: "Retail", inquiryType: "Sales inquiry", message: "  Hello  " },
    "sales",
  );
  for (const line of ["Name: Ali", "Company: Khan Traders", "Email: ali@khan.example", "Phone: 0300 1234567"]) assert.ok(text.split("\n").includes(line), line);
  assert.ok(text.includes("Message:\nHello\n"));
  const noOptional = formatInquiryMessage({ ...valid, phone: "   ", message: "   " }, "demo");
  assert.ok(!noOptional.includes("Phone:"));
  assert.ok(!noOptional.includes("Message:"));
  assert.ok(noOptional.includes(`Email: ${valid.email}\n\nI would like to discuss a product demonstration.`));
  assert.equal(buildMailtoUrl("  sales@vantra.example ", "s", "b"), "mailto:sales@vantra.example?subject=s&body=b");
  assert.equal(buildTelUrl("abc"), null);
  assert.equal(buildTelUrl(" +92 300 1234567 "), "tel:+923001234567");
  assert.equal(buildTelUrl("0300-1234567"), "tel:03001234567");
});
