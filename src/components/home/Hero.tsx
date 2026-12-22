"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useExperienceReady } from "@/lib/experience-store";
import { MOTION_QUERIES } from "@/lib/motion";
import { IMAGES } from "@/data/images";
import { Button } from "@/components/ui/Button";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const ready = useExperienceReady();
  const { scrollTo } = useSmoothScroll();

  // Entrance: image settles, headline characters rise, supporting copy follows.
  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();

      mm.add(MOTION_QUERIES.motion, () => {
        const split = SplitText.create("[data-hero-title]", {
          type: "lines,chars",
          mask: "lines",
          linesClass: "split-line",
        });
        gsap.set("[data-hero-pending]", { visibility: "visible" });

        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .fromTo(
            "[data-hero-media]",
            { scale: 1.28, clipPath: "inset(8% 8% 8% 8%)" },
            { scale: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 2.2, ease: "expo.inOut" },
            0,
          )
          .from(split.chars, { yPercent: 120, rotate: 6, duration: 1.6, stagger: 0.035 }, 0.55)
          .from("[data-hero-fade]", { opacity: 0, y: 24, duration: 1.4, stagger: 0.1 }, 1.1)
          .from("[data-hero-rule]", { scaleX: 0, duration: 1.6, ease: "expo.inOut" }, 0.9)
          .from("[data-hero-scroll-line]", { scaleY: 0, duration: 1.2 }, 1.6);

        return () => split.revert();
      });

      mm.add(MOTION_QUERIES.reduced, () => {
        gsap.set("[data-hero-pending]", { visibility: "visible" });
      });
    },
    { scope: root, dependencies: [ready], revertOnUpdate: true },
  );

  // Scroll: photograph drifts down while the type lifts away.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_QUERIES.motion, () => {
        const trigger = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to("[data-hero-parallax]", { yPercent: 18, ease: "none", scrollTrigger: trigger });
        gsap.to("[data-hero-content]", { yPercent: -14, opacity: 0.15, ease: "none", scrollTrigger: trigger });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      data-section="Beyond the address"
      className="relative h-[100svh] min-h-[620px] overflow-hidden bg-ink"
    >
      <div data-hero-parallax className="absolute inset-0">
        <div data-hero-media className="absolute inset-0 origin-center">
          <Image
            src={IMAGES.nightPavilion.src}
            alt={IMAGES.nightPavilion.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[60%_center]"
          />
          <div className="absolute inset-0 bg-ink/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/50" />
        </div>
      </div>

      <div
        data-hero-content
        className="container-x relative flex h-full flex-col justify-between pt-[calc(var(--nav-h)+2.5rem)] pb-8 sm:pb-10"
      >
        <div data-hero-pending className="js-reveal-pending flex items-start justify-between gap-6">
          <p data-hero-fade className="label-mono max-w-[14rem] text-ivory/75">
            Private real estate advisory — Cairo, Dubai, London
          </p>
          <div data-hero-fade className="hidden text-right sm:block">
            <p className="label-mono text-ivory/50">Now presenting</p>
            <p className="label-mono mt-1 text-ivory">The Basalt House, New Cairo</p>
            <p className="label-mono mt-1 tabular-nums text-bronze-light">30.0074° N, 31.4913° E</p>
          </div>
        </div>

        <div>
          <h1
            data-hero-title
            data-hero-pending
            className="js-reveal-pending display-xxl -ml-[0.04em] text-ivory"
          >
            <span className="block">Beyond</span>
            <span className="block">
              the <em className="italic text-stone">address.</em>
            </span>
          </h1>

          <div data-hero-rule className="hairline mt-8 mb-6 origin-left text-ivory sm:mt-12" />

          <div
            data-hero-pending
            className="js-reveal-pending grid grid-cols-12 items-end gap-x-6 gap-y-8"
          >
            <p
              data-hero-fade
              className="col-span-12 max-w-md text-pretty text-[1.0625rem] leading-relaxed text-ivory/75 sm:col-span-6 lg:col-span-4"
            >
              Exceptional homes and considered property investments for a small circle of private
              clients across Egypt, the Gulf and London.
            </p>
            <div data-hero-fade className="col-span-12 sm:col-span-6 lg:col-span-4 lg:col-start-6">
              <Button href="/properties" size="lg">
                Discover properties
              </Button>
            </div>
            <div data-hero-fade className="col-span-12 hidden justify-end lg:col-span-3 lg:flex">
              <button
                type="button"
                onClick={() => scrollTo("#intro")}
                className="group flex items-center gap-4"
                aria-label="Scroll to introduction"
              >
                <span className="label-mono text-ivory/60 transition-colors group-hover:text-ivory">
                  Scroll to explore
                </span>
                <span className="relative block h-14 w-px overflow-hidden bg-ivory/15">
                  <span
                    data-hero-scroll-line
                    className="absolute inset-x-0 top-0 h-1/2 origin-top animate-[scroll-cue_2.4s_var(--ease-luxe)_infinite] bg-ivory"
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
