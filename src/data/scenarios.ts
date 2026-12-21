import type { Scenario } from "@/types/product";

/** Illustrative business scenarios showing how the product works, not customer case studies. */
export const scenarios: Scenario[] = [
  {
    id: "retail",
    title: "A retail shop’s working day",
    setting: "A shop sells over the counter all day and needs stock, cash and daily figures to agree.",
    steps: [
      "The cashier opens the POS; the warehouse is remembered from yesterday.",
      "Products are scanned or searched into the cart, each showing on-hand stock.",
      "Checkout creates a posted sale invoice and a cash or bank receipt in one transaction, and shows change due.",
      "An 80 mm receipt prints with the shop’s header and footer.",
      "A regular customer buys on account; the receipt is recorded later against that invoice.",
      "At close, the POS daily summary and Cash & bank summary show the day’s takings.",
    ],
    outcome: "Stock falls by what was sold, cash and bank rise, revenue, tax and cost of goods sold are booked, and the daily reports already include it.",
    modules: ["POS", "Inventory", "Customers", "Reports", "Accounts"],
  },
  {
    id: "wholesale",
    title: "A wholesaler buying in bulk and selling on credit",
    setting: "A trader buys from a few suppliers and sells to shops on 15–30 day credit terms.",
    steps: [
      "A purchase order to the vendor converts into a purchase invoice when the goods arrive.",
      "Posting receives the stock and re-averages each product’s cost.",
      "A sales invoice to a shop fills its due date from the customer’s credit days and warns if the credit limit is exceeded.",
      "Receivables aging shows which customers are overdue and by how much.",
      "Vendor payments are recorded against purchase invoices, reducing the payable.",
      "Stock valuation and sales by product show what is held and which lines earn the margin.",
    ],
    outcome: "Purchases, credit sales and payments stay connected: customer and vendor balances, aging and inventory value all read from the same ledgers.",
    modules: ["Purchases", "Sales", "Inventory", "Accounts", "Reports"],
  },
  {
    id: "distribution",
    title: "A distributor with several warehouses",
    setting: "A distributor holds stock in more than one location and supplies many customers.",
    steps: [
      "Stock is received into the main warehouse from purchase invoices.",
      "A stock transfer moves goods to a second warehouse at cost; posting is blocked if the source does not hold enough.",
      "Each warehouse shows its own on-hand quantity; the stock card shows the transfer out and in.",
      "A purchase return sends damaged goods back; stock leaves at average cost and any price difference goes to Inventory Adjustments.",
      "Vendor payments settle the remaining payable.",
      "Profit & Loss, Balance Sheet and Stock valuation give the financial picture.",
    ],
    outcome: "Warehouse-level stock is always visible, transfers keep total stock value unchanged, and returns keep the Inventory account equal to the stock valuation.",
    modules: ["Inventory", "Purchases", "Accounts", "Reports"],
  },
];
