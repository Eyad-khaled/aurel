"use client";

import { Plus } from "lucide-react";
import { useId, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import type { Service } from "@/types";

/** Accordion of services; panels animate their height with GSAP. */
export function ServiceList({ services }: { services: Service[] }) {
  const [open, setOpen] = useState(0);
  const root = useRef<HTMLUListElement>(null);
  const id = useId();

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>("[data-service-panel]").forEach((panel, i) => {
        gsap.to(panel, {
          height: i === open ? "auto" : 0,
          opacity: i === open ? 1 : 0,
          duration: 0.8,
          ease: "expo.inOut",
        });
      });
    },
    { scope: root, dependencies: [open] },
  );

  return (
    <ul ref={root} className="border-t border-ink/15">
      {services.map((service, i) => {
        const expanded = open === i;
        return (
          <li key={service.number} className="border-b border-ink/15">
            <button
              type="button"
              onClick={() => setOpen(expanded ? -1 : i)}
              aria-expanded={expanded}
              aria-controls={`${id}-${i}`}
              className="group grid w-full grid-cols-[3rem_1fr_auto] items-center gap-4 py-7 text-left sm:grid-cols-[5rem_1fr_auto] sm:py-9"
            >
              <span className="label-mono text-bronze">{service.number}</span>
              <span className="font-serif text-[clamp(1.75rem,3.6vw,3.25rem)] leading-none tracking-[-0.02em] transition-transform duration-700 ease-[var(--ease-luxe)] group-hover:translate-x-2">
                {service.title}
              </span>
              <span
                className={cn(
                  "flex size-10 items-center justify-center rounded-full border transition-all duration-500",
                  expanded ? "rotate-45 border-ink bg-ink text-ivory" : "border-ink/25",
                )}
              >
                <Plus strokeWidth={1.25} className="size-4" />
              </span>
            </button>
            <div
              id={`${id}-${i}`}
              data-service-panel
              role="region"
              className="overflow-hidden"
              style={{ height: i === 0 ? "auto" : 0, opacity: i === 0 ? 1 : 0 }}
            >
              <div className="grid gap-6 pb-10 sm:grid-cols-[5rem_1fr_1fr] sm:gap-4">
                <span className="hidden sm:block" />
                <p className="max-w-md text-pretty text-[1.0625rem] leading-relaxed text-ink/70">{service.summary}</p>
                <ul className="flex flex-col gap-2">
                  {service.points.map((point) => (
                    <li key={point} className="label-mono flex items-center gap-3 text-ink/70">
                      <span className="size-1 rounded-full bg-bronze" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
