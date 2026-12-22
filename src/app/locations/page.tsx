import type { Metadata } from "next";
import { LOCATIONS } from "@/data/locations";
import { pad } from "@/lib/utils";
import { FinalCta } from "@/components/home/FinalCta";
import { LocationChapter } from "@/components/location/LocationChapter";
import { LocationIndex } from "@/components/location/LocationIndex";
import { PageHeader } from "@/components/ui/PageHeader";
import { TransitionLink } from "@/components/ui/TransitionLink";

export const metadata: Metadata = {
  title: "Locations",
  description: "New Cairo, Sheikh Zayed, the North Coast, Dubai and London: the five markets where AUREL advises.",
};

export default function LocationsPage() {
  return (
    <div data-page="locations">
      <PageHeader
        eyebrow="Locations"
        title={
          <>
            Five places, <em className="italic text-stone">one standard.</em>
          </>
        }
        intro="We work only in markets we know from the inside: the streets, the builders, the schools and the people. An atlas of where we work, and why."
        meta={
          <ol className="flex flex-col">
            {LOCATIONS.map((l, i) => (
              <li key={l.slug} className="border-b border-ivory/10 last:border-0">
                <TransitionLink href={`#${l.slug}`} className="group flex items-baseline justify-between py-2.5">
                  <span className="label-mono text-bronze-light">{pad(i + 1)}</span>
                  <span className="font-serif text-xl transition-transform duration-500 group-hover:-translate-x-2">{l.name}</span>
                </TransitionLink>
              </li>
            ))}
          </ol>
        }
      />
      <div className="mt-24 sm:mt-32">
        {LOCATIONS.map((location, i) => (
          <LocationChapter key={location.slug} location={location} index={i} />
        ))}
      </div>
      <LocationIndex items={LOCATIONS.map(({ slug, name }) => ({ slug, name }))} />
      <FinalCta
        eyebrow="Beyond these five"
        title={
          <>
            Considering somewhere <em className="italic text-stone">else?</em>
          </>
        }
      />
    </div>
  );
}
