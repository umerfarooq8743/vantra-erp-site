import { ChartColumn, FileText, Landmark, Settings, Store, Truck, Warehouse } from "lucide-react";
import type { ProductModule } from "@/types/product";

// Source: DOCUMENTATION.md §1, §8 and §11 (2026-11-09).
export const modules: ProductModule[] = [
  {
    id: "sales",
    name: "Sales Management",
    icon: FileText,
    tone: "primary",
    tagline: "From the first order to the customer’s receipt.",
    description:
      "Sale orders convert into sale invoices. Posting an invoice issues stock at average cost, records revenue, sales tax and the receivable, and books the cost of goods sold. Receipts settle invoices, and returns are raised from the invoice they belong to.",
    capabilities: [
      "Sales orders, sales invoices and sales returns",
      "Customer receipts, against an invoice or on account",
      "Customer balances, credit limits and credit days",
      "Due date filled from the customer’s credit days",
      "Order → invoice conversion; invoice → return conversion",
      "Payment settlement with overpayment blocked",
    ],
    benefit: "Every posted sale updates stock, the customer’s balance and the books at once.",
    workflow: ["Sales order", "Sales invoice", "Stock issued", "Customer receipt"],
    preview: "sales-list",
    screens: ["/app/sales/orders", "/app/sales/invoices", "/app/sales/returns", "/app/sales/receipts"],
  },
  {
    id: "purchases",
    name: "Purchase Management",
    icon: Truck,
    tone: "accent",
    tagline: "Buy, receive and pay with one trail.",
    description:
      "Purchase orders convert into purchase invoices. Posting receives stock at the net unit cost, re-averages the product cost and books Inventory and Input Tax against Accounts Payable. Vendor payments reduce the payable.",
    capabilities: [
      "Purchase orders, purchase invoices and purchase returns",
      "Vendor payments, against an invoice or on account",
      "Vendor balances and payables aging",
      "Order → invoice conversion",
      "Stock receiving into the chosen warehouse",
      "Average-cost recalculation on every receipt",
    ],
    benefit: "What you buy arrives in stock at the right cost, with the payable already recorded.",
    workflow: ["Purchase order", "Purchase invoice", "Stock received", "Vendor payment"],
    preview: "purchase-invoice",
    screens: ["/app/purchases/orders", "/app/purchases/invoices", "/app/purchases/returns", "/app/purchases/payments"],
  },
  {
    id: "inventory",
    name: "Inventory Management",
    icon: Warehouse,
    tone: "success",
    tagline: "Every unit, in every warehouse, with its cost.",
    description:
      "Stock lives in an immutable ledger of movements plus an on-hand balance per product and warehouse, updated in the same database transaction as the document.",
    capabilities: [
      "Warehouse stock per product × warehouse",
      "Stock adjustments, booked to Inventory Adjustments",
      "Warehouse transfers at cost, with no journal",
      "Stock card with running balance; stock movements kept on void",
      "Inventory valuation and moving-average costing",
      "Low-stock reporting and negative-stock prevention",
    ],
    benefit: "Know what you hold, where it is and what it cost, without a separate stock register.",
    workflow: ["Receive", "Transfer / adjust", "Issue", "Stock card"],
    preview: "inventory",
    screens: ["/app/inventory/stock", "/app/inventory/adjustments", "/app/inventory/transfers", "/app/inventory/stock/:productId"],
  },
  {
    id: "pos",
    name: "Point of Sale",
    icon: Store,
    tone: "success",
    tagline: "A fast counter that still keeps the books.",
    description:
      "Choose the warehouse once, search or scan products into the cart with their on-hand stock, and check out. One transaction creates a posted sale invoice and the receipt, returns change and prints a thermal receipt.",
    capabilities: [
      "Product search and scan-oriented selection",
      "Warehouse selection, remembered between sessions",
      "On-hand stock visible on every product",
      "One-step checkout: posted sale invoice + receipt",
      "Walk-in sales paid in full; change returned",
      "58 mm and 80 mm thermal receipt printing",
    ],
    benefit: "Counter sales are real invoices: stock, cash and revenue are right the moment the customer pays.",
    workflow: ["Select warehouse", "Add items", "Checkout", "Print receipt"],
    preview: "pos",
    screens: ["/app/pos"],
  },
  {
    id: "accounting",
    name: "Accounting",
    icon: Landmark,
    tone: "accent",
    tagline: "Every posted transaction creates the appropriate accounting entries automatically.",
    description:
      "Each posted document creates one balanced journal through a posting-rules table. Every company gets a seeded chart of accounts, manual journal vouchers cover everything else, and ledgers and the trial balance read straight from the journals.",
    capabilities: [
      "Chart of accounts (18 accounts with groups, seeded per company)",
      "Automatic double-entry journals and manual journals",
      "Account ledgers and customer / vendor (party) ledgers",
      "Trial balance; cash and bank accounts",
      "Accounts receivable and accounts payable",
      "Cost of goods sold, sales tax and input tax",
    ],
    benefit: "The books are always current, and every entry links back to the document that created it.",
    workflow: ["Document posted", "Posting rule", "Balanced journal", "Ledgers & trial balance"],
    preview: "accounting",
    screens: ["/app/accounts/chart", "/app/accounts/journals", "/app/accounts/ledger", "/app/accounts/trial-balance"],
  },
  {
    id: "reports",
    name: "Reports & Analytics",
    icon: ChartColumn,
    tone: "primary",
    tagline: "20 reports from one engine.",
    description:
      "One report engine and one viewer. Each report declares its own filters, columns, totals and chart, can be printed on the company letterhead and exported to CSV.",
    capabilities: [
      "8 sales, 5 purchase, 3 inventory and 4 financial reports",
      "Date range, party, product and warehouse filters",
      "Totals, charts and drill-down links",
      "Profit & Loss, Balance Sheet, Cash & bank, Tax summary",
      "CSV export and letterhead printing",
      "Missing dates default to the company’s business day",
    ],
    benefit: "Answers come from the same records the business runs on, not from a copy.",
    workflow: ["Choose report", "Set filters", "Review totals & chart", "Export or print"],
    preview: "reports",
    screens: ["/app/reports", "/app/reports/:key"],
  },
  {
    id: "administration",
    name: "Setup & Administration",
    icon: Settings,
    tone: "warning",
    tagline: "Your company, your lists, your team, your rules.",
    description:
      "Setup holds the master lists every document uses. Administration holds the company profile, printing, numbering and business settings, users and invitations, roles and permissions, and the activity log.",
    capabilities: [
      "Customers, vendors, products, warehouses and brokers",
      "Product, customer and vendor categories; brands; product class / origins; bardana types",
      "Company profile, printing settings and numbering settings",
      "Business timezone and user preferences",
      "User invitations, custom roles and permission management",
      "Activity logs with field-level changes",
    ],
    benefit: "Staff see only what their role allows, and every change leaves a trail.",
    workflow: ["Configure company", "Add setup lists", "Invite users", "Assign roles"],
    preview: "setup",
    screens: ["/app/setup/*", "/app/admin/company", "/app/admin/users", "/app/admin/roles", "/app/admin/activity"],
  },
];

export function getModule(id: string): ProductModule | undefined {
  return modules.find((module) => module.id === id);
}
