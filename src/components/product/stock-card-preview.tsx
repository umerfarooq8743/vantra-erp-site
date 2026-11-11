import type { DemoProduct } from "@/data/demo-data";
import { TableWrap, td, tdNum, th } from "./product-window";

type Movement = { date: string; doc: string; type: string; warehouse: string; qty: number };

/**
 * Builds a believable movement history that ends exactly at the product's
 * current stock in each warehouse (deterministic, derived from the product).
 */
export function buildStockCard(product: DemoProduct): (Movement & { balance: number })[] {
  const seed = Number(product.id.replace(/\D/g, "")) || 1;
  const sold = 8 + seed * 3;
  const pos = 2 + (seed % 4);
  const damaged = seed % 3 === 0 ? 1 : 0;
  const transfer = product.stock.city;
  const received = product.stock.main + product.stock.city + sold + pos + damaged;

  const movements: Movement[] = [
    { date: "28 Oct", doc: `PI-000${30 + seed}`, type: "Purchase invoice", warehouse: "Main Warehouse", qty: received },
    { date: "29 Oct", doc: `TRF-000${10 + seed}`, type: "Transfer out", warehouse: "Main Warehouse", qty: -transfer },
    { date: "29 Oct", doc: `TRF-000${10 + seed}`, type: "Transfer in", warehouse: "City Store", qty: transfer },
    { date: "02 Nov", doc: `SI-00${100 + seed * 2}`, type: "Sale invoice", warehouse: "Main Warehouse", qty: -sold },
    { date: "05 Nov", doc: `SI-00${110 + seed * 2}`, type: "POS sale", warehouse: "Main Warehouse", qty: -pos },
  ];
  if (damaged) movements.push({ date: "05 Nov", doc: "ADJ-00006", type: "Adjustment (damaged)", warehouse: "Main Warehouse", qty: -damaged });

  let balance = 0;
  return movements
    .filter((m) => m.qty !== 0)
    .map((m) => {
      balance += m.qty;
      return { ...m, balance };
    });
}

export function StockCard({ product }: { product: DemoProduct }) {
  const rows = buildStockCard(product);
  return (
    <section aria-label={`Stock card for ${product.name}`} className="min-w-0">
      <div className="mb-2 flex items-baseline justify-between gap-2">
        <p className="truncate text-xs font-semibold uppercase tracking-wide text-fg-3">Stock card · {product.name}</p>
        <span className="type-num shrink-0 text-[0.7rem] text-fg-3">/stock/{product.id}</span>
      </div>
      <TableWrap label={`Movements of ${product.name}`}>
        <table className="w-full">
          <thead className="bg-surface-2/70">
            <tr>
              <th className={th}>Date</th>
              <th className={th}>Document</th>
              <th className={`${th} text-right`}>In / out</th>
              <th className={`${th} text-right`}>Balance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((row, i) => (
              <tr key={`${row.doc}-${i}`}>
                <td className={td}>{row.date}</td>
                <td className={td}>
                  <span className="type-num block text-primary-text">{row.doc}</span>
                  <span className="text-[0.65rem] text-fg-3">
                    {row.type} · {row.warehouse}
                  </span>
                </td>
                <td className={`${tdNum} ${row.qty > 0 ? "text-success-text" : "text-danger-text"}`}>
                  {row.qty > 0 ? "+" : "−"}
                  {Math.abs(row.qty)}
                </td>
                <td className={tdNum}>{row.balance}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableWrap>
    </section>
  );
}
