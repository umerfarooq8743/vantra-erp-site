// What this website is, said once and reused everywhere it needs saying
// (notice bar, hero, contact, FAQ, buttons). Relative imports keep it runnable under `node --test`.
import { author } from "./author.ts";

/** Same as siteConfig.name; repeated here because site-config uses path aliases that `node --test` can't resolve. */
const PRODUCT = "Vantra ERP";

export const CONTACT_HREF = "/#contact";

export const showcaseNotice = {
  label: "Showcase",
  /** One line for the bar at the top of every page. */
  short: `This is a showcase landing page for ${PRODUCT} — explore every module, page and screen freely. No sign-up or login needed.`,
  /** Shorter line for small screens. */
  compact: "A showcase — explore freely, no login needed.",
  /** One line under the hero actions. */
  hero: "A showcase of the software — explore freely, no sign-up or login needed.",
  body: `This website is a showcase of ${PRODUCT}, software built by ${author.name}, to give you a clear idea of what it does: explore the modules, pages and screens in as much detail as you like — there is nothing to sign up for or log in to. If you want software like this for your business, get in touch.`,
  cta: { label: "Get software like this", href: CONTACT_HREF },
} as const;
