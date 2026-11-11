// Synthetic demonstration data for the product previews. None of it is real
// customer data. Figures are built to reconcile the way the ERP's books do:
// the trial balance nets to zero, receivables aging equals the receivable
// account, and stock valuation equals the Inventory account.

export const DEMO_LABEL = "Demo data";

export type Warehouse = { id: "main" | "city"; name: string };
export const warehouses: Warehouse[] = [
  { id: "main", name: "Main Warehouse" },
  { id: "city", name: "City Store" },
];

export type DemoProduct = {
  id: string;
  sku: string;
  name: string;
  category: string;
  unit: string;
  price: number;
  avgCost: number;
  taxPercent: number;
  stock: Record<Warehouse["id"], number>;
};

export const LOW_STOCK_LEVEL = 10;

export const demoProducts: DemoProduct[] = [
  { id: "p1", sku: "P-00001", name: "Basmati Rice 5 kg", category: "Rice & Grains", unit: "bag", price: 2450, avgCost: 2080, taxPercent: 0, stock: { main: 140, city: 36 } },
  { id: "p2", sku: "P-00002", name: "Wheat Flour 10 kg", category: "Rice & Grains", unit: "bag", price: 1350, avgCost: 1160, taxPercent: 0, stock: { main: 210, city: 48 } },
  { id: "p3", sku: "P-00003", name: "Cooking Oil 5 L", category: "Edible Oil", unit: "tin", price: 2890, avgCost: 2510, taxPercent: 18, stock: { main: 64, city: 12 } },
  { id: "p4", sku: "P-00004", name: "Sugar 1 kg", category: "Grocery", unit: "pack", price: 165, avgCost: 142, taxPercent: 18, stock: { main: 480, city: 120 } },
  { id: "p5", sku: "P-00005", name: "Black Tea 900 g", category: "Beverages", unit: "pack", price: 1680, avgCost: 1395, taxPercent: 18, stock: { main: 9, city: 4 } },
  { id: "p6", sku: "P-00006", name: "Red Lentils 1 kg", category: "Pulses", unit: "pack", price: 420, avgCost: 352, taxPercent: 0, stock: { main: 0, city: 0 } },
  { id: "p7", sku: "P-00007", name: "Dishwash Liquid 1 L", category: "Household", unit: "bottle", price: 545, avgCost: 430, taxPercent: 18, stock: { main: 75, city: 22 } },
  { id: "p8", sku: "P-00008", name: "Laundry Powder 2 kg", category: "Household", unit: "pack", price: 960, avgCost: 790, taxPercent: 18, stock: { main: 6, city: 0 } },
  { id: "p9", sku: "P-00009", name: "Mineral Water 1.5 L ×6", category: "Beverages", unit: "carton", price: 540, avgCost: 438, taxPercent: 18, stock: { main: 96, city: 30 } },
];

export type StockStatus = "In stock" | "Low stock" | "Out of stock";
export function stockStatus(qty: number): StockStatus {
  if (qty <= 0) return "Out of stock";
  if (qty <= LOW_STOCK_LEVEL) return "Low stock";
  return "In stock";
}
export function totalStock(product: DemoProduct): number {
  return product.stock.main + product.stock.city;
}

export type DemoParty = {
  id: string;
  name: string;
  creditDays: number;
  creditLimit: number;
  balance: number;
  aging: [current: number, d1to30: number, d31to60: number, d61to90: number, over90: number];
};

export const demoCustomers: DemoParty[] = [
  { id: "c1", name: "Green Valley Stores", creditDays: 30, creditLimit: 400000, balance: 248600, aging: [148600, 100000, 0, 0, 0] },
  { id: "c2", name: "Metro Cash Traders", creditDays: 15, creditLimit: 200000, balance: 176400, aging: [96400, 50000, 30000, 0, 0] },
  { id: "c3", name: "City Mart", creditDays: 30, creditLimit: 300000, balance: 132300, aging: [72300, 60000, 0, 0, 0] },
  { id: "c4", name: "Hilltop Grocers", creditDays: 7, creditLimit: 100000, balance: 77500, aging: [0, 22500, 35000, 20000, 0] },
];

