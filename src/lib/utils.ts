import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Joins class names; later Tailwind utilities win over earlier conflicting ones (e.g. hidden vs inline-flex). */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/** Demo currency formatting. Vantra ERP defaults to PKR (Rs); the currency is configurable per company. */
export function formatMoney(value: number, options: { decimals?: number; symbol?: boolean } = {}): string {
  const { decimals = 0, symbol = true } = options;
  const formatted = Math.abs(value).toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  const sign = value < 0 ? "−" : "";
  return symbol ? `${sign}Rs ${formatted}` : `${sign}${formatted}`;
}

/** Compact amounts for chart labels: 1.2M, 340K. */
export function formatCompact(value: number): string {
  if (Math.abs(value) >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (Math.abs(value) >= 1_000) return `${Math.round(value / 1_000)}K`;
  return String(Math.round(value));
}

export function round2(value: number): number {
  return Math.round(value * 100) / 100;
}
