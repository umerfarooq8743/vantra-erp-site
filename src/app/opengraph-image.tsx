import { ImageResponse } from "next/og";

export const alt = "Vantra ERP: One Platform. Complete Business Control. Sales, purchases, inventory, POS and accounting in one connected system.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const MODULES = ["Sales", "Purchases", "Inventory", "POS", "Accounts", "Reports", "Admin"];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(70% 80% at 50% 0%, #2a2a7a 0%, #080b14 65%)",
          color: "#f1f5f9",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 55%, #0ea5e9 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 44,
              fontWeight: 800,
              color: "#fff",
            }}
          >
            V
          </div>
          <div style={{ fontSize: 40, fontWeight: 700 }}>Vantra ERP</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, color: "#a5b4fc", letterSpacing: 4, textTransform: "uppercase" }}>Your entire trading business, connected</div>
          <div style={{ fontSize: 66, fontWeight: 800, lineHeight: 1.05, marginTop: 18, maxWidth: 980 }}>One Platform. Complete Business Control.</div>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {MODULES.map((m) => (
            <div key={m} style={{ padding: "10px 20px", borderRadius: 999, border: "1px solid #313c58", background: "#151c2e", fontSize: 24, color: "#94a3b8" }}>
              {m}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
