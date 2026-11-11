import type { Metadata } from "next";
import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { mainNav } from "@/data/navigation";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="bg-hero pointer-events-none absolute inset-0" />
      <Container className="relative max-w-2xl text-center">
        <p className="type-num text-sm text-primary-text">404</p>
        <h1 className="type-h2 mt-3">This page isn’t in the books</h1>
        <p className="type-lead mt-4">The address may be mistyped, or the page may have moved. These pages exist:</p>
        <ul className="mt-6 flex flex-wrap justify-center gap-2">
          {mainNav.map((item) => (
            <li key={item.href}>
              <LinkButton href={item.href} variant="secondary" size="sm">
                {item.label}
              </LinkButton>
            </li>
          ))}
        </ul>
        <LinkButton href="/" className="mt-8">
          Back to home
        </LinkButton>
      </Container>
    </section>
  );
}