export type DemoVendor = { id: string; name: string; balance: number; aging: [current: number, d1to30: number, d31to60: number, d61to90: number, over90: number] };
export const demoVendors: DemoVendor[] = [
  { id: "v1", name: "Prime Foods Supply", balance: 284600, aging: [184600, 100000, 0, 0, 0] },
  { id: "v2", name: "National Oil Mills", balance: 151200, aging: [148090, 3110, 0, 0, 0] },
  { id: "v3", name: "Crescent Distributors", balance: 76800, aging: [0, 40000, 36800, 0, 0] },
];

// ─── Chart of accounts (balances: positive = debit, negative = credit) ──────
export type AccountType = "Assets" | "Liabilities" | "Equity" | "Income" | "Expenses";
export type DemoAccount = { code: string; name: string; type: AccountType; balance: number; system: boolean };

export const demoAccounts: DemoAccount[] = [
  { code: "1101", name: "Cash", type: "Assets", balance: 412500, system: true },
  { code: "1102", name: "Bank", type: "Assets", balance: 1553207, system: true },
  { code: "1200", name: "Accounts Receivable", type: "Assets", balance: 634800, system: true },
  { code: "1300", name: "Inventory", type: "Assets", balance: 1061093, system: true },
  { code: "1400", name: "Input Tax", type: "Assets", balance: 96420, system: true },
  { code: "2100", name: "Accounts Payable", type: "Liabilities", balance: -512600, system: true },
  { code: "2200", name: "Sales Tax Payable", type: "Liabilities", balance: -148950, system: true },
  { code: "3100", name: "Owner's Capital", type: "Equity", balance: -2500000, system: true },
  { code: "4100", name: "Sales", type: "Income", balance: -3962000, system: true },
  { code: "4200", name: "Sales Returns", type: "Income", balance: 38400, system: true },
  { code: "5100", name: "Cost of Goods Sold", type: "Expenses", balance: 3281700, system: true },
  { code: "5200", name: "Inventory Adjustments", type: "Expenses", balance: 6830, system: true },
  { code: "5300", name: "General Expenses", type: "Expenses", balance: 38600, system: true },
];

export type JournalLine = { account: string; party?: string; debit: number; credit: number };
export type DemoJournal = { id: string; number: string; date: string; source: string; memo: string; lines: JournalLine[] };

export const demoJournals: DemoJournal[] = [
  {
    id: "j1",
    number: "JV-00412",
    date: "06 Nov 2026",
    source: "SI-00128",
    memo: "Sale invoice posted",
    lines: [
      { account: "Accounts Receivable", party: "Green Valley Stores", debit: 53651, credit: 0 },
      { account: "Cost of Goods Sold", debit: 43190, credit: 0 },
      { account: "Sales", debit: 0, credit: 49862 },
      { account: "Sales Tax Payable", debit: 0, credit: 3789 },
      { account: "Inventory", debit: 0, credit: 43190 },
    ],
  },
  {
    id: "j2",
    number: "JV-00411",
    date: "06 Nov 2026",
    source: "PI-00047",
    memo: "Purchase invoice posted",
    lines: [
      { account: "Inventory", debit: 125500, credit: 0 },
      { account: "Input Tax", debit: 22590, credit: 0 },
      { account: "Accounts Payable", party: "National Oil Mills", debit: 0, credit: 148090 },
    ],
  },
  {
    id: "j3",
    number: "JV-00410",
    date: "05 Nov 2026",
    source: "RV-00093",
    memo: "Customer receipt",
    lines: [
      { account: "Bank", debit: 80000, credit: 0 },
      { account: "Accounts Receivable", party: "Metro Cash Traders", debit: 0, credit: 80000 },
    ],
  },
  {
    id: "j4",
    number: "JV-00409",
    date: "05 Nov 2026",
    source: "ADJ-00006",
    memo: "Stock adjustment (damaged)",
    lines: [
      { account: "Inventory Adjustments", debit: 2860, credit: 0 },
      { account: "Inventory", debit: 0, credit: 2860 },
    ],
  },
];

