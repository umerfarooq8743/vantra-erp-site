import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import "@/styles/splash.css";
import { authorMetadata } from "@/data/author";
import { siteConfig } from "@/data/site-config";
import { siteJsonLd } from "@/lib/metadata";
import { themeInitScript } from "@/lib/theme";
import { MotionProvider } from "@/components/animations/motion-provider";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";
import { Splash } from "@/components/layout/splash";
import { JsonLd } from "@/components/ui/json-ld";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap", weight: ["500", "600", "700", "800"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap", weight: ["400", "500"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.seo.title, template: `%s · ${siteConfig.name}` },
  description: siteConfig.seo.description,
  applicationName: siteConfig.name,
  ...authorMetadata(),
  publisher: siteConfig.name,
  keywords: ["ERP", "ERP software", "point of sale", "inventory management", "accounting software", "retail", "wholesale", "distribution", "multi-company"],
  openGraph: { siteName: siteConfig.name, type: "website", locale: siteConfig.locale },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: siteConfig.seo.themeColor },
    { media: "(prefers-color-scheme: light)", color: "#f7f8fc" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-theme is set by the inline script before paint, so React must not complain about it.
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${jakarta.variable} ${inter.variable} ${jetbrains.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <Splash />
        <a href="#main" className="sr-only-focusable fixed left-4 top-3 z-[var(--z-toast)] rounded-md bg-action px-4 py-2 text-sm font-medium text-white">
          Skip to content
        </a>
        <MotionProvider>
          <AnnouncementBar />
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingWhatsApp />
        </MotionProvider>
        <JsonLd data={siteJsonLd()} />
      </body>
    </html>
  );
}
