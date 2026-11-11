"use client";

import { useState } from "react";
import { cn, formatMoney } from "@/lib/utils";
import { TabPanel, Tabs } from "@/components/ui/tabs";
import { LogoMark } from "@/components/layout/logo";
import { ProductWindow, PreviewNote } from "./product-window";

type SettingsTab = "profile" | "tax" | "printing" | "numbering";

const OTHER_PREFIXES = ["SO", "SR", "PO", "PI", "PR", "ADJ", "TRF", "RV", "PV", "JV"];

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-xs">
      <p className="mb-1 text-fg-3">{label}</p>
      <p className="truncate rounded-md border border-line bg-bg-deep/40 px-2.5 py-1.5 text-sm text-fg">{value}</p>
    </div>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 rounded-md border border-line bg-surface/60 px-3 py-2 text-xs text-fg-2">
      {label}
      <span className="relative inline-flex">
        <input type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
        <span aria-hidden className="h-5 w-9 rounded-full bg-surface-hover transition-colors peer-checked:bg-primary peer-focus-visible:shadow-[var(--focus-ring)]" />
        <span aria-hidden className="absolute top-0.5 left-0.5 size-4 rounded-full bg-white transition-transform peer-checked:translate-x-4" />
      </span>
    </label>
  );
}

export function SettingsPreview() {
  const [tab, setTab] = useState<SettingsTab>("printing");
  const [showLogo, setShowLogo] = useState(true);
  const [showTax, setShowTax] = useState(true);
  const [showBank, setShowBank] = useState(false);
  const [title, setTitle] = useState("Tax Invoice");
  const [width, setWidth] = useState<"58" | "80">("80");
  const [prefix, setPrefix] = useState("SI");
  const [length, setLength] = useState(5);

  const prefixError = !/^[A-Z]{1,6}$/.test(prefix)
    ? "Use 1–6 capital letters."
    : OTHER_PREFIXES.includes(prefix)
      ? `${prefix} is already used by another series. Two series cannot share a prefix.`
      : null;

  return (
    <ProductWindow title="Company Settings" path="/app/admin/company" active="settings">
      <Tabs
        idPrefix="settings"
        label="Settings sections"
        value={tab}
        onChange={setTab}
        className="mb-3"
        items={[
          { id: "profile", label: "Profile" },
          { id: "tax", label: "Tax & bank" },
          { id: "printing", label: "Printing" },
          { id: "numbering", label: "Numbering & business" },
        ]}
      />
      <TabPanel idPrefix="settings" activeId={tab}>
        {tab === "profile" && (
          <div className="grid gap-3 sm:grid-cols-[auto_1fr]">
            <div className="flex flex-col items-center gap-2 rounded-md border border-dashed border-line-strong p-4 text-center">
              <LogoMark className="size-14" />
              <p className="text-[0.65rem] text-fg-3">PNG, JPG, WebP or SVG · up to 512 KB · downscaled automatically</p>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <Field label="Business name" value="Vantra Demo Traders" />
              <Field label="Legal name" value="Vantra Demo Traders (Demo)" />
              <Field label="Business type" value="Wholesale & retail" />
              <Field label="Currency" value="PKR · Rs" />
              <Field label="Address" value="Demo address, City" />
              <Field label="Phone" value="Demo number" />
            </div>
          </div>
        )}
        {tab === "tax" && (
          <div className="grid gap-2 sm:grid-cols-2">
            <Field label="NTN" value="0000000-0 (demo)" />
            <Field label="STRN" value="00-00-0000-000-00 (demo)" />
            <Field label="Bank" value="Demo Bank Ltd." />
            <Field label="Account title" value="Vantra Demo Traders" />
            <Field label="Account number / IBAN" value="PK00 DEMO 0000 0000 0000 0000" />
            <Field label="Branch" value="Main branch" />
          </div>
        )}
        {tab === "printing" && (
          <div className="grid gap-3 lg:grid-cols-[1fr_1.1fr]">
            <div className="space-y-2">
              <Toggle label="Show logo" checked={showLogo} onChange={setShowLogo} />
              <Toggle label="Show tax numbers (NTN/STRN)" checked={showTax} onChange={setShowTax} />
              <Toggle label="Show bank details" checked={showBank} onChange={setShowBank} />
              <label className="block text-xs text-fg-2">
                Invoice title
                <select value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1 w-full rounded-md border border-line-strong bg-surface px-2 py-1.5 text-sm text-fg">
                  <option>Tax Invoice</option>
                  <option>Sale Invoice</option>
                </select>
              </label>
              <fieldset className="text-xs text-fg-2">
                <legend className="mb-1">POS receipt width</legend>
                <div className="flex gap-2">
                  {(["58", "80"] as const).map((w) => (
                    <label key={w} className={cn("flex-1 cursor-pointer rounded-md border px-3 py-1.5 text-center", width === w ? "border-primary bg-primary-soft text-primary-text" : "border-line-strong")}>
                      <input type="radio" name="receipt-width" value={w} checked={width === w} onChange={() => setWidth(w)} className="sr-only" />
                      {w} mm
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
            <div className="grid gap-3 sm:grid-cols-[1.4fr_1fr]">
              <div className="rounded-md bg-white p-3 text-[0.62rem] leading-snug text-slate-800" aria-label="Invoice letterhead preview">
                <div className="flex items-start justify-between gap-2 border-b border-slate-200 pb-2">
                  <div className="flex items-center gap-1.5">
                    {showLogo && <LogoMark className="size-6" />}
                    <div>
                      <p className="font-bold text-slate-900">Vantra Demo Traders</p>
                      {showTax && <p>NTN 0000000-0 · STRN 00-00-0000-000-00</p>}
                    </div>
                  </div>
                  <p className="font-bold uppercase text-slate-900">{title}</p>
                </div>
                <div className="space-y-1 py-2">
                  <div className="flex justify-between"><span>Basmati Rice 5 kg × 12</span><span>28,812</span></div>
                  <div className="flex justify-between"><span>Cooking Oil 5 L × 5</span><span>17,051</span></div>
                  <div className="flex justify-between"><span>Sugar 1 kg × 40</span><span>7,788</span></div>
                  <div className="flex justify-between border-t border-slate-200 pt-1 font-bold"><span>Total</span><span>{formatMoney(53651)}</span></div>
                </div>
                {showBank && <p className="border-t border-slate-200 pt-1">Bank: Demo Bank Ltd. · PK00 DEMO 0000 0000</p>}
                <p className="pt-1 text-slate-500">Terms: goods once sold are returned only against this invoice.</p>
              </div>
              <div className={cn("mx-auto rounded-sm bg-white p-2 font-mono text-[0.55rem] leading-tight text-slate-800 transition-[width] duration-300", width === "58" ? "w-[7.5rem]" : "w-[10rem]")} aria-label={`${width} mm receipt preview`}>
                <p className="text-center font-bold">VANTRA DEMO TRADERS</p>
                <p className="text-center">Thank you for shopping</p>
                <p className="my-1 border-t border-dashed border-slate-400" />
                <p className="flex justify-between"><span>Sugar 1kg x4</span><span>779</span></p>
                <p className="flex justify-between"><span>Rice 5kg x1</span><span>2,450</span></p>
                <p className="my-1 border-t border-dashed border-slate-400" />
                <p className="flex justify-between font-bold"><span>TOTAL</span><span>3,229</span></p>
                <p className="mt-1 text-center">Receipt footer text · {width} mm</p>
              </div>
            </div>
          </div>
        )}
        {tab === "numbering" && (
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="block text-xs text-fg-2">
                Sale invoice prefix
                <input
                  value={prefix}
                  onChange={(e) => setPrefix(e.target.value.toUpperCase().slice(0, 8))}
                  aria-invalid={prefixError ? true : undefined}
                  aria-describedby="prefix-msg"
                  className="type-num mt-1 w-full rounded-md border border-line-strong bg-bg-deep/60 px-2.5 py-1.5 text-sm text-fg focus:border-primary focus:outline-none aria-[invalid=true]:border-danger"
                />
              </label>
              <label className="block text-xs text-fg-2">
                Number length: <span className="type-num text-fg">{length} digits</span>
                <input type="range" min={3} max={8} value={length} onChange={(e) => setLength(Number(e.target.value))} className="mt-2 w-full accent-primary" />
              </label>
              <Field label="Timezone" value="Asia/Karachi" />
              <Field label="Low-stock level" value="10" />
            </div>
            <div id="prefix-msg" className="rounded-md border border-line bg-surface/60 p-3 text-xs" aria-live="polite">
              {prefixError ? (
                <p className="text-danger-text">{prefixError} Nothing is saved until every value is valid.</p>
              ) : (
                <>
                  <p className="text-fg-3">Next sale invoice number</p>
                  <p className="type-num mt-1 text-xl font-semibold text-primary-text">
                    {prefix}-{String(129).padStart(length, "0")}
                  </p>
                  <p className="mt-2 text-fg-3">The counter continues, so numbers never repeat. The change is recorded in the activity log.</p>
                </>
              )}
            </div>
          </div>
        )}
      </TabPanel>
      <PreviewNote>Preview only. Toggles update the letterhead and the thermal receipt live, as the settings screen does in the app.</PreviewNote>
    </ProductWindow>
  );
}