// ─── Dashboard ─────────────────────────────────────────────────────────────
export type DemoCompany = {
  id: string;
  name: string;
  role: string;
  kpis: { salesToday: number; salesMonth: number; receivables: number; payables: number; stockValue: number };
  /** Last 14 days of net sales and purchases. */
  sales: number[];
  purchases: number[];
};

export const demoCompanies: DemoCompany[] = [
  {
    id: "traders",
    name: "Vantra Demo Traders",
    role: "Owner",
    kpis: { salesToday: 86420, salesMonth: 838520, receivables: 634800, payables: 512600, stockValue: 1061093 },
    sales: [118400, 96200, 132800, 141300, 88600, 152900, 171200, 124600, 109800, 158300, 166700, 137900, 179400, 86420],
    purchases: [0, 151240, 0, 62400, 0, 0, 211300, 0, 84200, 0, 0, 176500, 0, 125500],
  },
  {
    id: "wholesale",
    name: "Demo Wholesale Co.",
    role: "Manager",
    // display only: the second demo company has no detailed ledger behind these
    kpis: { salesToday: 214800, salesMonth: 1750900, receivables: 1128400, payables: 806300, stockValue: 2386500 }, // display only
    sales: [244100, 198600, 0, 286900, 312400, 231800, 268300, 0, 296200, 341700, 258900, 302500, 336800, 214800],
    purchases: [412000, 0, 0, 288600, 0, 356200, 0, 0, 402800, 0, 318400, 0, 0, 264900],
  },
];

/** Labels for the last 14 days ending on the demo "today". */
export const demoDays = ["24 Oct", "25 Oct", "26 Oct", "27 Oct", "28 Oct", "29 Oct", "30 Oct", "31 Oct", "01 Nov", "02 Nov", "03 Nov", "04 Nov", "05 Nov", "06 Nov"];

export type DocStatus = "Posted" | "Draft" | "Open" | "Void" | "Closed";
export const recentDocuments: { number: string; party: string; date: string; amount: number; status: DocStatus }[] = [
  { number: "SI-00128", party: "Green Valley Stores", date: "06 Nov", amount: 53651, status: "Posted" },
  { number: "SI-00127", party: "Walk-in Customer", date: "06 Nov", amount: 4820, status: "Posted" },
  { number: "PI-00047", party: "National Oil Mills", date: "06 Nov", amount: 148090, status: "Posted" },
  { number: "SO-00052", party: "City Mart", date: "05 Nov", amount: 73500, status: "Open" },
  { number: "SI-00126", party: "Metro Cash Traders", date: "05 Nov", amount: 38250, status: "Draft" },
];

/** Top five by revenue, taken from the same 30-day sales-by-product figures the report shows. */
export function getTopProducts() {
  return [...salesByProduct].sort((a, b) => b.revenue - a.revenue).slice(0, 5).map((p) => ({ name: p.product, qty: p.qty, revenue: p.revenue }));
}

// ─── Reports ───────────────────────────────────────────────────────────────
/** 30 days of daily sales: invoices, gross, returns. Ends on 06 Nov 2026. */
export const dailySales: { day: string; invoices: number; gross: number; returns: number }[] = [
  ["08 Oct", 14, 96400, 0], ["09 Oct", 17, 121800, 2400], ["10 Oct", 12, 88300, 0], ["11 Oct", 19, 142600, 0], ["12 Oct", 9, 61200, 0],
  ["13 Oct", 16, 117900, 1850], ["14 Oct", 21, 158400, 0], ["15 Oct", 15, 104300, 0], ["16 Oct", 18, 131700, 3200], ["17 Oct", 13, 92600, 0],
  ["18 Oct", 20, 149800, 0], ["19 Oct", 11, 76100, 0], ["20 Oct", 17, 126500, 2100], ["21 Oct", 22, 163200, 0], ["22 Oct", 16, 118700, 0],
  ["23 Oct", 14, 101900, 0], ["24 Oct", 17, 118400, 0], ["25 Oct", 13, 97950, 1750], ["26 Oct", 18, 132800, 0], ["27 Oct", 19, 141300, 0],
  ["28 Oct", 12, 90400, 1800], ["29 Oct", 20, 152900, 0], ["30 Oct", 23, 171200, 0], ["31 Oct", 17, 126300, 1700], ["01 Nov", 15, 109800, 0],
  ["02 Nov", 21, 158300, 0], ["03 Nov", 22, 166700, 0], ["04 Nov", 18, 139600, 1700], ["05 Nov", 24, 179400, 0], ["06 Nov", 12, 86420, 0],
].map(([day, invoices, gross, returns]) => ({ day: String(day), invoices: Number(invoices), gross: Number(gross), returns: Number(returns) }));

