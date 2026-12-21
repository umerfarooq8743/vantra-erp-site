import type { JourneyStep, Workflow } from "@/types/product";

// Posting effects follow DOCUMENTATION.md §8.2–§8.7 (2026-11-09).
export const workflows: Workflow[] = [
  {
    id: "purchase",
    name: "Purchase",
    summary: "From ordering goods to paying the vendor.",
    journal: { debit: ["Inventory (net)", "Input Tax (tax)"], credit: ["Accounts Payable (grand total, vendor)"] },
    steps: [
      { id: "po", label: "Purchase Order", document: "PO-", description: "Record what you plan to buy. An open order can still be edited and has no stock or accounting effect.", effects: ["Order is open", "No stock or journal yet"] },
      { id: "pi", label: "Purchase Invoice", document: "PI-", description: "Convert the order into a draft invoice, check quantities and costs against the supplier bill, then post it. The order closes.", effects: ["Draft → posted", "Order closed (reopens if the invoice is voided)"] },
      { id: "receive", label: "Stock Received", description: "Posting receives stock into the chosen warehouse at the net unit cost, after discounts.", effects: ["On-hand quantity rises in that warehouse", "Stock movement recorded against PI-"] },
      { id: "avg", label: "Average Cost Updated", description: "The product’s moving-average cost is re-calculated: (on hand × average + received × cost) ÷ new quantity.", effects: ["products.avgCost re-averaged", "Later sales use the new average"] },
      { id: "journal", label: "Accounting Journal Created", description: "The posting rule writes one balanced journal for the invoice.", effects: ["Inventory and Input Tax debited", "Accounts Payable credited for the vendor"], journal: { debit: ["Inventory (net)", "Input Tax (tax)"], credit: ["Accounts Payable (grand total)"] } },
      { id: "pv", label: "Vendor Payment", document: "PV-", description: "Pay against the invoice or on account. Overpayment of an invoice is blocked.", effects: ["Invoice balance reduced"], journal: { debit: ["Accounts Payable"], credit: ["Cash or Bank"] } },
    ],
  },
  {
    id: "sales",
    name: "Sales",
    summary: "From a customer’s order to their payment.",
    journal: { debit: ["Accounts Receivable (grand total, customer)", "Cost of Goods Sold (cost)"], credit: ["Sales (net)", "Sales Tax Payable (tax)", "Inventory (cost)"] },
    steps: [
      { id: "so", label: "Sales Order", document: "SO-", description: "Capture what the customer wants. Open orders can be edited and have no effect yet.", effects: ["Order is open", "No stock or journal yet"] },
      { id: "si", label: "Sales Invoice", document: "SI-", description: "Convert into an invoice. The due date fills from the customer’s credit days, the balance is shown, and a warning appears over the credit limit.", effects: ["Draft → posted", "Order closed"] },
      { id: "issue", label: "Stock Deducted", description: "Posting issues stock from the warehouse. If stock would go negative, the whole transaction is rolled back.", effects: ["On-hand quantity falls", "Negative stock blocked"] },
      { id: "cogs", label: "Cost of Goods Sold Calculated", description: "Each line is costed at the product’s current average cost, and that cost is stored on the line.", effects: ["Line cost stored at posting", "Invoice profitability becomes traceable"] },
      { id: "journal", label: "Accounting Journal Created", description: "The posting rule writes one balanced journal for revenue, tax, receivable and cost.", effects: ["Revenue, tax and receivable recorded", "Cost of goods sold recorded"], journal: { debit: ["Accounts Receivable (grand total)", "Cost of Goods Sold (cost)"], credit: ["Sales (net)", "Sales Tax Payable (tax)", "Inventory (cost)"] } },
      { id: "rv", label: "Customer Receipt", document: "RV-", description: "Record the receipt against the invoice or on account. Overpayment of an invoice is blocked.", effects: ["Invoice balance reduced"], journal: { debit: ["Cash or Bank"], credit: ["Accounts Receivable"] } },
    ],
  },
  {
    id: "returns",
    name: "Returns",
    summary: "Sale and purchase returns, priced from the original invoice.",
    steps: [
      { id: "sr", label: "Sale Return", document: "SR-", description: "Raised from the invoice. Price, discount and tax come from the invoice on the server, and returns cannot exceed the invoiced quantity.", effects: ["Stock comes back into inventory", "Uses the original invoice’s cost", "Sales and tax reversed proportionally"], journal: { debit: ["Sales Returns (net)", "Sales Tax Payable (tax)", "Inventory (cost)"], credit: ["Accounts Receivable (grand total)", "Cost of Goods Sold (cost)"] } },
      { id: "pr", label: "Purchase Return", document: "PR-", description: "Stock leaves at the current average cost. Any difference to the vendor price is booked to Inventory Adjustments, so Inventory always equals the stock valuation.", effects: ["Stock reduced at average cost", "Average-cost difference accounted for"], journal: { debit: ["Accounts Payable (grand total)", "Inventory Adjustments, if price < average"], credit: ["Inventory (average cost)", "Input Tax", "Inventory Adjustments, if price > average"] } },
      { id: "without", label: "Return without an invoice", description: "Priced by hand, so it needs a separate permission held by owners and managers by default. Others are refused.", effects: ["Permission sales/purchases.returnWithoutInvoice", "Refused (403) for other roles"] },
    ],
  },
  {
    id: "pos",
    name: "Point of Sale",
    summary: "A counter sale, from warehouse to printed receipt.",
    journal: { debit: ["Cash or Bank (receipt)", "Cost of Goods Sold"], credit: ["Sales", "Sales Tax Payable", "Inventory"] },
    steps: [
      { id: "wh", label: "Select Warehouse", description: "Choose the warehouse once; the choice is remembered.", effects: ["Products show on-hand for that warehouse"] },
      { id: "search", label: "Search Products", description: "Search by name or code, or scan; the grid shows each product’s on-hand stock.", effects: ["Grid of up to 120 items"] },
      { id: "add", label: "Add Items", description: "Build the cart and adjust quantities.", effects: ["Totals and tax update live"] },
      { id: "checkout", label: "Checkout", description: "Take payment. Walk-in sales must be paid in full; change is returned.", effects: ["One database transaction"] },
      { id: "posted", label: "Posted Invoice", document: "SI-", description: "The checkout creates a posted sale invoice: stock issued at average cost and the journal written.", effects: ["Stock issued", "Revenue, tax and COGS journalised"] },
      { id: "receipt", label: "Receipt", document: "RV-", description: "If money was taken, a receipt is created in the same transaction.", effects: ["Cash or Bank debited"] },
      { id: "print", label: "Thermal Printing", description: "Print the receipt at 58 or 80 mm with the company’s receipt header and footer.", effects: ["Receipt width from Company Settings"] },
    ],
  },
];

