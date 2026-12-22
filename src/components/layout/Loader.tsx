"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { experience } from "@/lib/experience-store";
import { prefersReducedMotion } from "@/lib/motion";

const STORAGE_KEY = "aurel-visited";
const LETTERS = ["A", "U", "R", "E", "L"];

/**
 * First-visit loader. It lives in the root layout, so client-side navigation
 * never replays it; repeat full loads in the same session get a short exit.
 */
export function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const finish = () => {
        try {
          sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {}
        el.style.display = "none";
        experience.setLoaderDone();
      };

      let visited = false;
      try {
        visited = sessionStorage.getItem(STORAGE_KEY) === "1";
      } catch {}

      // Repeat full page loads in a session get a brief wordmark exit, not the full sequence.
      if (visited) {
        gsap
          .timeline()
          .set("[data-loader-meta]", { opacity: 0 })
          .to("[data-loader-letter]", { yPercent: -110, duration: 0.6, stagger: 0.03, ease: "power3.in" }, 0.1)
          .add(() => experience.setLoaderDone(), 0.45)
          .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.8, ease: "expo.inOut" }, 0.35)
          .add(finish);
        return;
      }

      if (prefersReducedMotion()) {
        gsap.to(el, { autoAlpha: 0, duration: 0.4, delay: 0.3, onComplete: finish });
        return;
      }

      const progress = { value: 0 };
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

      tl.from("[data-loader-letter]", { yPercent: 110, duration: 1.3, stagger: 0.07 }, 0.15)
        .from("[data-loader-meta]", { opacity: 0, y: 12, duration: 0.8, stagger: 0.08 }, 0.4)
        .to(
          progress,
          {
            value: 100,
            duration: 1.9,
            ease: "power2.inOut",
            onUpdate: () => {
              if (counter.current) counter.current.textContent = String(Math.round(progress.value)).padStart(3, "0");
            },
          },
          0.2,
        )
        .to("[data-loader-bar]", { scaleX: 1, duration: 1.9, ease: "power2.inOut" }, 0.2)
        .to("[data-loader-letter]", { yPercent: -110, duration: 0.8, stagger: 0.04, ease: "power3.in" }, 2.2)
        .to("[data-loader-meta]", { opacity: 0, duration: 0.4 }, 2.2)
        // Hand the hero its entrance just as the panel starts to lift.
        .add(() => experience.setLoaderDone(), 2.75)
        .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.1, ease: "expo.inOut" }, 2.65)
        .add(finish);
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      className="aurel-loader fixed inset-0 z-[100] flex flex-col justify-between bg-coal p-[var(--gutter)] text-ivory"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      aria-hidden
    >
      <div className="flex justify-between">
        <span data-loader-meta className="label-mono text-stone">
          Private Real Estate Advisory
        </span>
        <span data-loader-meta className="label-mono text-stone">
          Est. 2011
        </span>
      </div>

      <div className="flex items-center justify-center overflow-hidden">
        <div className="flex font-serif text-[clamp(4.5rem,17vw,15rem)] leading-[0.9] tracking-[0.04em]">
          {LETTERS.map((letter, i) => (
            <span key={i} className="block overflow-hidden pb-[0.06em]">
              <span data-loader-letter className="block">
                {letter}
              </span>
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-end justify-between gap-8">
        <span data-loader-meta className="label-mono hidden text-stone sm:block">
          Cairo · Dubai · London
        </span>
        <div data-loader-meta className="flex w-full max-w-sm items-center gap-4">
          <span className="relative block h-px flex-1 bg-ivory/15">
            <span data-loader-bar className="absolute inset-0 origin-left scale-x-0 bg-bronze" />
          </span>
          <span ref={counter} className="label-mono tabular-nums text-ivory">
            000
          </span>
        </div>
      </div>
    </div>
  );
}