/** Sales by product, last 30 days. Revenue is net of discounts and returns and adds up to the 30-day net sales. */
export const salesByProduct = [
  { product: "Basmati Rice 5 kg", category: "Rice & Grains", qty: 520, revenue: 1274000, cost: 1081600 },
  { product: "Wheat Flour 10 kg", category: "Rice & Grains", qty: 560, revenue: 756000, cost: 649600 },
  { product: "Cooking Oil 5 L", category: "Edible Oil", qty: 210, revenue: 606900, cost: 527100 },
  { product: "Sugar 1 kg", category: "Grocery", qty: 2600, revenue: 429000, cost: 369200 },
  { product: "Black Tea 900 g", category: "Beverages", qty: 150, revenue: 252000, cost: 209250 },
  { product: "Mineral Water 1.5 L ×6", category: "Beverages", qty: 360, revenue: 194400, cost: 157680 },
  { product: "Dishwash Liquid 1 L", category: "Household", qty: 200, revenue: 109000, cost: 86000 },
  { product: "Laundry Powder 2 kg", category: "Household", qty: 70, revenue: 67200, cost: 55300 },
  { product: "Red Lentils 1 kg", category: "Pulses", qty: 43, revenue: 17870, cost: 15136 },
];

/** Sales by customer, last 30 days (Walk-in = POS counter). Net adds up to the 30-day net sales. */
export const salesByCustomer = [
  { customer: "Walk-in Customer", invoices: 330, gross: 1486370, returns: 0 },
  { customer: "Green Valley Stores", invoices: 52, gross: 748200, returns: 6200 },
  { customer: "Metro Cash Traders", invoices: 48, gross: 663850, returns: 5450 },
  { customer: "City Mart", invoices: 44, gross: 515700, returns: 3100 },
  { customer: "Hilltop Grocers", invoices: 31, gross: 308750, returns: 1750 },
];

/** Latest posted invoices with the cost recorded at posting. SI-00128 matches its journal. */
export const invoiceProfitability = [
  { invoice: "SI-00128", date: "06 Nov", customer: "Green Valley Stores", revenue: 49862, cost: 43190 },
  { invoice: "SI-00127", date: "06 Nov", customer: "Walk-in Customer", revenue: 4320, cost: 3610 },
  { invoice: "SI-00125", date: "05 Nov", customer: "City Mart", revenue: 36450, cost: 30980 },
  { invoice: "SI-00124", date: "05 Nov", customer: "Hilltop Grocers", revenue: 18900, cost: 16120 },
  { invoice: "SI-00123", date: "04 Nov", customer: "Metro Cash Traders", revenue: 42600, cost: 36540 },
  { invoice: "SI-00122", date: "04 Nov", customer: "Walk-in Customer", revenue: 6150, cost: 5020 },
  { invoice: "SI-00120", date: "03 Nov", customer: "Green Valley Stores", revenue: 58300, cost: 49870 },
  { invoice: "SI-00119", date: "02 Nov", customer: "Metro Cash Traders", revenue: 80000, cost: 68840 },
];

/** POS counter, last 7 days. Cash + bank = sales. */
export const posDailySummary = [
  { day: "31 Oct", receipts: 13, sales: 47200, cash: 41800, bank: 5400 },
  { day: "01 Nov", receipts: 10, sales: 39850, cash: 36100, bank: 3750 },
  { day: "02 Nov", receipts: 14, sales: 55300, cash: 47900, bank: 7400 },
  { day: "03 Nov", receipts: 15, sales: 58900, cash: 52300, bank: 6600 },
  { day: "04 Nov", receipts: 12, sales: 48700, cash: 44150, bank: 4550 },
  { day: "05 Nov", receipts: 16, sales: 62450, cash: 54800, bank: 7650 },
  { day: "06 Nov", receipts: 9, sales: 33090, cash: 30200, bank: 2890 },
];

