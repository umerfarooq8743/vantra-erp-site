import { Building2, CircleCheck, Layers, Users } from "lucide-react";
import { companyDefaults, productFacts } from "@/data/product";
import { demoCompanies } from "@/data/demo-data";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/animations/reveal";
import { formatMoney } from "@/lib/utils";

const points = [
  { icon: Building2, title: "One sign-in, several companies", text: "Each company keeps its own data, team, books and settings." },
  { icon: Layers, title: "Transactions update every record", text: "A posted document moves stock, writes the journal and updates balances." },
  { icon: Users, title: "Sales, purchasing, inventory and accounting together", text: "Seven modules share one document engine and one ledger." },
];

/** Editorial split: what Vantra ERP is, beside a multi-company product visual. */
export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-16 sm:py-20 lg:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="type-eyebrow">About Vantra ERP</p>
            <h2 id="about-title" className="type-h2 mt-4">
              An integrated business management platform for trading companies
            </h2>
            <p className="type-lead mt-5">
              Vantra ERP is built for companies that need reliable control over trading operations, inventory and financial records. Formerly {productFacts.formerName}, version {productFacts.version} was rebuilt around one document engine, a stock ledger and automatic double-entry accounting.
            </p>
            <ul className="mt-8 space-y-5">
              {points.map((p) => (
                <li key={p.title} className="flex gap-4">
                  <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-primary-soft text-primary-text ring-1 ring-primary/20">
                    <p.icon className="size-5" strokeWidth={1.8} />
                  </span>
                  <span>
                    <span className="block font-display font-semibold text-fg">{p.title}</span>
                    <span className="block text-sm text-fg-2">{p.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <Reveal>
            <figure className="panel ring-brand p-5 sm:p-6" aria-label="Illustration: two companies under one sign-in, with separate figures">
              <p className="text-xs font-semibold uppercase tracking-wider text-fg-3">One sign-in · two companies</p>
              <div className="mt-4 space-y-3">
                {demoCompanies.map((c, i) => (
                  <div key={c.id} className={`rounded-[var(--radius-md)] border p-4 ${i === 0 ? "border-primary/40 bg-primary-soft/40" : "border-line bg-bg/50"}`}>
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-display text-sm font-semibold text-fg">{c.name}</p>
                      <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[0.65rem] text-fg-2">{c.role}</span>
                    </div>
                    <dl className="mt-3 grid grid-cols-3 gap-2 text-xs">
                      {[
                        ["Sales this month", c.kpis.salesMonth],
                        ["Receivables", c.kpis.receivables],
                        ["Stock value", c.kpis.stockValue],
                      ].map(([k, v]) => (
                        <div key={String(k)}>
                          <dt className="text-fg-3">{k}</dt>
                          <dd className="type-num mt-0.5 font-semibold text-fg">{formatMoney(Number(v))}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
              <figcaption className="mt-4 text-xs text-fg-3">A new company starts ready to trade:</figcaption>
              <ul className="mt-2 grid gap-1.5 text-sm text-fg-2 sm:grid-cols-2">
                {companyDefaults.map((d) => (
                  <li key={d} className="flex items-center gap-2">
                    <CircleCheck aria-hidden className="size-4 shrink-0 text-success-text" />
                    {d}
                  </li>
                ))}
              </ul>
            </figure>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
