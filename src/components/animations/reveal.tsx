import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

// Scroll reveals run in CSS (animation-timeline: view(), see globals.css), so
// they cost no JavaScript and content is visible even before scripts load.
// Browsers without scroll-driven animations, and visitors who prefer reduced
// motion, simply see the content without the fade.

type RevealProps = { children: ReactNode; className?: string; delay?: number; as?: "div" | "li" | "section" };

/** Fades content up as it scrolls into view. `delay` shifts the start slightly (seconds). */
export function Reveal({ children, className, delay = 0, as: Tag = "div" }: RevealProps) {
  const style = delay ? ({ "--reveal-offset": `${Math.round(delay * 100)}%` } as CSSProperties) : undefined;
  return (
    <Tag className={cn("reveal", className)} style={style}>
      {children}
    </Tag>
  );
}

/** A list whose items each reveal as they enter the viewport. */
export function Stagger({ children, className, as: Tag = "div" }: { children: ReactNode; className?: string; as?: "div" | "ul" | "ol" }) {
  return <Tag className={className}>{children}</Tag>;
}

export function StaggerItem({ children, className, as: Tag = "div" }: { children: ReactNode; className?: string; as?: "div" | "li" }) {
  return <Tag className={cn("reveal", className)}>{children}</Tag>;
}
