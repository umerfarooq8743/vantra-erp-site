import { test } from "node:test";
import assert from "node:assert/strict";
import {
  author,
  authorCreditSentence,
  authorLinkLabel,
  authorLinkRel,
  authorMetadata,
  authorPersonJsonLd,
  buildHumansTxt,
  getAuthorProfile,
} from "../src/data/author.ts";
import { AuthorProfileKind } from "../src/types/author.ts";

const PORTFOLIO = "https://dev-umerfarooq.vercel.app";
const GITHUB = "https://github.com/umerfarooq8743";
const LINKEDIN = "https://www.linkedin.com/in/umerfarooq-dev";

test("profile kinds are the three documented values", () => {
  assert.deepEqual(AuthorProfileKind, { Portfolio: "portfolio", GitHub: "github", LinkedIn: "linkedin" });
});

test("the author has one profile per kind, portfolio first, all on https", () => {
  assert.equal(author.name, "Umer Farooq");
  assert.deepEqual(
    author.profiles.map((p) => p.kind),
    [AuthorProfileKind.Portfolio, AuthorProfileKind.GitHub, AuthorProfileKind.LinkedIn],
  );
  assert.deepEqual(
    author.profiles.map((p) => p.href),
    [PORTFOLIO, GITHUB, LINKEDIN],
  );
  for (const profile of author.profiles) {
    const url = new URL(profile.href);
    assert.equal(url.protocol, "https:", `${profile.label} must use https`);
    assert.ok(profile.href.includes(profile.handle), `${profile.label} handle must appear in its URL`);
    assert.ok(!profile.href.endsWith("/"), `${profile.label} URL has no trailing slash`);
    assert.ok(profile.label.length > 0);
  }
});

test("getAuthorProfile finds each kind and fails loudly for an unknown one", () => {
  assert.equal(getAuthorProfile(AuthorProfileKind.Portfolio).href, PORTFOLIO);
  assert.equal(getAuthorProfile(AuthorProfileKind.GitHub).href, GITHUB);
  assert.equal(getAuthorProfile(AuthorProfileKind.LinkedIn).href, LINKEDIN);
  assert.throws(
    () => getAuthorProfile("twitter" as AuthorProfileKind),
    { message: 'Author profile "twitter" is not configured in src/data/author.ts.' },
  );
});

test("link rel marks the portfolio as the author and keeps every link noopener", () => {
  assert.equal(authorLinkRel(AuthorProfileKind.Portfolio), "author noopener");
  assert.equal(authorLinkRel(AuthorProfileKind.GitHub), "noopener noreferrer");
  assert.equal(authorLinkRel(AuthorProfileKind.LinkedIn), "noopener noreferrer");
});

test("icon links get descriptive accessible names", () => {
  assert.equal(authorLinkLabel(getAuthorProfile(AuthorProfileKind.Portfolio)), "Umer Farooq’s portfolio (opens in a new tab)");
  assert.equal(authorLinkLabel(getAuthorProfile(AuthorProfileKind.GitHub)), "Umer Farooq on GitHub (opens in a new tab)");
  assert.equal(authorLinkLabel(getAuthorProfile(AuthorProfileKind.LinkedIn)), "Umer Farooq on LinkedIn (opens in a new tab)");
});

test("credit sentence agrees with singular and plural subjects and trims input", () => {
  assert.equal(
    authorCreditSentence("  Vantra ERP  "),
    "Vantra ERP is designed and built end to end by Umer Farooq, a full-stack software engineer who builds business platforms, integrations and AI features.",
  );
  assert.equal(
    authorCreditSentence("The product and this website", { plural: true }),
    "The product and this website are designed and built end to end by Umer Farooq, a full-stack software engineer who builds business platforms, integrations and AI features.",
  );
  assert.equal(authorCreditSentence("X", { plural: false }).startsWith("X is "), true);
});

test("metadata credits the author without touching the publisher", () => {
  assert.deepEqual(authorMetadata(), { authors: [{ name: "Umer Farooq", url: PORTFOLIO }], creator: "Umer Farooq" });
  assert.equal("publisher" in authorMetadata(), false);
});

test("JSON-LD person links the portfolio and lists only the networks in sameAs", () => {
  assert.deepEqual(authorPersonJsonLd(), {
    "@type": "Person",
    "@id": `${PORTFOLIO}/#person`,
    name: "Umer Farooq",
    jobTitle: "Full-stack software engineer",
    url: PORTFOLIO,
    sameAs: [GITHUB, LINKEDIN],
  });
});

test("humans.txt lists the team and the site", () => {
  assert.equal(
    buildHumansTxt({ site: "Vantra ERP", stack: ["Next.js", "TypeScript"] }),
    [
      "/* TEAM */",
      "Designer & developer: Umer Farooq",
      "Role: Full-stack software engineer",
      `Portfolio: ${PORTFOLIO}`,
      `GitHub: ${GITHUB}`,
      `LinkedIn: ${LINKEDIN}`,
      "",
      "/* SITE */",
      "Site: Vantra ERP",
      "Built with: Next.js, TypeScript",
      "",
    ].join("\n"),
  );
});
