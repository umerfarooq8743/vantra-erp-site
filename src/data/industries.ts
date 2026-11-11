import { Container, ShoppingBag, Truck } from "lucide-react";
import type { Industry } from "@/types/product";

// Only the industries named in the documentation: retail, wholesale, distribution.
export const industries: Industry[] = [
  {
    id: "retail",
    name: "Retail",
    icon: ShoppingBag,
    summary: "Shops and counters that sell to walk-in customers every day.",
    scenario: "A busy counter needs a fast checkout that still issues stock correctly and puts the takings in the right cash or bank account.",
    dayToDay: ["POS with search, scan and on-hand stock", "Fast one-step checkout with change due", "Customer receipts for account customers", "Inventory updated by every sale", "Sales tracking by product and category", "POS daily summary and cash & bank reports"],
    modules: ["POS", "Inventory", "Sales", "Reports"],
    preview: "pos",
  },
  {
    id: "wholesale",
    name: "Wholesale",
    icon: Container,
    summary: "Traders who buy in bulk and sell on credit to other businesses.",
    scenario: "Large purchases and credit sales need cost, credit and margin to stay in view on every invoice.",
    dayToDay: ["Bulk purchasing with purchase orders", "Sales orders converted into invoices", "Vendor balances and payables aging", "Customer credit days, limits and receivables aging", "Inventory valuation at moving-average cost", "Profitability by invoice and by product"],
    modules: ["Purchases", "Sales", "Accounts", "Reports"],
    preview: "reports",
    initial: "receivables-aging",
  },
  {
    id: "distribution",
    name: "Distribution",
    icon: Truck,
    summary: "Businesses moving goods across warehouses to many customers.",
    scenario: "Goods move between locations every day, so each warehouse’s stock and every movement has to be on record.",
    dayToDay: ["Warehouse management, stock per location", "Stock transfers at cost", "Purchase operations and receiving", "Inventory movements on the stock card", "Vendor payments", "Multi-company management under one sign-in"],
    modules: ["Inventory", "Purchases", "Accounts", "Administration"],
    preview: "inventory",
    initial: "city",
  },
];
