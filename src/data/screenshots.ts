import type { PreviewKey } from "@/types/product";

export const screenCategories = ["Dashboard", "Sales", "Purchases", "Inventory", "POS", "Accounting", "Reports", "Administration"] as const;
export type ScreenCategory = (typeof screenCategories)[number];

export type Screen = {
  id: string;
  title: string;
  category: ScreenCategory;
  description: string;
  preview: PreviewKey;
  /** Opens the preview on a specific tab, report or filter. */
  initial?: string;
};

/** 24 recreated Vantra ERP screens. All are interactive and use synthetic demo data. */
export const screens: Screen[] = [
  { id: "dashboard", title: "Main dashboard", category: "Dashboard", description: "KPIs, 14-day sales and purchases, top products, recent documents and activity; switch company.", preview: "dashboard" },
  { id: "sales-list", title: "Sale invoice list", category: "Sales", description: "Search, status filters, payment status, paging and row actions that follow the document rules.", preview: "sales-list" },
  { id: "sales-invoice", title: "Sale invoice form", category: "Sales", description: "Customer, credit days, credit-limit warning, lines with discount and tax; post to see stock and journal.", preview: "sales-invoice" },
  { id: "purchase-invoice", title: "Purchase invoice", category: "Purchases", description: "Vendor, warehouse, editable quantities and costs; posting receives stock and re-averages cost.", preview: "purchase-invoice" },
  { id: "inventory", title: "Inventory overview", category: "Inventory", description: "Stock on hand, average cost and value per product, with warehouse and status filters.", preview: "inventory" },
  { id: "setup", title: "Product management", category: "Inventory", description: "Products and every setup list: customers, vendors, warehouses, categories, brands, bardana types, brokers.", preview: "setup" },
  { id: "warehouse-stock", title: "Warehouse stock", category: "Inventory", description: "The stock list filtered to one warehouse: quantities and value held at the City Store.", preview: "inventory", initial: "city" },
  { id: "stock-card", title: "Stock card", category: "Inventory", description: "Every movement of a product, transfers in and out, with a running balance.", preview: "stock-card" },
  { id: "pos", title: "POS checkout", category: "POS", description: "Product grid, search, cart, payment dialog with change due and a one-step posted sale.", preview: "pos" },
  { id: "chart-of-accounts", title: "Chart of accounts", category: "Accounting", description: "Grouped accounts with system accounts and balances (debit / credit).", preview: "accounting", initial: "chart" },
  { id: "journals", title: "Journal entries", category: "Accounting", description: "Journals created by posting rules, each linked to its source document; debits equal credits.", preview: "accounting", initial: "journals" },
  { id: "trial-balance", title: "Trial balance", category: "Accounting", description: "Every account’s debit or credit balance, totalling to a difference of zero.", preview: "accounting", initial: "trial" },
  { id: "customer-ledger", title: "Customer ledger", category: "Accounting", description: "Opening, invoices, receipts and returns with a running balance for one customer.", preview: "ledger", initial: "customer" },
  { id: "vendor-ledger", title: "Vendor ledger", category: "Accounting", description: "Purchase invoices, payments and returns with a running balance for one vendor.", preview: "ledger", initial: "vendor" },
  { id: "profit-loss", title: "Profit & Loss", category: "Reports", description: "Sales less returns, cost of goods sold and expenses, down to net profit.", preview: "reports", initial: "profit-loss" },
  { id: "balance-sheet", title: "Balance Sheet", category: "Reports", description: "Assets against liabilities and equity, including profit for the period.", preview: "reports", initial: "balance-sheet" },
  { id: "receivables-aging", title: "Receivables aging", category: "Reports", description: "What each customer owes, by how overdue it is.", preview: "reports", initial: "receivables-aging" },
  { id: "payables-aging", title: "Payables aging", category: "Reports", description: "What the business owes each vendor, by age.", preview: "reports", initial: "payables-aging" },
  { id: "stock-valuation", title: "Stock valuation", category: "Reports", description: "Quantity × average cost per product, by warehouse; equals the Inventory account.", preview: "reports", initial: "stock-valuation" },
  { id: "settings", title: "Company settings", category: "Administration", description: "Profile, tax and bank details, printing with live previews, numbering and timezone.", preview: "settings" },
  { id: "users", title: "User management", category: "Administration", description: "Members, roles, status, invitations by email and the last-owner rule.", preview: "team", initial: "members" },
  { id: "roles", title: "Role & permission matrix", category: "Administration", description: "Module × action matrix for each role; granting an action also grants view.", preview: "team", initial: "roles" },
  { id: "activity", title: "Activity log", category: "Administration", description: "Who changed what and when, filtered by record type, with field-level changes.", preview: "activity" },
  { id: "invoice-print", title: "Invoice print preview", category: "Sales", description: "The invoice on the company letterhead, with title, bank details and print.", preview: "invoice-print" },
];
