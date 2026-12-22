import Image from "next/image";
import { getPropertiesByLocation } from "@/data/properties";
import { formatPriceShort, pad } from "@/lib/utils";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { PropertyCard } from "@/components/property/PropertyCard";
import { Button } from "@/components/ui/Button";
import type { Location } from "@/types";

/** One location as a magazine chapter: full-bleed opener, then editorial body. */
export function LocationChapter({ location, index }: { location: Location; index: number }) {
  const properties = getPropertiesByLocation(location.slug);
  const featured = [...properties].sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 2);
  const prices = properties.map((p) => p.price);
  const from = Math.min(...prices);

  return (
    <section id={location.slug} data-section={location.name} className="relative scroll-mt-0">
      {/* Opener */}
      <div className="relative isolate flex min-h-[100svh] items-end overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Parallax speed={10} className="absolute -inset-y-[12%] inset-x-0">
            <Image src={location.hero.src} alt={location.hero.alt} fill sizes="100vw" className="object-cover" />
          </Parallax>
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/20" />
        </div>
        <div className="container-x pb-12 sm:pb-16">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <p className="label-mono text-ivory/75">
              Chapter {pad(index + 1)} · {location.country}
            </p>
            <p className="label-mono tabular-nums text-bronze-light">{location.coordinates}</p>
          </div>
          <SplitReveal as="h2" type="chars" stagger={0.03} className="display-xxl mt-6">
            {location.name}
          </SplitReveal>
          <p className="mt-6 font-serif text-[clamp(1.4rem,2.4vw,2.2rem)] text-ivory/85 italic">{location.headline}</p>
        </div>
      </div>

      {/* Body */}
      <div className="container-x grid grid-cols-12 gap-x-6 gap-y-14 py-24 sm:py-32">
        <div className="col-span-12 lg:col-span-7">
          <SplitReveal as="p" className="display-sm text-pretty">
            {location.intro}
          </SplitReveal>
          <Reveal>
            <p className="mt-10 max-w-2xl text-pretty text-[1.0625rem] leading-relaxed text-ivory/65">{location.lifestyle}</p>
          </Reveal>
        </div>

        <Reveal as="dl" className="col-span-12 grid grid-cols-2 gap-px self-start bg-ivory/10 lg:col-span-4 lg:col-start-9" stagger={0.06} y={20}>
          {[
            { label: "Residences", value: pad(properties.length) },
            { label: "Guide from", value: formatPriceShort(from) },
            ...location.facts.slice(0, 2),
          ].map((fact) => (
            <div key={fact.label} data-reveal className="bg-ink py-6 pr-4">
              <dt className="label-mono text-stone">{fact.label}</dt>
              <dd className="mt-3 font-serif text-2xl leading-tight">{fact.value}</dd>
            </div>
          ))}
        </Reveal>

        <div className="col-span-12">
          <p className="label-mono mb-6 text-stone">Neighbourhood highlights</p>
          <Reveal as="ul" className="grid border-t border-ivory/12 md:grid-cols-3" stagger={0.1}>
            {location.highlights.map((h, i) => (
              <li key={h.title} data-reveal className="border-b border-ivory/12 py-8 md:border-b-0 md:py-10 md:pr-8 md:not-first:border-l md:not-first:pl-8">
                <span className="label-mono text-bronze-light">{pad(i + 1)}</span>
                <h3 className="mt-4 font-serif text-[1.75rem] leading-tight">{h.title}</h3>
                <p className="mt-3 max-w-sm leading-relaxed text-ivory/60">{h.text}</p>
              </li>
            ))}
          </Reveal>
        </div>

        <div className="col-span-12 mt-6">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <p className="label-mono text-stone">Currently represented in {location.name}</p>
            <Button href={`/properties?location=${location.slug}`} variant="outline">
              View all {properties.length} in {location.name}
            </Button>
          </div>
          <Reveal className="grid gap-x-6 gap-y-14 md:grid-cols-2" stagger={0.12} y={60}>
            {featured.map((p, i) => (
              <div key={p.id} data-reveal className={i === 1 ? "md:mt-24" : undefined}>
                <PropertyCard property={p} aspect={i === 0 ? "aspect-[4/3]" : "aspect-[4/5]"} sizes="(min-width: 768px) 50vw, 100vw" />
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