/** How the software onboards a business, from DOCUMENTATION.md §5 and §8.1. */
export const journey: JourneyStep[] = [
  { title: "Account setup", description: "The business owner creates an account in the software and is signed in automatically." },
  { title: "Create a company", description: "One account can create and run several companies. The creator becomes the company’s Owner." },
  { title: "Chart of accounts initialised", description: "An 18-account chart with groups is seeded in the same transaction." },
  { title: "Main Warehouse created", description: "A first warehouse is ready for stock straight away." },
  { title: "Walk-in Customer created", description: "Counter sales have a customer from day one." },
  { title: "Default roles initialised", description: "Owner, Manager, Accountant, Cashier and Storekeeper." },
  { title: "Configure company settings", description: "Logo, address, tax numbers, bank details, printing, numbering and timezone." },
  { title: "Add products, customers and vendors", description: "Plus warehouses, categories, brands and the other setup lists." },
  { title: "Invite team members", description: "By email with a role; single-use links valid for 72 hours." },
  { title: "Begin business operations", description: "Purchase, sell, receive payments and read the reports." },
];

export const lifecycleRules = [
  { state: "Draft", appliesTo: "Invoices, returns, adjustments, transfers", edit: true, remove: true, effect: "None" },
  { state: "Open", appliesTo: "Orders", edit: true, remove: true, effect: "None" },
  { state: "Posted", appliesTo: "Invoices, returns, adjustments, transfers", edit: false, remove: false, effect: "Stock and journal created (void instead of delete)" },
  { state: "Void", appliesTo: "Posted documents", edit: false, remove: false, effect: "Stock restored; movements and journal marked void" },
  { state: "Closed", appliesTo: "Converted orders", edit: false, remove: false, effect: "Reopened if the invoice is voided" },
] as const;

export const documentPrefixes = [
  { prefix: "SO", name: "Sale order" },
  { prefix: "SI", name: "Sale invoice" },
  { prefix: "SR", name: "Sale return" },
  { prefix: "PO", name: "Purchase order" },
  { prefix: "PI", name: "Purchase invoice" },
  { prefix: "PR", name: "Purchase return" },
  { prefix: "ADJ", name: "Stock adjustment" },
  { prefix: "TRF", name: "Stock transfer" },
  { prefix: "RV", name: "Receipt" },
  { prefix: "PV", name: "Payment" },
  { prefix: "JV", name: "Journal" },
  { prefix: "C / V / P", name: "Customer, vendor and product codes" },
];
