import { Check, X } from "lucide-react";
import { documentPrefixes, lifecycleRules } from "@/data/workflows";
import { pageMetadata } from "@/lib/metadata";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge, statusTone } from "@/components/ui/badge";
import { Reveal } from "@/components/animations/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { WorkflowStepper } from "@/components/sections/workflow-stepper";
import { SolutionSection } from "@/components/sections/solution-section";
import { JourneySection } from "@/components/sections/journey-section";
import { CaseStudiesSection } from "@/components/sections/case-studies-section";
import { FinalCtaSection } from "@/components/sections/final-cta-section";

export const metadata = pageMetadata({
  title: "Workflows",
  description: "How purchases, stock, sales, payments and accounting connect in Vantra ERP: the purchase and sales cycles, document lifecycle rules, POS, inventory and getting started.",
  path: "/workflows",
});

const other = [
  { title: "Point of sale", steps: ["Choose the warehouse once (remembered)", "Search or scan products into the cart with live stock", "Checkout: one transaction creates a posted invoice and a receipt; change due is shown", "Print a 58 or 80 mm thermal receipt"] },
  { title: "Inventory", steps: ["Stock adjustment: add or remove quantities for damage or recounts, costed at average cost and booked to Inventory Adjustments", "Stock transfer: move stock between warehouses at cost, with no accounting effect", "Stock card: every movement of a product with a running balance"] },
  { title: "Team", steps: ["An owner or manager invites a user by email with a role", "The invitee opens a single-use link (72 hours)", "They create an account or sign in; the email must match the invitation", "They land in the company with only what their role allows"] },
];

export default function WorkflowsPage() {
  return (
    <>
      <PageHero
        crumb="Workflows"
        path="/workflows"
        eyebrow="Workflows"
        title="How one transaction moves through the business"
        description="Documents carry work from one step to the next. Stock and accounting effects happen only when a document is posted, and voiding reverses them exactly."
      />
      <Section aria-labelledby="cycles-title">
        <Container>
          <SectionHeading id="cycles-title" eyebrow="Purchase and sales cycles" title="Step through both cycles" description="Choose a cycle and move through its documents to see what each step records." />
          <div className="mt-10">
            <WorkflowStepper />
          </div>
        </Container>
      </Section>
      <SolutionSection />

      <Section aria-labelledby="lifecycle-title" className="border-y border-line bg-bg-deep/60">
        <Container>
          <SectionHeading id="lifecycle-title" eyebrow="Document lifecycle" title="Clear rules for what can change, and when" description="Posted documents cannot be edited or deleted, which keeps stock and the books trustworthy." />
          <Reveal className="mt-10">
            <div className="scroll-thin overflow-x-auto rounded-[var(--radius-lg)] border border-line" role="region" aria-label="Document lifecycle rules" tabIndex={0}>
              <table className="w-full min-w-[40rem] text-left text-sm">
                <thead className="bg-surface-2/70 text-xs uppercase tracking-wide text-fg-3">
                  <tr>
                    <th scope="col" className="px-4 py-3">State</th>
                    <th scope="col" className="px-4 py-3">Applies to</th>
                    <th scope="col" className="px-4 py-3">Can edit</th>
                    <th scope="col" className="px-4 py-3">Can delete</th>
                    <th scope="col" className="px-4 py-3">Effect</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {lifecycleRules.map((rule) => (
                    <tr key={rule.state}>
                      <th scope="row" className="px-4 py-3 font-normal">
                        <Badge tone={statusTone(rule.state)}>{rule.state}</Badge>
                      </th>
                      <td className="px-4 py-3 text-fg-2">{rule.appliesTo}</td>
                      <td className="px-4 py-3">{rule.edit ? <Yes /> : <No />}</td>
                      <td className="px-4 py-3">{rule.remove ? <Yes /> : <No />}</td>
                      <td className="px-4 py-3 text-fg">{rule.effect}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <div className="mt-8">
            <h3 className="type-h3">Document numbering</h3>
            <p className="mt-2 max-w-2xl text-sm text-fg-2">Numbers are atomic per company and type, so two people saving at once never get the same number. Prefixes and length are configurable in Company Settings.</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {documentPrefixes.map((d) => (
                <li key={d.prefix} className="rounded-md border border-line bg-surface/60 px-3 py-1.5 text-sm">
                  <span className="type-num text-primary-text">{d.prefix}</span> <span className="text-fg-2">{d.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section aria-labelledby="more-title">
        <Container>
          <SectionHeading id="more-title" eyebrow="More workflows" title="Counter, warehouse and team" />
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {other.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.06}>
                <div className="panel h-full p-6">
                  <h3 className="type-h3">{w.title}</h3>
                  <ol className="mt-4 space-y-3">
                    {w.steps.map((s, j) => (
                      <li key={s} className="flex gap-3 text-sm text-fg-2">
                        <span className="type-num text-primary-text">{j + 1}.</span>
                        {s}
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
      <JourneySection />
      <CaseStudiesSection />
      <FinalCtaSection />
    </>
  );
}

function Yes() {
  return (
    <span className="inline-flex items-center gap-1 text-success-text">
      <Check aria-hidden className="size-4" /> Yes
    </span>
  );
}
function No() {
  return (
    <span className="inline-flex items-center gap-1 text-fg-3">
      <X aria-hidden className="size-4" /> No
    </span>
  );
}
