import type { LucideIcon } from "lucide-react";

export type PreviewKey =
  | "dashboard"
  | "sales-list"
  | "setup"
  | "ledger"
  | "stock-card"
  | "invoice-print"
  | "pos"
  | "sales-invoice"
  | "purchase-invoice"
  | "inventory"
  | "accounting"
  | "reports"
  | "settings"
  | "team"
  | "activity";

export type FeatureVisualKey =
  | "companies"
  | "sales"
  | "purchases"
  | "inventory"
  | "warehouses"
  | "pos"
  | "journal"
  | "reports"
  | "customer"
  | "vendor"
  | "product"
  | "permissions"
  | "activity"
  | "settings"
  | "numbering"
  | "invite"
  | "recovery"
  | "search"
  | "printing"
  | "csv";

export type Feature = {
  id: string;
  category: "Operations" | "Finance" | "Control" | "Platform";
  title: string;
  summary: string;
  detail: string;
  benefit: string;
  icon: LucideIcon;
  tone: Tone;
  visual: FeatureVisualKey;
};

export type Tone = "primary" | "accent" | "success" | "warning" | "danger";

export type ProductModule = {
  id: string;
  name: string;
  icon: LucideIcon;
  tone: Tone;
  tagline: string;
  description: string;
  capabilities: string[];
  benefit: string;
  workflow: string[];
  preview: PreviewKey;
  screens: string[];
};

export type JournalEffect = { debit: string[]; credit: string[] };

export type WorkflowStep = {
  id: string;
  label: string;
  document?: string;
  description: string;
  effects: string[];
  journal?: JournalEffect;
};

export type Workflow = {
  id: string;
  name: string;
  summary: string;
  steps: WorkflowStep[];
  /** Documented financial effect of the whole cycle. */
  journal?: JournalEffect;
};

export type JourneyStep = { title: string; description: string };

export type ReportGroup = {
  id: string;
  name: string;
  icon: LucideIcon;
  reports: { name: string; description: string }[];
};

export type Industry = {
  id: string;
  name: string;
  icon: LucideIcon;
  summary: string;
  scenario: string;
  dayToDay: string[];
  modules: string[];
  preview: PreviewKey;
  initial?: string;
};

export type Benefit = { title: string; description: string; icon: LucideIcon };

export type ComparisonRow = { category: string; disconnected: string; connected: string };

export type FaqItem = { question: string; answer: string };

export type TechItem = { name: string; version?: string; role: string; layer: "Frontend" | "Backend" | "Database" | "Security" | "Communication" | "Testing" };

export type Scenario = {
  id: string;
  title: string;
  setting: string;
  steps: string[];
  outcome: string;
  modules: string[];
};

/** Verified customer testimonial. Empty until real, approved quotes are supplied. */
export type Testimonial = { quote: string; name: string; role: string; company: string; approved: true };
