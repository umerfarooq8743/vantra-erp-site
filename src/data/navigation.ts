export type NavItem = { label: string; href: string; section?: string; description?: string };

/** Main navigation: anchors into the homepage story, so they work from every page. */
export const mainNav: NavItem[] = [
  { label: "Product", href: "/#product", section: "product", description: "Tour 24 recreated ERP screens" },
  { label: "Features", href: "/#features", section: "features", description: "Twenty capabilities in one system" },
  { label: "Modules", href: "/#modules", section: "modules", description: "Sales, purchases, stock, POS, accounts" },
  { label: "Industries", href: "/#industries", section: "industries", description: "Retail, wholesale and distribution" },
  { label: "Technology", href: "/#technology", section: "technology", description: "Architecture and stack" },
  { label: "FAQ", href: "/#faq", section: "faq", description: "Twenty answers from the documentation" },
  { label: "Contact", href: "/#contact", section: "contact", description: "Get software like this built" },
];

/** Section ids the navbar highlights while scrolling the homepage. */
export const trackedSections = mainNav.flatMap((item) => (item.section ? [item.section] : []));

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Product",
    items: [
      { label: "Features in depth", href: "/features" },
      { label: "Modules in depth", href: "/modules" },
      { label: "Workflows", href: "/workflows" },
      { label: "Reports", href: "/reports" },
    ],
  },
  {
    title: "Trust",
    items: [
      { label: "Security & access", href: "/security" },
      { label: "Technology", href: "/technology" },
      { label: "About", href: "/about" },
    ],
  },
  {
    title: "Get in touch",
    items: [
      { label: "Get software like this", href: "/contact" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];
