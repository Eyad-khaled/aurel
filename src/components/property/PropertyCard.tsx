import Image from "next/image";
import { LOCATION_NAMES } from "@/data/locations";
import { typeLabel } from "@/data/properties";
import { cn, formatArea, formatPriceShort } from "@/lib/utils";
import { TransitionLink } from "@/components/ui/TransitionLink";
import type { Property } from "@/types";

const STATUS_LABEL: Record<Property["status"], string | null> = {
  available: null,
  "off-market": "Off-market",
  "under-offer": "Under offer",
};

interface PropertyCardProps {
  property: Property;
  aspect?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  layout?: "grid" | "list";
}

/**
 * Image-led property card. On hover the second photograph wipes across the
 * first, the frame tightens and the reference number slides in.
 */
export function PropertyCard({
  property,
  aspect = "aspect-[4/5]",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  priority,
  className,
  layout = "grid",
}: PropertyCardProps) {
  const [cover, alternate] = property.gallery;
  const status = STATUS_LABEL[property.status];
  const href = `/properties/${property.slug}`;

  const media = (
    <div className={cn("relative overflow-hidden bg-graphite", layout === "grid" ? aspect : "aspect-[4/3] sm:aspect-[16/11]")}>
      <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover/card:scale-[1.04]">
        <Image src={cover.src} alt={cover.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
      {alternate && (
        <div className="absolute inset-0 [clip-path:inset(0_0_0_100%)] transition-[clip-path] duration-[1.1s] ease-[var(--ease-sharp)] group-hover/card:[clip-path:inset(0_0_0_0)]">
          <Image src={alternate.src} alt="" fill sizes={sizes} className="object-cover" />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
      <div className="absolute inset-x-4 top-4 flex items-start justify-between">
        <span className="label-mono rounded-full bg-ink/55 px-3 py-1.5 text-ivory backdrop-blur-md">
          {typeLabel(property.type)}
        </span>
        {status && (
          <span className="label-mono rounded-full bg-ivory px-3 py-1.5 text-ink">{status}</span>
        )}
      </div>
      <span className="label-mono absolute bottom-4 left-4 translate-y-3 text-ivory/90 opacity-0 transition-[opacity,translate] duration-700 ease-[var(--ease-luxe)] group-hover/card:translate-y-0 group-hover/card:opacity-100">
        Ref. {property.reference}
      </span>
    </div>
  );

  const meta = (
    <div className={cn("flex flex-col", layout === "grid" ? "pt-5" : "justify-between py-2")}>
      <div>
        <p className="label-mono mb-3 flex items-center gap-2 text-stone">
          <span>{LOCATION_NAMES[property.location]}</span>
          <span aria-hidden className="h-px w-4 bg-current opacity-50" />
          <span className="truncate">{property.district}</span>
        </p>
        <h3 className={cn("font-serif leading-[1.05] tracking-[-0.015em] text-ivory", layout === "grid" ? "text-[1.75rem] sm:text-[2rem]" : "text-[2rem] sm:text-[2.6rem]")}>
          <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-700 ease-[var(--ease-luxe)] group-hover/card:bg-[length:100%_1px]">
            {property.name}
          </span>
        </h3>
        {layout === "list" && (
          <p className="mt-4 hidden max-w-lg text-pretty text-[0.95rem] leading-relaxed text-ivory/60 sm:block">
            {property.tagline}
          </p>
        )}
      </div>
      <div className="mt-4 flex items-end justify-between gap-4 border-t border-ivory/10 pt-4">
        <p className="label-mono text-ivory/60">
          {property.bedrooms} Bed · {property.bathrooms} Bath · {formatArea(property.area)}
        </p>
        <p className="font-serif text-[1.35rem] leading-none text-ivory">{formatPriceShort(property.price)}</p>
      </div>
    </div>
  );

  return (
    <article className={cn("group/card", className)}>
      <TransitionLink
        href={href}
        transitionLabel={property.name}
        data-cursor="View"
        className={cn("block", layout === "list" && "grid gap-6 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] sm:gap-10")}
      >
        {media}
        {meta}
      </TransitionLink>
    </article>
  );
}
