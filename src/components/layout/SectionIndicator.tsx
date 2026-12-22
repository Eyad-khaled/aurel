"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { pad } from "@/lib/utils";

/**
 * Fixed chapter marker (desktop): reads every `[data-section]` inside the
 * current page and shows which one is under the middle of the viewport.
 */
export function SectionIndicator() {
  const root = useRef<HTMLDivElement>(null);
  const [sections, setSections] = useState<string[]>([]);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const page = root.current?.closest("[data-page]");
      if (!page) return;
      const nodes = gsap.utils.toArray<HTMLElement>(page.querySelectorAll("[data-section]"));
      setSections(nodes.map((n) => n.dataset.section ?? ""));

      const triggers = nodes.map((node, i) =>
        ScrollTrigger.create({
          trigger: node,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setActive(i),
        }),
      );
      return () => triggers.forEach((t) => t.kill());
    },
    { scope: root },
  );

  useGSAP(
    () => {
      gsap.fromTo(
        "[data-indicator-label]",
        { yPercent: 100, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.7, ease: "expo.out" },
      );
    },
    { scope: root, dependencies: [active] },
  );

  const total = sections.length;

  return (
    <div
      ref={root}
      aria-hidden
      className="pointer-events-none fixed bottom-7 left-[var(--gutter)] z-[65] hidden items-center gap-4 mix-blend-difference xl:flex"
    >
      {total > 0 && (
        <>
          <span className="label-mono tabular-nums text-ivory">
            {pad(active + 1)} <span className="text-ivory/45">/ {pad(total)}</span>
          </span>
          <span className="flex gap-1">
            {sections.map((name, i) => (
              <span
                key={name}
                className="h-px transition-[width,background-color] duration-700 ease-[var(--ease-luxe)]"
                style={{ width: i === active ? 28 : 8, backgroundColor: i === active ? "#f4f1ea" : "rgb(244 241 234 / 0.35)" }}
              />
            ))}
          </span>
          <span className="overflow-hidden">
            <span data-indicator-label className="label-mono block text-ivory">
              {sections[active]}
            </span>
          </span>
        </>
      )}
    </div>
  );
}
