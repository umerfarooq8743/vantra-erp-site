import { ArrowRight, CircleCheck, Eye, FileCheck2, PackageMinus, Scale } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { DashboardPreview } from "@/components/product/dashboard-preview";
import { showcaseNotice } from "@/data/showcase-notice";

const trust = ["Multi-company management", "Integrated inventory and accounting", "20 business and financial reports", "Role-based access control"];

/** Small cards around the dashboard showing what one posting does (demo values). */
const floating = [
  { icon: FileCheck2, title: "SI-00128 posted", text: "Green Valley Stores · Rs 53,651", tone: "text-primary-text", position: "-left-8 top-[34%]", delay: "[animation-delay:500ms]" },
  { icon: PackageMinus, title: "Stock issued", text: "Basmati Rice 5 kg · −12 bags", tone: "text-warning-text", position: "-right-8 top-[49%]", delay: "[animation-delay:700ms]" },
  { icon: Scale, title: "Journal balanced", text: "Dr 96,841 = Cr 96,841", tone: "text-success-text", position: "-left-6 bottom-12", delay: "[animation-delay:900ms]" },
];

export function HeroSection() {
  return (
    <section className="relative -mt-[var(--header-h)] overflow-hidden pt-[calc(var(--header-h)+3.5rem)] pb-16 sm:pt-[calc(var(--header-h)+5rem)] lg:pb-24" aria-labelledby="hero-title">
      <div aria-hidden className="bg-hero pointer-events-none absolute inset-0" />
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-70" />
      <Container wide className="relative">
        <div className="mx-auto max-w-4xl text-center">
          <p className="animate-rise type-eyebrow inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary-soft px-3 py-1">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden />
            Your entire trading business, connected
          </p>
          <h1 id="hero-title" className="type-hero hero-title mt-6 [animation-delay:60ms]">
            One Platform. <span className="text-gradient">Complete Business Control.</span>
          </h1>
          <p className="type-lead mx-auto mt-6 max-w-2xl">
            From sales and purchases to inventory and financial accounting, Vantra ERP connects every part of your trading business in one intelligent platform.
          </p>
          <div className="animate-rise mt-9 flex flex-col items-center justify-center gap-3 [animation-delay:120ms] sm:flex-row">
            {/* Exploring comes first: this site is a showcase of the software. */}
            <LinkButton href="/#product" size="lg" className="w-full sm:w-auto">
              Explore the screens
              <ArrowRight aria-hidden className="size-4" />
            </LinkButton>
            <LinkButton href={showcaseNotice.cta.href} variant="secondary" size="lg" className="w-full sm:w-auto">
              {showcaseNotice.cta.label}
            </LinkButton>
          </div>
          <p className="animate-rise mt-4 inline-flex items-center gap-1.5 text-xs text-fg-3 [animation-delay:160ms]">
            <Eye aria-hidden className="size-3.5" />
            {showcaseNotice.hero}
          </p>
          <ul className="animate-rise mt-8 grid grid-cols-1 gap-x-6 gap-y-2 text-sm text-fg-2 [animation-delay:200ms] sm:grid-cols-2 lg:flex lg:justify-center">
            {trust.map((item) => (
              <li key={item} className="flex items-center justify-center gap-2">
                <CircleCheck aria-hidden className="size-4 shrink-0 text-success-text" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="animate-rise relative mx-auto mt-14 max-w-6xl [animation-delay:260ms] lg:mt-16">
          <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-16 h-2/3 bg-[radial-gradient(50%_50%_at_50%_40%,rgba(99,102,241,0.24),transparent_75%)]" />
          <div className="relative">
            <DashboardPreview />
          </div>
          {floating.map((f, i) => (
            // Outer layer plays the entrance; inner layer floats.
            <div key={f.title} aria-hidden className={`animate-rise absolute z-10 hidden w-56 xl:block ${f.position} ${f.delay}`}>
              <div className={`${i % 2 ? "float-slower" : "float-slow"} rounded-[var(--radius-md)] border border-line-strong bg-surface p-3 shadow-[var(--shadow-lg)] ring-1 ring-primary/10`}>
                <p className={`flex items-center gap-2 text-xs font-semibold ${f.tone}`}>
                  <f.icon className="size-4" /> {f.title}
                </p>
                <p className="type-num mt-1 text-xs text-fg-2">{f.text}</p>
              </div>
            </div>
          ))}
          <p className="mt-3 text-center text-xs text-fg-3">Interactive product preview with illustrative sample data, not customer results. Switch the company or the chart to try it.</p>
        </div>
      </Container>
    </section>
  );
}
