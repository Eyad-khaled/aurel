"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { LOCATIONS } from "@/data/locations";
import { getPropertiesByLocation } from "@/data/properties";
import { cn, pad } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TransitionLink } from "@/components/ui/TransitionLink";

/**
 * An index of markets. Hovering or focusing a row wipes its photograph into the
 * frame; every row leads to the property search pre-filtered to that market.
 */
export function LocationsExplorer() {
  const [active, setActive] = useState(0);
  const frame = useRef<HTMLDivElement>(null);
  const previous = useRef(0);

  useGSAP(
    () => {
      if (previous.current === active) return;
      const layers = gsap.utils.toArray<HTMLElement>("[data-location-layer]");
      const incoming = layers[active];
      layers.forEach((layer, i) => gsap.set(layer, { zIndex: i === active ? 2 : i === previous.current ? 1 : 0 }));
      gsap.fromTo(
        incoming,
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "expo.inOut", overwrite: true },
      );
      gsap.fromTo(incoming.querySelector("img"), { scale: 1.25 }, { scale: 1, duration: 1.6, ease: "expo.out" });
      previous.current = active;
    },
    { scope: frame, dependencies: [active] },
  );

  const current = LOCATIONS[active];

  return (
    <section data-section="Locations" className="relative bg-ivory py-28 text-ink sm:py-40">
      <div className="container-x">
        <SectionHeading
          index="05"
          eyebrow="Where we work"
          title={
            <>
              Five markets, <em className="italic text-bronze">known intimately.</em>
            </>
          }
          titleClassName="text-ink"
          className="[&_p]:text-ash"
          aside={
            <p className="max-w-sm text-pretty leading-relaxed text-ink/65">
              We work only where we have lived, bought and built relationships over many years.
              Select a market to see what we currently represent there.
            </p>
          }
        />

        <div className="mt-20 grid grid-cols-12 gap-x-6 gap-y-12 sm:mt-28">
          <Reveal as="ul" className="col-span-12 border-t border-ink/15 lg:col-span-7" stagger={0.07}>
            {LOCATIONS.map((location, i) => {
              const count = getPropertiesByLocation(location.slug).length;
              const isActive = i === active;
              return (
                <li key={location.slug} data-reveal className="border-b border-ink/15">
                  <TransitionLink
                    href={`/properties?location=${location.slug}`}
                    transitionLabel={`${location.name} properties`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    data-cursor="Explore"
                    className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-x-4 py-6 sm:grid-cols-[4rem_1fr_auto_auto] sm:py-8"
                  >
                    <span className={cn("label-mono transition-colors duration-500", isActive ? "text-bronze" : "text-ash")}>
                      {pad(i + 1)}
                    </span>
                    <span className="flex items-center gap-4">
                      <span className="relative size-14 shrink-0 overflow-hidden sm:hidden">
                        <Image src={location.hero.src} alt="" fill sizes="56px" className="object-cover" />
                      </span>
                      <span
                        className={cn(
                          "font-serif text-[clamp(2rem,5vw,4.25rem)] leading-none tracking-[-0.02em] transition-[color,translate] duration-700 ease-[var(--ease-luxe)]",
                          isActive ? "translate-x-0 text-ink sm:translate-x-3" : "text-ink/35",
                        )}
                      >
                        {location.name}
                      </span>
                    </span>
                    <span className="label-mono hidden text-ash sm:block">
                      {location.country}
                    </span>
                    <span className="flex items-center gap-3 justify-self-end">
                      <span className="label-mono tabular-nums text-ink/70">{pad(count)}</span>
                      <span
                        className={cn(
                          "flex size-9 items-center justify-center rounded-full border transition-all duration-500",
                          isActive ? "border-ink bg-ink text-ivory" : "border-ink/20 text-ink",
                        )}
                      >
                        <ArrowUpRight strokeWidth={1.25} className="size-4" />
                      </span>
                    </span>
                  </TransitionLink>
                </li>
              );
            })}
          </Reveal>

          <div className="col-span-12 hidden lg:col-span-5 lg:block">
            <div className="sticky top-[calc(var(--nav-h)+2rem)]">
              <div ref={frame} className="relative aspect-[4/5] overflow-hidden bg-parchment">
                {LOCATIONS.map((location, i) => (
                  <div
                    key={location.slug}
                    data-location-layer
                    className="absolute inset-0 overflow-hidden"
                    style={{ zIndex: i === 0 ? 2 : 0 }}
                  >
                    <Image
                      src={location.hero.src}
                      alt={location.hero.alt}
                      fill
                      sizes="(min-width: 1024px) 40vw, 1px"
                      className="object-cover"
                    />
                  </div>
                ))}
                <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-ink/70 to-transparent p-6 text-ivory">
                  <p className="label-mono tabular-nums text-ivory/80">{current.coordinates}</p>
                  <p className="mt-2 font-serif text-2xl italic">{current.headline}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
