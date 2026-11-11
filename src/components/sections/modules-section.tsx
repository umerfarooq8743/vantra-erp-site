import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ModuleShowcase } from "./module-showcase";

export function ModulesSection() {
  return (
    <Section id="modules" aria-labelledby="modules-title" className="border-y border-line bg-bg-2/60">
      <Container wide>
        <SectionHeading
          id="modules-title"
          eyebrow="ERP modules"
          title="Seven modules. One set of books."
          description="Sales, purchases, inventory, point of sale, accounting, reports and administration share one document engine and one ledger. Pick a module to see what it covers and how it looks."
        />
        <div className="mt-12">
          <ModuleShowcase />
        </div>
        <div className="mt-8 text-center">
          <Link href="/modules" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-text hover:underline">
            Explore all modules in depth <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </Container>
    </Section>
  );
}
