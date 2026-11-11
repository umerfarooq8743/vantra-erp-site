import Link from "next/link";
import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * The Vantra mark: the product's "V", refined. A glossy indigo → violet → sky
 * tile; the V is drawn as two arms in two tones that meet at a hub, with a node
 * at each tip, a small picture of "connected": two records joined through one system.
 * Geometry (64-unit grid) is shared with the splash animation and app/icon.svg.
 */
export function LogoMark({ className }: { className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const tile = `vt${uid}`;
  const gloss = `vg${uid}`;
  const arm = `va${uid}`;
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={cn("size-8", className)}>
      <defs>
        <linearGradient id={tile} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4f46e5" />
          <stop offset="0.55" stopColor="#7c3aed" />
          <stop offset="1" stopColor="#0ea5e9" />
        </linearGradient>
        <linearGradient id={gloss} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.32" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={arm} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#e0e7ff" stopOpacity="0.75" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#${tile})`} />
      <rect width="64" height="64" rx="16" fill={`url(#${gloss})`} />
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="15.25" fill="none" stroke="#fff" strokeOpacity="0.22" strokeWidth="1.5" />
      <path d="M18 19 L32 45" stroke="#fff" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M46 19 L32 45" stroke={`url(#${arm})`} strokeWidth="6.5" strokeLinecap="round" />
      <circle cx="18" cy="19" r="4.6" fill="#fff" />
      <circle cx="46" cy="19" r="4.6" fill="#e0f2fe" />
      <circle cx="32" cy="45" r="5.2" fill="#fff" />
      <circle cx="32" cy="45" r="2.1" fill="#7c3aed" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-2.5 rounded-md", className)} aria-label="Vantra ERP home">
      <LogoMark className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105" />
      <span className="font-display text-[1.08rem] font-bold tracking-tight text-fg">
        Vantra{" "}
        <span className="text-gradient text-[0.8em] font-extrabold tracking-[0.14em]">ERP</span>
      </span>
    </Link>
  );
}
