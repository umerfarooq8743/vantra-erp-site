import { MessageCircle } from "lucide-react";
import { getContactChannels } from "@/data/site-config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const GREETING = "Hello Vantra ERP Team,\n\nI am interested in learning more about Vantra ERP.";

/** Floating WhatsApp shortcut. Rendered only when a valid number is configured. */
export function FloatingWhatsApp() {
  const { whatsapp } = getContactChannels();
  const href = whatsapp ? buildWhatsAppUrl(whatsapp.digits, GREETING) : null;
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with the Vantra ERP team on WhatsApp (opens WhatsApp)"
      className="fixed right-4 bottom-4 z-[var(--z-sticky)] inline-flex size-14 items-center justify-center rounded-full bg-[#128c4a] text-white shadow-[0_12px_32px_-10px_rgba(18,140,74,0.7)] transition-transform hover:scale-105 focus-visible:scale-105 sm:right-6 sm:bottom-6"
    >
      <MessageCircle aria-hidden className="size-6" />
    </a>
  );
}
