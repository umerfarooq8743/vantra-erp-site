"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import type { PreviewKey } from "@/types/product";
import { PreviewSkeleton, previews } from "./preview-registry";

/** Renders a preview only when it comes near the viewport, so long pages stay light. */
export function LazyPreview({ preview, initial }: { preview: PreviewKey; initial?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "400px 0px" });
  const Preview = previews[preview];
  return (
    <div ref={ref} className="min-w-0">
      {inView ? <Preview initial={initial} /> : <PreviewSkeleton />}
    </div>
  );
}
