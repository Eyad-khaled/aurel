"use client";

import { useRef, useState } from "react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn, pad } from "@/lib/utils";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

/**
 * Magazine-style chapter index for the locations page: a floating pill that
 * appears once the first chapter is reached and highlights the current one.
 */
export function LocationIndex({ items }: { items: { slug: string; name: string }[] }) {
  const root = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();
  const [active, setActive] = useState(-1);

  useGSAP(
    () => {
      const triggers = items.map((item, i) =>
        ScrollTrigger.create({
          trigger: `#${item.slug}`,
          start: "top 50%",
          end: "bottom 50%",
          onToggle: (self) => {
            if (self.isActive) setActive(i);
            else if ((i === 0 && self.direction === -1) || (i === items.length - 1 && self.direction === 1)) setActive(-1);
          },
        }),
      );
      return () => triggers.forEach((t) => t.kill());
    },
    { dependencies: [items] },
  );

  return (
    <nav
      ref={root}
      aria-label="Locations index"
      className={cn(
        "fixed bottom-6 left-1/2 z-[65] hidden -translate-x-1/2 items-center gap-1 rounded-full border border-ivory/10 bg-ink/70 p-1.5 backdrop-blur-xl transition-[opacity,translate] duration-700 ease-[var(--ease-luxe)] md:flex",
        active < 0 ? "pointer-events-none translate-y-4 opacity-0" : "opacity-100",
      )}
    >
      {items.map((item, i) => (
        <button
          key={item.slug}
          type="button"
          onClick={() => scrollTo(`#${item.slug}`)}
          aria-current={i === active ? "true" : undefined}
          className={cn(
            "label-mono flex items-center gap-2 rounded-full px-4 py-2.5 transition-colors duration-500",
            i === active ? "bg-ivory text-ink" : "text-ivory/60 hover:text-ivory",
          )}
        >
          <span className="tabular-nums opacity-60">{pad(i + 1)}</span>
          {item.name}
        </button>
      ))}
    </nav>
  );
}