/** Purchases by vendor and by product, last 14 days (net of tax). Both add up to the purchase trend. */
export const purchasesByVendor = [
  { vendor: "Prime Foods Supply", invoices: 3, net: 402640 },
  { vendor: "National Oil Mills", invoices: 2, net: 251300 },
  { vendor: "Crescent Distributors", invoices: 1, net: 157200 },
];
export const purchasesByProduct = [
  { product: "Basmati Rice 5 kg", qty: 140, net: 291200 },
  { product: "Wheat Flour 10 kg", qty: 160, net: 185600 },
  { product: "Cooking Oil 5 L", qty: 50, net: 125500 },
  { product: "Sugar 1 kg", qty: 600, net: 85200 },
  { product: "Black Tea 900 g", qty: 40, net: 55800 },
  { product: "Mineral Water 1.5 L ×6", qty: 80, net: 35040 },
  { product: "Dishwash Liquid 1 L", qty: 60, net: 25800 },
  { product: "Laundry Powder 2 kg", qty: 9, net: 7000 },
];

/** Stock movement, last 30 days, all warehouses. Closing equals current stock on hand. */
export const stockMovement = [
  { productId: "p1", opening: 96, in: 600, out: 520 },
  { productId: "p2", opening: 118, in: 700, out: 560 },
  { productId: "p3", opening: 46, in: 240, out: 210 },
  { productId: "p4", opening: 400, in: 2800, out: 2600 },
  { productId: "p5", opening: 43, in: 120, out: 150 },
  { productId: "p6", opening: 23, in: 20, out: 43 },
  { productId: "p7", opening: 57, in: 240, out: 200 },
  { productId: "p8", opening: 16, in: 60, out: 70 },
  { productId: "p9", opening: 86, in: 400, out: 360 },
];

/** Cash and bank, last 30 days. Closing equals the account balances in the chart of accounts. */
export const cashBankSummary = [
  { account: "Cash", opening: 305130, in: 1092370, out: 985000 },
  { account: "Bank", opening: 1210837, in: 1840000, out: 1497630 },
];

// ─── Activity log ──────────────────────────────────────────────────────────
export type ActivityEntry = {
  id: string;
  user: string;
  role: string;
  action: "Created" | "Updated" | "Posted" | "Voided" | "Invited" | "Role changed" | "Deleted";
  recordType: "Document" | "Payment" | "Product" | "Settings" | "Member" | "Role";
  record: string;
  summary: string;
  time: string;
  day: "Today" | "Yesterday";
  changes: { field: string; before: string; after: string }[];
};

export const activityEntries: ActivityEntry[] = [
  { id: "a1", user: "Sara K.", role: "Manager", action: "Posted", recordType: "Document", record: "SI-00128", summary: "Posted sale invoice SI-00128 for Green Valley Stores · Rs 53,651", time: "11:42", day: "Today", changes: [{ field: "Status", before: "Draft", after: "Posted" }] },
  { id: "a2", user: "Bilal A.", role: "Storekeeper", action: "Updated", recordType: "Product", record: "P-00003", summary: "Updated product Cooking Oil 5 L", time: "10:15", day: "Today", changes: [{ field: "Sale price", before: "Rs 2,790", after: "Rs 2,890" }, { field: "Brand", before: "—", after: "Golden Leaf" }] },
  { id: "a3", user: "Ayesha R.", role: "Accountant", action: "Created", recordType: "Payment", record: "RV-00093", summary: "Recorded receipt RV-00093 from Metro Cash Traders · Rs 80,000", time: "16:08", day: "Yesterday", changes: [{ field: "Amount", before: "—", after: "Rs 80,000" }, { field: "Against", before: "—", after: "SI-00119" }] },
  { id: "a4", user: "Owner", role: "Owner", action: "Updated", recordType: "Settings", record: "Company settings", summary: "Changed numbering for sale invoices", time: "14:30", day: "Yesterday", changes: [{ field: "Prefix SALE_INVOICE", before: "SI", after: "INV" }, { field: "Number length", before: "5", after: "6" }] },
  { id: "a5", user: "Owner", role: "Owner", action: "Role changed", recordType: "Member", record: "Usman T.", summary: "Changed role of Usman T.", time: "12:02", day: "Yesterday", changes: [{ field: "Role", before: "Cashier", after: "Storekeeper" }] },
  { id: "a6", user: "Sara K.", role: "Manager", action: "Voided", recordType: "Document", record: "SI-00121", summary: "Voided sale invoice SI-00121 · stock and journal reversed", time: "09:47", day: "Yesterday", changes: [{ field: "Status", before: "Posted", after: "Void" }] },
];

