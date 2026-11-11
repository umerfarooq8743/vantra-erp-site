"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { PreviewKey } from "@/types/product";

/**
 * Placeholder about as tall as a real screen, so the page does not grow
 * (and push anchored sections down) when a preview loads while scrolling past.
 */
function Skeleton({ tall = false }: { tall?: boolean }) {
  return (
    <div
      className={`overflow-hidden rounded-[var(--radius-xl)] border border-line-strong bg-bg ${tall ? "min-h-[50rem]" : "min-h-[36rem]"}`}
      role="status"
      aria-busy="true"
      aria-label="Loading product preview"
    >
      <div className="h-10 border-b border-line bg-bg-deep" />
      <div className="grid gap-3 p-5">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-16 animate-pulse rounded-md bg-surface" />
          ))}
        </div>
        <div className="h-56 animate-pulse rounded-md bg-surface" />
      </div>
    </div>
  );
}

const loading = () => <Skeleton />;

/** Props every preview accepts: `initial` opens a specific view (a tab, report or filter). */
export type PreviewProps = { initial?: string };

/** Each preview is its own chunk, loaded only when it is shown. */
export const previews: Record<PreviewKey, ComponentType<PreviewProps>> = {
  dashboard: dynamic(() => import("./dashboard-preview").then((m) => m.DashboardPreview), { loading }),
  pos: dynamic(() => import("./pos-preview").then((m) => m.PosPreview), { loading }),
  "sales-list": dynamic(() => import("./sales-list-preview").then((m) => m.SalesListPreview), { loading }),
  "sales-invoice": dynamic(() => import("./sales-invoice-preview").then((m) => m.SalesInvoicePreview), { loading }),
  "purchase-invoice": dynamic(() => import("./purchase-preview").then((m) => m.PurchasePreview), { loading }),
  inventory: dynamic(() => import("./inventory-preview").then((m) => m.InventoryPreview), { loading }),
  "stock-card": dynamic(() => import("./stock-card-screen").then((m) => m.StockCardScreen), { loading }),
  setup: dynamic(() => import("./setup-preview").then((m) => m.SetupPreview), { loading }),
  accounting: dynamic(() => import("./accounting-preview").then((m) => m.AccountingPreview), { loading }),
  ledger: dynamic(() => import("./ledger-preview").then((m) => m.LedgerPreview), { loading }),
  reports: dynamic(() => import("./report-preview").then((m) => m.ReportPreview), { loading }),
  settings: dynamic(() => import("./settings-preview").then((m) => m.SettingsPreview), { loading }),
  team: dynamic(() => import("./team-preview").then((m) => m.TeamPreview), { loading }),
  activity: dynamic(() => import("./activity-preview").then((m) => m.ActivityPreview), { loading }),
  "invoice-print": dynamic(() => import("./invoice-print-preview").then((m) => m.InvoicePrintPreview), { loading }),
};

export { Skeleton as PreviewSkeleton };
