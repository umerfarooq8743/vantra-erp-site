import type { FaqItem } from "@/types/product";

// Answers follow DOCUMENTATION.md (2026-11-09). Out-of-scope items are stated plainly.
export const faqs: FaqItem[] = [
  {
    question: "What is Vantra ERP?",
    answer:
      "Vantra ERP (formerly Cuba POS V2) is a multi-company business management system. Sales, purchases, inventory, point of sale, accounting, reports, setup and administration work as one application, so a posted document updates stock and the books at the same time.",
  },
  {
    question: "Is this website the software itself? Do I need to log in?",
    answer:
      "No login is needed. This website is a showcase of Vantra ERP, there to give you a clear idea of the software: every module, page and screen here is open to explore, filled with illustrative demo data. If you want software like this for your business, get in touch through the contact form.",
  },
  {
    question: "Which businesses can use Vantra ERP?",
    answer: "It is built for small and mid-sized trading businesses: retail, wholesale and distribution. It suits businesses that buy goods, hold them in one or more warehouses, and sell them by invoice or over a counter.",
  },
  {
    question: "Does Vantra ERP support multiple companies?",
    answer: "Yes. One sign-in can run several companies. Each company has its own customers, vendors, products, warehouses, documents, books, team, roles and settings, and the server checks company membership on every request.",
  },
  {
    question: "Can I manage multiple warehouses?",
    answer: "Yes. Stock is held per product and per warehouse. Transfers move stock between warehouses at cost, adjustments handle damage and recounts, and the stock card shows every movement with a running balance.",
  },
  {
    question: "Does the system support POS?",
    answer: "Yes. The POS screen has product search and scan-oriented selection, on-hand stock, a cart and one-step checkout. Each checkout creates a posted sale invoice and, if money was taken, a receipt, in one transaction.",
  },
  {
    question: "Does sales posting automatically update inventory?",
    answer: "Yes. Posting a sale invoice, or checking out at the POS, issues stock at the current moving-average cost. If stock would go negative, the whole transaction is rolled back.",
  },
  {
    question: "Does Vantra ERP generate accounting entries automatically?",
    answer:
      "Yes. A posting-rules table turns every posted document into one balanced double-entry journal: sale and purchase invoices, returns, stock adjustments, receipts and payments. Manual journal vouchers are available for everything else, and they must balance.",
  },
  {
    question: "Can I manage purchase orders and invoices?",
    answer: "Yes. Purchase orders convert into purchase invoices. Posting receives stock at the net unit cost, re-averages the product cost and books Inventory and Input Tax against Accounts Payable.",
  },
  {
    question: "Can I manage sales returns and purchase returns?",
    answer:
      "Yes. Returns raised from an invoice take price, discount and tax from that invoice and cannot exceed the invoiced quantity. Purchase returns take stock out at average cost, with any price difference booked to Inventory Adjustments. Returns without an invoice need a separate permission, held by owners and managers by default.",
  },
  {
    question: "Does the platform support customer receipts?",
    answer: "Yes. Customer receipts post Cash or Bank against Accounts Receivable and can settle a specific posted invoice or be recorded on account. Overpayment of an invoice is blocked, and voiding a receipt restores the invoice balance.",
  },
  {
    question: "Can I track vendor payments?",
    answer: "Yes. Vendor payments post Accounts Payable against Cash or Bank, can settle one purchase invoice or be on account, and appear in the vendor ledger, vendor balances and payables aging.",
  },
  {
    question: "Does the system support financial statements?",
    answer: "Yes. Profit & Loss, Balance Sheet, Cash & bank summary and Tax summary are part of the 20 reports, along with the trial balance and account and party ledgers in the accounts module.",
  },
  {
    question: "How many reports are available?",
    answer:
      "Twenty: eight sales reports (summary, by customer, by product, by category, invoice profitability, POS daily summary, receivables aging, customer balances), five purchase reports, three inventory reports and four financial reports. Each can be printed and exported to CSV.",
  },
  {
    question: "Can I control employee permissions?",
    answer:
      "Yes. Each company has five built-in roles (Owner, Manager, Accountant, Cashier, Storekeeper) and you can create custom roles in a permission matrix. Menus and buttons follow the role, and module routes are guarded on the server.",
  },
  {
    question: "Does the platform maintain activity logs?",
    answer: "Yes. Writes to masters, documents, payments, journals, POS, roles, members, invitations and settings are logged with the user, their role, the time and field-level before and after values.",
  },
  {
    question: "Can I configure invoice numbering?",
    answer: "Yes. Prefixes and number length (3 to 8 digits) can be set for 14 number series, such as SI for sale invoices or PV for payments. The counter continues, so numbers never repeat, and two series cannot share a prefix.",
  },
  {
    question: "Can I configure company currency and timezone?",
    answer: "Yes. Each company sets its currency (the default is PKR, Rs) and its business timezone, which drives document and POS dates, the dashboard’s “today” and report default dates.",
  },
  {
    question: "Does the system support thermal receipt printing?",
    answer: "Yes. POS receipts print at 58 mm or 80 mm with the receipt header and footer set in Company Settings, which also shows a live preview.",
  },
  {
    question: "Does Vantra ERP support manufacturing?",
    answer: "No. Manufacturing is outside the documented current scope. CRM and SMS / WhatsApp messaging inside the ERP are also out of scope. The WhatsApp button on this website only starts a conversation.",
  },
  {
    question: "How do I get software like this for my business?",
    answer: "Use the “Get software like this” form on this page. It checks your details, then opens your inquiry in WhatsApp (or your email app, where configured) with everything filled in, so you can review it and send it yourself.",
  },
];
