import { getFeaturedProperties } from "@/data/properties";
import { Reveal } from "@/components/motion/Reveal";
import { PropertyCard } from "@/components/property/PropertyCard";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

/** Asymmetric editorial grid: each card gets its own proportion and offset. */
const LAYOUT = [
  { cell: "lg:col-span-7", aspect: "aspect-[4/3]", sizes: "(min-width: 1024px) 58vw, 100vw" },
  { cell: "lg:col-span-4 lg:col-start-9 lg:mt-48", aspect: "aspect-[3/4]", sizes: "(min-width: 1024px) 33vw, 100vw" },
  { cell: "lg:col-span-4 lg:col-start-2 lg:-mt-24", aspect: "aspect-[4/5]", sizes: "(min-width: 1024px) 33vw, 100vw" },
  { cell: "lg:col-span-6 lg:col-start-7 lg:mt-16", aspect: "aspect-[5/4]", sizes: "(min-width: 1024px) 50vw, 100vw" },
];

export function FeaturedProperties() {
  const featured = getFeaturedProperties().slice(0, LAYOUT.length);

  return (
    <section data-section="Selected residences" className="relative py-28 sm:py-40">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="Selected residences"
          title={
            <>
              Homes we would choose <em className="italic text-stone">for ourselves.</em>
            </>
          }
          aside={
            <div className="flex flex-col gap-8">
              <p className="max-w-sm text-pretty leading-relaxed text-ivory/65">
                A small selection from our current portfolio. Every home is visited, assessed and
                photographed by our own team before it is presented.
              </p>
              <ArrowLink href="/properties">View all properties</ArrowLink>
            </div>
          }
        />

        <Reveal className="mt-20 grid grid-cols-1 gap-x-6 gap-y-16 sm:mt-28 sm:grid-cols-2 lg:grid-cols-12" stagger={0.14} y={80}>
          {featured.map((property, i) => (
            <div key={property.id} data-reveal className={cn(LAYOUT[i].cell, i === 1 && "sm:mt-24 lg:mt-48")}>
              <PropertyCard property={property} aspect={LAYOUT[i].aspect} sizes={LAYOUT[i].sizes} />
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