// ─── Team ──────────────────────────────────────────────────────────────────
export const roleNames = ["Owner", "Manager", "Accountant", "Cashier", "Storekeeper"] as const;
export type RoleName = (typeof roleNames)[number];

export type DemoMember = { id: string; name: string; email: string; role: RoleName; active: boolean; lastSignIn: string };
export const demoMembers: DemoMember[] = [
  { id: "u1", name: "Owner", email: "owner@demo.example", role: "Owner", active: true, lastSignIn: "Today 09:12" },
  { id: "u2", name: "Sara K.", email: "sara@demo.example", role: "Manager", active: true, lastSignIn: "Today 08:55" },
  { id: "u3", name: "Ayesha R.", email: "ayesha@demo.example", role: "Accountant", active: true, lastSignIn: "Yesterday" },
  { id: "u4", name: "Hamza N.", email: "hamza@demo.example", role: "Cashier", active: true, lastSignIn: "Today 10:31" },
  { id: "u5", name: "Usman T.", email: "usman@demo.example", role: "Storekeeper", active: false, lastSignIn: "3 days ago" },
];

/** Permission catalogue: module → actions (DOCUMENTATION §13). */
export const permissionCatalog: { module: string; actions: string[] }[] = [
  { module: "dashboard", actions: ["view"] },
  { module: "pos", actions: ["use"] },
  { module: "sales", actions: ["view", "create", "edit", "delete", "post", "void", "returnWithoutInvoice"] },
  { module: "purchases", actions: ["view", "create", "edit", "delete", "post", "void", "returnWithoutInvoice"] },
  { module: "inventory", actions: ["view", "create", "edit", "delete", "post", "void"] },
  { module: "customers", actions: ["view", "create", "edit", "delete"] },
  { module: "products", actions: ["view", "create", "edit", "delete"] },
  { module: "payments", actions: ["view", "create", "void"] },
  { module: "accounts", actions: ["view", "create", "edit", "delete", "void"] },
  { module: "reports", actions: ["view", "export"] },
  { module: "settings", actions: ["view", "edit"] },
  { module: "users", actions: ["view", "invite", "edit"] },
  { module: "roles", actions: ["view", "create", "edit", "delete"] },
  { module: "activity", actions: ["view"] },
];

const all = (module: string) => permissionCatalog.find((m) => m.module === module)?.actions.map((a) => `${module}.${a}`) ?? [];

/** An illustration of the built-in roles as described in the documentation. */
export const rolePermissions: Record<RoleName, string[]> = {
  Owner: permissionCatalog.flatMap((m) => m.actions.map((a) => `${m.module}.${a}`)),
  Manager: [
    ...all("dashboard"), ...all("pos"), ...all("sales"), ...all("purchases"), ...all("inventory"),
    ...all("customers"), ...all("products"), ...all("payments"), ...all("accounts"), ...all("reports"),
    "settings.view", "users.view", "activity.view",
  ],
  Accountant: ["dashboard.view", "sales.view", "purchases.view", "inventory.view", "customers.view", "products.view", ...all("payments"), ...all("accounts"), ...all("reports")],
  Cashier: ["pos.use", "sales.view", "sales.create", "sales.post", "payments.view", "payments.create", "customers.view", "customers.create"],
  Storekeeper: ["inventory.view", "inventory.create", "inventory.edit", "inventory.post", "products.view", "products.create", "products.edit", "purchases.view"],
};
