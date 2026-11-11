import { Building2, History, KeyRound, Lock, ShieldCheck, UserPlus } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card, IconTile } from "@/components/ui/card";
import { Reveal } from "@/components/animations/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { LazyPreview } from "@/components/product/lazy-preview";

export const metadata = pageMetadata({
  title: "Security & access control",
  description:
    "How Vantra ERP protects business data: company isolation on every request, role-based permissions checked on the server, HttpOnly cookie sessions, bcrypt passwords and a field-level activity log.",
  path: "/security",
});

const controls = [
  {
    icon: Building2,
    title: "Company isolation",
    points: [
      "The company comes from a request header, never from a request body that could be forged.",
      "Membership is verified on every company-scoped request.",
      "Every query is scoped to the current company; tests use company A’s ids from company B and expect refusal.",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Role-based permissions",
    points: [
      "Permissions use a module.action format, edited in a permission matrix.",
      "Five built-in roles (Owner locked) plus custom roles.",
      "The UI hides what a role cannot do, and module routes check the permission on the server as well.",
      "Returns without an invoice need a separate permission (owner and manager by default).",
    ],
  },
  {
    icon: Lock,
    title: "Sessions",
    points: [
      "JWT session in an HttpOnly, SameSite=Lax cookie (Secure in production): page scripts cannot read it.",
      "8-hour sessions with sliding renewal for active users; idle sessions still expire.",
      "Password changes and resets sign out every other session through a token version.",
    ],
  },
  {
    icon: KeyRound,
    title: "Passwords & recovery",
    points: [
      "Passwords hashed with bcrypt (12 rounds).",
      "Reset links are single use, valid for 60 minutes, and only a hash of the token is stored.",
      "The same answer is given whether or not an email exists, and the owner is told by email when a password changes.",
      "Login and recovery endpoints are rate limited.",
    ],
  },
  {
    icon: UserPlus,
    title: "Invitations",
    points: [
      "Invitations are single-use links valid for 72 hours; resending issues a new link and revokes the old one.",
      "Only an account with the invited email can accept.",
      "Only owners can grant the Owner role, and a company always keeps one active owner.",
    ],
  },
  {
    icon: History,
    title: "Audit trail",
    points: [
      "Writes to documents, payments, masters, roles, members, invitations and settings are logged.",
      "Each entry records the user, role, time, record and field-level before → after values.",
      "Logging never blocks the business action, and each record shows its own history.",
    ],
  },
];

export default function SecurityPage() {
  return (
    <>
      <PageHero
        crumb="Security"
        path="/security"
        eyebrow="Security & access"
        title="Each company’s data stays with that company"
        description="Vantra ERP is multi-company by design, so isolation and access control are part of every request, not an add-on. Here is how the documented system does it."
      />
      <Section aria-labelledby="controls-title">
        <Container>
          <SectionHeading id="controls-title" eyebrow="Controls" title="Six layers of protection" description="Each point below is taken from the product documentation and technical audit." />
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {controls.map((c, i) => (
              <Reveal key={c.title} delay={(i % 3) * 0.05}>
                <Card className="h-full">
                  <IconTile icon={c.icon} />
                  <h3 className="type-h3 mt-4">{c.title}</h3>
                  <ul className="mt-3 space-y-2">
                    {c.points.map((p) => (
                      <li key={p} className="flex gap-2 text-sm leading-relaxed text-fg-2">
                        <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
      <Section aria-labelledby="rbac-title" className="border-y border-line bg-bg-deep/60">
        <Container wide>
          <SectionHeading
            id="rbac-title"
            eyebrow="Roles in practice"
            title="Try the permission matrix and the activity log"
            description="Invite a user, deactivate a member, or switch to Roles & permissions and change what a role can do. Granting any action also grants that module’s view."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 xl:grid-cols-2">
            <LazyPreview preview="team" />
            <LazyPreview preview="activity" />
          </div>
        </Container>
      </Section>
      <TestimonialsSection />
      <Section aria-labelledby="scope-title" className="pt-0 sm:pt-0 lg:pt-0">
        <Container className="max-w-3xl">
          <div className="panel p-6">
            <h2 id="scope-title" className="type-h3">
              What we do not claim
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-fg-2">
              The documentation does not describe any compliance certification, uptime guarantee or hosting arrangement, so none is claimed here. The project’s technical audit
              lists open items, including some authorization checks still to be tightened and in-memory rate limiting for multi-instance setups. Ask us for the current audit
              status during a demonstration.
            </p>
          </div>
        </Container>
      </Section>
      <FinalCtaSection />
    </>
  );
}
