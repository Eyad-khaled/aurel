"use client";

import { ArrowUp } from "lucide-react";
import { useSmoothScroll } from "./SmoothScroll";

export function FooterTopButton() {
  const { scrollTo } = useSmoothScroll();
  return (
    <button
      type="button"
      onClick={() => scrollTo(0)}
      className="label-mono group inline-flex items-center gap-2 text-ivory/70 hover:text-ivory"
    >
      Back to top
      <ArrowUp strokeWidth={1.25} className="size-3.5 transition-transform duration-500 group-hover:-translate-y-1" />
    </button>
  );
}
