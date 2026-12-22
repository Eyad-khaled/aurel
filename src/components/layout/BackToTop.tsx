"use client";

import { ArrowUp } from "lucide-react";
import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { useSmoothScroll } from "./SmoothScroll";

const RADIUS = 21;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/** Floating return-to-top control with a ring that tracks page progress. */
export function BackToTop() {
  const { scrollTo } = useSmoothScroll();
  const ring = useRef<SVGCircleElement>(null);
  const root = useRef<HTMLButtonElement>(null);
  const [visible, setVisible] = useState(false);

  useGSAP(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        setVisible(self.scroll() > window.innerHeight * 1.2);
        if (ring.current) {
          gsap.set(ring.current, { strokeDashoffset: CIRCUMFERENCE * (1 - self.progress) });
        }
      },
    });
    return () => st.kill();
  });

  return (
    <button
      ref={root}
      type="button"
      onClick={() => scrollTo(0)}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      className={cn(
        "group fixed right-[var(--gutter)] bottom-6 z-[70] flex size-12 items-center justify-center rounded-full bg-ink/70 text-ivory backdrop-blur-md transition-[opacity,translate] duration-700 ease-[var(--ease-luxe)]",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90" aria-hidden>
        <circle cx="24" cy="24" r={RADIUS} fill="none" stroke="rgb(244 241 234 / 0.15)" strokeWidth="1" />
        <circle
          ref={ring}
          cx="24"
          cy="24"
          r={RADIUS}
          fill="none"
          stroke="var(--color-bronze-light)"
          strokeWidth="1"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE}
        />
      </svg>
      <ArrowUp strokeWidth={1.25} className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5" />
    </button>
  );
}
