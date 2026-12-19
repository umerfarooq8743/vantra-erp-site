import type { ReactElement } from "react";
import { ArrowUpRight, Globe } from "lucide-react";
import { author, authorCreditSentence, authorLinkLabel, authorLinkRel, getAuthorProfile } from "@/data/author";
import { siteConfig } from "@/data/site-config";
import { AuthorProfileKind } from "@/types/author";
import { Reveal } from "@/components/animations/reveal";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { Container, Section } from "@/components/ui/container";
import { cn } from "@/lib/utils";

function ProfileGlyph({ kind, className }: { kind: AuthorProfileKind; className?: string }): ReactElement {
  switch (kind) {
    case AuthorProfileKind.GitHub:
      return <GitHubIcon className={className} />;
    case AuthorProfileKind.LinkedIn:
      return <LinkedInIcon className={className} />;
    case AuthorProfileKind.Portfolio:
      return <Globe aria-hidden className={className} strokeWidth={1.8} />;
  }
}

/** Compact credit for the footer: name plus icon links. */
export function AuthorCredit({ className }: { className?: string }) {
  const portfolio = getAuthorProfile(AuthorProfileKind.Portfolio);
  return (
    <div className={cn("flex flex-wrap items-center gap-x-3 gap-y-2", className)}>
      <p>
        Designed &amp; engineered by{" "}
        <a
          href={portfolio.href}
          target="_blank"
          rel={authorLinkRel(portfolio.kind)}
          className="font-medium text-fg-2 underline-offset-4 transition-colors hover:text-primary-text hover:underline"
        >
          {author.name}
        </a>
      </p>
      <ul className="flex items-center gap-1" aria-label={`${author.name} online`}>
        {author.profiles.map((profile) => (
          <li key={profile.kind}>
            <a
              href={profile.href}
              target="_blank"
              rel={authorLinkRel(profile.kind)}
              aria-label={authorLinkLabel(profile)}
              title={profile.label}
              className="grid size-8 place-items-center rounded-[var(--radius-sm)] border border-line text-fg-3 transition-colors hover:border-line-strong hover:text-fg"
            >
              <ProfileGlyph kind={profile.kind} className="size-3.5" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Full credit section for the About page. */
export function AuthorSpotlight() {
  return (
    <Section aria-labelledby="built-by-title">
      <Container>
        <Reveal className="panel relative overflow-hidden p-8 sm:p-10">
          <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-primary-soft blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-14">
            <div>
              <p className="type-eyebrow mb-4">Designed &amp; engineered by</p>
              <h2 id="built-by-title" className="type-h2">
                {author.name}
              </h2>
              <p className="mt-2 text-sm font-medium text-primary-text">{author.role}</p>
              <p className="type-lead mt-5 max-w-xl">{authorCreditSentence(`${siteConfig.name} — the product and this website —`)}</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {author.profiles.map((profile) => (
                <li key={profile.kind}>
                  <a
                    href={profile.href}
                    target="_blank"
                    rel={authorLinkRel(profile.kind)}
                    aria-label={authorLinkLabel(profile)}
                    className="group flex items-center gap-3.5 rounded-[var(--radius-md)] border border-line bg-surface/60 px-4 py-3.5 transition-colors hover:border-line-strong hover:bg-surface-hover"
                  >
                    <span aria-hidden className="inline-flex size-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-primary-soft text-primary-text ring-1 ring-primary/25">
                      <ProfileGlyph kind={profile.kind} className="size-[1.1rem]" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-fg">{profile.label}</span>
                      <span className="block truncate text-xs text-fg-3">{profile.handle}</span>
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="ml-auto size-4 shrink-0 text-fg-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary-text"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
