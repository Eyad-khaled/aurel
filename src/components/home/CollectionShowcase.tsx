"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MOTION_QUERIES } from "@/lib/motion";
import { LOCATION_NAMES } from "@/data/locations";
import { PROPERTIES, typeLabel } from "@/data/properties";
import { formatPriceShort, pad } from "@/lib/utils";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TransitionLink } from "@/components/ui/TransitionLink";

const COLLECTION = PROPERTIES.filter((p) => !p.featured).slice(0, 7);

/**
 * Pinned horizontal gallery on desktop: vertical scroll drives the track
 * sideways. Below 1024px (or with reduced motion) it is a native, swipeable
 * scroll-snap row instead: no pinning, no hijacking.
 */
export function CollectionShowcase() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_QUERIES.motion} and ${MOTION_QUERIES.desktop}`, () => {
        const el = track.current;
        if (!el) return;
        const distance = () => el.scrollWidth - window.innerWidth;

        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        gsap.to("[data-collection-progress]", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: true,
          },
        });

        // Each photograph counter-drifts inside its frame as it crosses the screen.
        gsap.utils.toArray<HTMLElement>("[data-collection-img]").forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -8 },
            {
              xPercent: 8,
              ease: "none",
              scrollTrigger: {
                trigger: img.parentElement,
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      data-section="The collection"
      className="relative overflow-hidden bg-coal lg:h-screen"
    >
      <div
        ref={track}
        className="no-scrollbar flex h-full snap-x snap-mandatory items-center gap-6 overflow-x-auto px-[var(--gutter)] py-24 lg:snap-none lg:gap-10 lg:overflow-visible lg:py-0"
      >
        <div className="flex w-[82vw] shrink-0 snap-start flex-col justify-center gap-10 sm:w-[60vw] lg:w-[34vw] lg:pr-10">
          <Eyebrow index="03">The collection</Eyebrow>
          <h2 className="display-lg text-balance">
            Sixteen residences, <em className="italic text-stone">five markets.</em>
          </h2>
          <p className="max-w-sm text-pretty leading-relaxed text-ivory/60">
            Villas, penthouses and beach houses currently represented by AUREL. Scroll to move
            through the collection.
          </p>
          <ArrowLink href="/properties">Browse the full collection</ArrowLink>
        </div>

        {COLLECTION.map((p, i) => (
          <TransitionLink
            key={p.id}
            href={`/properties/${p.slug}`}
            transitionLabel={p.name}
            data-cursor="View"
            className="group/slide relative block w-[78vw] shrink-0 snap-start sm:w-[52vw] lg:w-[30vw]"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-graphite lg:aspect-auto lg:h-[64vh]">
              <div data-collection-img className="absolute -inset-x-[10%] inset-y-0">
                <Image
                  src={p.gallery[0].src}
                  alt={p.gallery[0].alt}
                  fill
                  sizes="(min-width: 1024px) 34vw, 80vw"
                  className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover/slide:scale-105"
                />
              </div>
              <span className="label-mono absolute top-4 left-4 text-ivory">{pad(i + 1)}</span>
            </div>
            <div className="mt-5 flex items-end justify-between gap-4">
              <div>
                <p className="label-mono text-stone">
                  {LOCATION_NAMES[p.location]} · {typeLabel(p.type)}
                </p>
                <h3 className="mt-2 font-serif text-[1.75rem] leading-tight">{p.name}</h3>
              </div>
              <p className="font-serif text-xl text-ivory/80">{formatPriceShort(p.price)}</p>
            </div>
          </TransitionLink>
        ))}

        <div className="w-px shrink-0 lg:w-[10vw]" aria-hidden />
      </div>

      <div className="pointer-events-none absolute inset-x-[var(--gutter)] bottom-10 hidden items-center gap-6 lg:flex">
        <span className="label-mono text-ivory/50">Collection</span>
        <span className="relative h-px flex-1 bg-ivory/15">
          <span data-collection-progress className="absolute inset-0 origin-left scale-x-0 bg-bronze-light" />
        </span>
        <span className="label-mono text-ivory/50">{pad(COLLECTION.length)} homes</span>
      </div>
    </section>
  );
}
