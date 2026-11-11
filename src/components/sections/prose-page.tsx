import type { ReactNode } from "react";
import { Container, Section } from "@/components/ui/container";

/** Simple long-form layout for policy pages. */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <Section className="py-12 sm:py-16 lg:py-20">
      <Container className="max-w-3xl">
        <div className="space-y-8 text-[0.98rem] leading-relaxed text-fg-2 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-fg [&_li]:ml-5 [&_li]:list-disc [&_p+p]:mt-3 [&_ul]:mt-3 [&_ul]:space-y-1.5">
          {children}
        </div>
      </Container>
    </Section>
  );
}
