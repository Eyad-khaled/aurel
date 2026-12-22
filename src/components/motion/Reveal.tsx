"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MOTION_QUERIES } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Staggers the direct children marked `data-reveal` (or the element itself)
 * into view. Used sparingly for groups (cards, lists, metadata), never for
 * headlines, which use SplitReveal.
 */
export function Reveal({
  children,
  as: Tag = "div",
  className,
  stagger = 0.08,
  y = 40,
  delay = 0,
  start = "top 88%",
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  stagger?: number;
  y?: number;
  delay?: number;
  start?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_QUERIES.motion, () => {
        const items = el.querySelectorAll("[data-reveal]");
        const targets = items.length ? items : [el];
        gsap.from(targets, {
          y,
          opacity: 0,
          duration: 1.2,
          delay,
          ease: "expo.out",
          stagger,
          scrollTrigger: { trigger: el, start, once: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={cn(className)}>
      {children}
    </Tag>
  );
}
