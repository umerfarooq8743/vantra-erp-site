import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  id?: string;
  className?: string;
  children?: ReactNode;
};

export function SectionHeading({ eyebrow, title, description, align = "center", as: Tag = "h2", id, className, children }: Props) {
  return (
    <div className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "text-left", className)}>
      {eyebrow && <p className="type-eyebrow mb-4">{eyebrow}</p>}
      <Tag id={id} className={Tag === "h1" ? "type-hero" : "type-h2"}>
        {title}
      </Tag>
      {description && <p className={cn("type-lead mt-5", align === "center" && "mx-auto max-w-2xl")}>{description}</p>}
      {children}
    </div>
  );
}
