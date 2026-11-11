import { CircleCheck } from "lucide-react";
import { industries } from "@/data/industries";
import { cn } from "@/lib/utils";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/animations/reveal";
import { LazyPreview } from "@/components/product/lazy-preview";

const ACCENT = ["from-primary/20", "from-accent/20", "from-info/20"];

/** Three industries, each in its own layout with a relevant live screen. */
export function IndustriesSection() {
  return (
    <Section id="industries" aria-labelledby="industries-title">
      <Container wide>
        <SectionHeading
          id="industries-title"
          eyebrow="Industries"
          title="Built for retail, wholesale and distribution"
          description="The three kinds of trading business Vantra ERP is documented for. Manufacturing is outside its current scope."
        />
        <div className="mt-14 space-y-16 lg:space-y-24">
          {industries.map((industry, i) => (
            <article key={industry.id} aria-labelledby={`industry-${industry.id}`} className={cn("grid items-center gap-8 lg:gap-12", i === 1 ? "lg:grid-cols-[1.25fr_0.75fr]" : "lg:grid-cols-[0.75fr_1.25fr]")}>
              <Reveal className={cn(i === 1 && "lg:order-2")}>
                <div className={cn("relative overflow-hidden rounded-[var(--radius-xl)] border border-line p-6 sm:p-8", i === 2 ? "bg-surface/70" : "bg-transparent")}>
                  <div aria-hidden className={cn("pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b to-transparent", ACCENT[i])} />
                  <div className="relative">
                    <span className="inline-flex size-12 items-center justify-center rounded-[var(--radius-lg)] bg-bg/70 ring-1 ring-line-strong">
                      <industry.icon aria-hidden className="size-6 text-fg" strokeWidth={1.6} />
                    </span>
                    <h3 id={`industry-${industry.id}`} className="type-h2 mt-5 text-[clamp(1.6rem,1.3rem+1.2vw,2.2rem)]">
                      {industry.name}
                    </h3>
                    <p className="mt-2 text-fg-2">{industry.summary}</p>
                    <p className="mt-4 border-l-2 border-primary/60 pl-4 text-sm italic text-fg">{industry.scenario}</p>
                    <ul className={cn("mt-5 gap-2", i === 0 ? "grid sm:grid-cols-2" : "space-y-2")}>
                      {industry.dayToDay.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-fg">
                          <CircleCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-success-text" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {industry.modules.map((mod) => (
                        <Badge key={mod}>{mod}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
              <div className={cn("min-w-0", i === 1 && "lg:order-1")}>
                <LazyPreview preview={industry.preview} initial={industry.initial} />
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
