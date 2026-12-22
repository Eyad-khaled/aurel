"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useExperienceReady } from "@/lib/experience-store";
import { MOTION_QUERIES } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface SplitRevealProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** "lines" rises masked lines; "chars" rises characters; "words" fades words. */
  type?: "lines" | "chars" | "words";
  /** "scroll" plays when the text enters the viewport; "load" plays on page entrance. */
  trigger?: "scroll" | "load";
  delay?: number;
  stagger?: number;
  duration?: number;
  start?: string;
}

/**
 * Editorial text reveal built on SplitText. The text is fully readable without
 * JavaScript; GSAP only takes over when motion is allowed, and `autoSplit`
 * re-splits on font load and resize so line breaks are always correct.
 */
export function SplitReveal({
  children,
  as: Tag = "div",
  className,
  type = "lines",
  trigger = "scroll",
  delay = 0,
  stagger,
  duration = 1.25,
  start = "top 88%",
}: SplitRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const ready = useExperienceReady();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (trigger === "load" && !ready) return;

      const mm = gsap.matchMedia();
      mm.add(MOTION_QUERIES.motion, () => {
        const split = SplitText.create(el, {
          type: type === "chars" ? "lines,chars" : type === "words" ? "lines,words" : "lines",
          mask: type === "words" ? undefined : "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit(self) {
            gsap.set(el, { visibility: "visible" });
            const targets = type === "chars" ? self.chars : type === "words" ? self.words : self.lines;
            return gsap.from(targets, {
              yPercent: type === "words" ? 0 : 115,
              opacity: type === "words" ? 0 : 1,
              y: type === "words" ? 14 : 0,
              rotate: type === "chars" ? 4 : 0,
              duration,
              delay,
              ease: "expo.out",
              stagger: stagger ?? (type === "chars" ? 0.025 : type === "words" ? 0.03 : 0.09),
              scrollTrigger:
                trigger === "scroll" ? { trigger: el, start, once: true } : undefined,
            });
          },
        });
        return () => split.revert();
      });
    },
    { scope: ref, dependencies: [ready, trigger], revertOnUpdate: true },
  );

  return (
    <Tag
      ref={ref}
      className={cn(trigger === "load" && "js-reveal-pending", className)}
    >
      {children}
    </Tag>
  );
}
