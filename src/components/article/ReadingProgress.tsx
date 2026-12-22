"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Hairline reading-progress bar pinned under the navigation. */
export function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.fromTo(
      bar.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: bar.current?.closest("article"), start: "top top", end: "bottom bottom", scrub: 0.3 },
      },
    );
  });
  return <div ref={bar} aria-hidden className="fixed inset-x-0 top-0 z-[90] h-px origin-left scale-x-0 bg-bronze-light" />;
}
