/**
 * Author credit model, shared by the footer, the About page, page metadata,
 * structured data and /humans.txt. The values live in `src/data/author.ts`.
 */

/**
 * Kinds of author profile.
 *
 * A const object plus a matching union type: it reads and narrows like an enum,
 * but it is erasable TypeScript, so the module also runs under Node's type
 * stripping in `npm test`.
 */
export const AuthorProfileKind = {
  Portfolio: "portfolio",
  GitHub: "github",
  LinkedIn: "linkedin",
} as const;

export type AuthorProfileKind = (typeof AuthorProfileKind)[keyof typeof AuthorProfileKind];

export interface AuthorProfile {
  readonly kind: AuthorProfileKind;
  /** Network name shown to visitors, e.g. "GitHub". */
  readonly label: string;
  /** Username or host, shown under the label. */
  readonly handle: string;
  /** Absolute https URL. */
  readonly href: string;
}

export interface Author {
  readonly name: string;
  readonly role: string;
  /** Completes "…a full-stack software engineer who …". */
  readonly focus: string;
  /** Display order. The portfolio comes first. */
  readonly profiles: readonly AuthorProfile[];
}
