import type { Metadata } from "next";
import { Suspense } from "react";
import { PROPERTIES } from "@/data/properties";
import { PropertiesExplorer } from "@/components/property/PropertiesExplorer";
import { PropertyCard } from "@/components/property/PropertyCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { FinalCta } from "@/components/home/FinalCta";

export const metadata: Metadata = {
  title: "Properties",
  description: "Villas, penthouses, apartments, mansions and beach houses in New Cairo, Sheikh Zayed, the North Coast, Dubai and London.",
};

/** Static fallback while search params resolve: the full, unfiltered collection. */
function ExplorerFallback() {
  return (
    <section className="container-x grid gap-x-6 gap-y-16 pt-14 pb-28 sm:grid-cols-2 lg:grid-cols-3">
      {PROPERTIES.map((p) => (
        <PropertyCard key={p.id} property={p} />
      ))}
    </section>
  );
}

export default function PropertiesPage() {
  return (
    <div data-page="properties">
      <PageHeader
        eyebrow="The collection"
        title={
          <>
            Homes of <em className="italic text-stone">consequence.</em>
          </>
        }
        intro="Sixteen residences currently represented by AUREL across Egypt, the UAE and the United Kingdom. Search by name or district, or refine by market, type and price."
        meta={
          <p className="label-mono leading-relaxed text-stone">
            Further homes are available privately.
            <br />
            Ask your advisor for the off-market list.
          </p>
        }
      />
      <Suspense fallback={<ExplorerFallback />}>
        <PropertiesExplorer />
      </Suspense>
      <FinalCta
        eyebrow="Private search"
        title={
          <>
            Not seeing it? <em className="italic text-stone">We will find it.</em>
          </>
        }
      />
    </div>
  );
}
