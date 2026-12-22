"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { MOTION_QUERIES } from "@/lib/motion";
import { IMAGES } from "@/data/images";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowLink } from "@/components/ui/ArrowLink";

/**
 * The brand statement, read at the pace of the scroll: each word brightens
 * from stone to ink as the paragraph passes through the viewport.
 */
export function Intro() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_QUERIES.motion, () => {
        const split = SplitText.create("[data-intro-text]", { type: "words", autoSplit: true, onSplit(self) {
          return gsap.fromTo(
            self.words,
            { opacity: 0.14 },
            {
              opacity: 1,
              stagger: 0.08,
              ease: "none",
              scrollTrigger: {
                trigger: "[data-intro-text]",
                start: "top 80%",
                end: "bottom 45%",
                scrub: true,
              },
            },
          );
        } });
        return () => split.revert();
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="intro"
      data-section="The firm"
      className="relative bg-ivory py-28 text-ink sm:py-40"
    >
      <div className="container-x grid grid-cols-12 gap-x-6 gap-y-14">
        <div className="col-span-12 lg:col-span-3">
          <Eyebrow index="01" className="text-ash">
            The firm
          </Eyebrow>
        </div>

        <div className="col-span-12 lg:col-span-9">
          <p data-intro-text className="display-md text-pretty text-ink">
            AUREL advises a small circle of families, founders and investors on the homes that shape
            their lives: in Cairo, on the Mediterranean, in Dubai and in London. We believe the
            finest properties are defined less by their address than by{" "}
            <em className="italic text-bronze">everything beyond it.</em>
          </p>

          <div className="mt-20 grid grid-cols-12 gap-x-6 gap-y-10 sm:mt-28">
            <ImageReveal
              src={IMAGES.whiteGeometry.src}
              alt={IMAGES.whiteGeometry.alt}
              sizes="(min-width: 1024px) 25vw, 50vw"
              parallax={8}
              className="col-span-6 aspect-[3/4] sm:col-span-4"
            />
            <div className="col-span-12 flex flex-col justify-between gap-10 sm:col-span-7 sm:col-start-6 lg:col-span-6 lg:col-start-7">
              <p className="max-w-md text-pretty text-[1.0625rem] leading-relaxed text-ink/70">
                Founded in 2011, we remain deliberately small. Each client works with a single
                partner who knows the market, the architecture and the people, and who will
                tell you honestly when a home is not right.
              </p>
              <dl className="grid grid-cols-3 gap-6 border-t border-ink/15 pt-6">
                {[
                  ["Founded", "2011"],
                  ["Markets", "05"],
                  ["Offices", "03"],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="label-mono text-ash">{label}</dt>
                    <dd className="mt-2 font-serif text-3xl sm:text-4xl">{value}</dd>
                  </div>
                ))}
              </dl>
              <ArrowLink href="/about" className="text-ink">
                Our approach
              </ArrowLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
