import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/utils";

type ContainerProps<T extends ElementType> = { as?: T; wide?: boolean } & ComponentPropsWithoutRef<T>;

export function Container<T extends ElementType = "div">({ as, wide, className, ...props }: ContainerProps<T>) {
  const Tag = as ?? "div";
  return (
    <Tag
      className={cn("mx-auto w-full px-[var(--gutter)]", wide ? "max-w-[var(--container-wide)]" : "max-w-[var(--container-max)]", className)}
      {...props}
    />
  );
}

export function Section({ className, ...props }: ComponentPropsWithoutRef<"section">) {
  return <section className={cn("relative py-16 sm:py-20 lg:py-28", className)} {...props} />;
}
