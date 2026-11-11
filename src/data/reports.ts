import { Landmark, Package, ShoppingCart, Truck } from "lucide-react";
import type { ReportGroup } from "@/types/product";

export const reportGroups: ReportGroup[] = [
  {
    id: "sales",
    name: "Sales",
    icon: ShoppingCart,
    reports: [
      { name: "Sales summary", description: "Invoices, returns and net sales over a period." },
      { name: "Sales by customer", description: "Who buys the most, with totals per customer." },
      { name: "Sales by product", description: "Quantity, revenue, profit and margin per product." },
      { name: "Sales by category", description: "Revenue grouped by product category." },
      { name: "Invoice profitability", description: "Profit on each invoice from its recorded line costs." },
      { name: "POS daily summary", description: "Counter sales per day." },
      { name: "Receivables aging", description: "What customers owe, by how overdue it is." },
      { name: "Customer balances", description: "Outstanding balance per customer." },
    ],
  },
  {
    id: "purchases",
    name: "Purchases",
    icon: Truck,
    reports: [
      { name: "Purchase summary", description: "Purchase invoices, returns and net purchases." },
      { name: "Purchases by vendor", description: "Spend per vendor." },
      { name: "Purchases by product", description: "Quantity and cost bought per product." },
      { name: "Payables aging", description: "What you owe vendors, by age." },
      { name: "Vendor balances", description: "Outstanding balance per vendor." },
    ],
  },
  {
    id: "inventory",
    name: "Inventory",
    icon: Package,
    reports: [
      { name: "Stock valuation", description: "Quantity × average cost per product; reconciles with the Inventory account." },
      { name: "Stock movement", description: "Ins and outs per product over a period." },
      { name: "Low / out of stock", description: "Products at or below the low-stock level, or with none on hand." },
    ],
  },
  {
    id: "financial",
    name: "Financial",
    icon: Landmark,
    reports: [
      { name: "Profit & Loss", description: "Income less cost of goods sold and expenses." },
      { name: "Balance Sheet", description: "Assets, liabilities and equity, always in balance." },
      { name: "Cash & bank summary", description: "Opening, in, out and closing per cash and bank account." },
      { name: "Tax summary", description: "Output tax on sales against input tax on purchases." },
    ],
  },
];

export const reportCapabilities = [
  { title: "Filters", text: "Date range, party, product, warehouse and more, declared per report." },
  { title: "Totals", text: "Every report shows its own totals row." },
  { title: "Charts", text: "Optional chart per report, built from the same rows." },
  { title: "Drill-down", text: "Rows link to the customer, product or document behind them." },
  { title: "CSV export", text: "Download any report as CSV for further analysis." },
  { title: "Print", text: "Print on the company letterhead from Company Settings." },
  { title: "Shareable URLs", text: "Filters live in the URL, so a report can be shared as a link." },
];
