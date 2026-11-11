import type { Testimonial } from "@/types/product";

/**
 * Verified customer testimonials. Intentionally empty: none have been supplied.
 * Add only real, approved quotes. The section switches to showing them
 * automatically when this list is not empty.
 */
export const testimonials: Testimonial[] = [];

/** Shown instead of testimonials: what a trading business needs, and how Vantra ERP answers it. */
export const businessNeeds = [
  { need: "One version of the truth", answer: "Sales, purchases, stock and the books read and write the same records." },
  { need: "Stock that matches the shelf", answer: "An immutable stock ledger, per warehouse, with negative stock blocked." },
  { need: "Books that keep themselves", answer: "Posting rules write a balanced journal for every trade document." },
  { need: "Credit under control", answer: "Credit days, credit limits, balances and aging for every customer." },
  { need: "Access that fits the job", answer: "Built-in and custom roles, company by company." },
  { need: "A trail behind every change", answer: "Activity history with the user, role, time and field-level changes." },
];
