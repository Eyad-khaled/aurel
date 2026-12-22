import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowUpDown,
  Car,
  Clapperboard,
  ConciergeBell,
  Dumbbell,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  Sunset,
  TreePalm,
  Trees,
  Users,
  Waves,
  Wine,
  type LucideIcon,
} from "lucide-react";
import { getLocation } from "@/data/locations";
import { TEAM } from "@/data/company";
import {
  AMENITY_LABELS,
  PROPERTIES,
  getAdjacentProperty,
  getPropertyBySlug,
  getSimilarProperties,
  typeLabel,
} from "@/data/properties";
import { formatArea, formatPrice, pad } from "@/lib/utils";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { CoordinateMap } from "@/components/property/CoordinateMap";
import { PropertyCard } from "@/components/property/PropertyCard";
import { PropertyGallery } from "@/components/property/PropertyGallery";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TransitionLink } from "@/components/ui/TransitionLink";
import type { AmenityKey } from "@/types";

const AMENITY_ICONS: Record<AmenityKey, LucideIcon> = {
  pool: Waves,
  gym: Dumbbell,
  spa: Sparkles,
  cinema: Clapperboard,
  garden: Trees,
  concierge: ConciergeBell,
  parking: Car,
  "smart-home": Smartphone,
  "sea-view": Sunset,
  "wine-cellar": Wine,
  terrace: Sun,
  security: ShieldCheck,
  "staff-quarters": Users,
  "beach-access": TreePalm,
  elevator: ArrowUpDown,
};

const OFFICE_FOR: Record<string, string> = { dubai: "Dubai", london: "London" };

// Every valid slug is prerendered by generateStaticParams; unknown slugs render
// the not-found page. Reading params at the top level is therefore intentional.
export const instant = false;

export function generateStaticParams() {
  return PROPERTIES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/properties/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) return { title: "Property not found" };
  return {
    title: property.name,
    description: property.tagline,
    openGraph: { images: [{ url: `${property.gallery[0].src}?w=1200&q=75&auto=format&fit=crop` }] },
  };
}

export default async function PropertyPage({ params }: PageProps<"/properties/[slug]">) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) notFound();

  const location = getLocation(property.location);
  const similar = getSimilarProperties(property);
  const next = getAdjacentProperty(property);
  const advisor =
    TEAM.find((m) => m.office === (OFFICE_FOR[property.location] ?? "Cairo") && m.role.startsWith("Director")) ??
    TEAM[1];
  const [cover, ...rest] = property.gallery;

  const specs = [
    { label: "Type", value: typeLabel(property.type) },
    { label: "Bedrooms", value: pad(property.bedrooms) },
    { label: "Bathrooms", value: pad(property.bathrooms) },
    { label: "Interior", value: formatArea(property.area) },
    { label: "Plot", value: property.plot ? formatArea(property.plot) : "N/A" },
    { label: "Completed", value: String(property.yearCompleted) },
  ];

  return (
    <article data-page="property">
      {/* Hero */}
      <header className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
        <div className="absolute inset-0">
          <Parallax speed={8} className="absolute -inset-y-[10%] inset-x-0">
            <Image src={cover.src} alt={cover.alt} fill priority sizes="100vw" className="object-cover" />
          </Parallax>
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/30" />
        </div>
        <div className="container-x relative pt-[calc(var(--nav-h)+3rem)] pb-10 sm:pb-14">
          <Reveal y={12}>
            <nav aria-label="Breadcrumb" className="label-mono flex flex-wrap items-center gap-2 text-ivory/65">
              <TransitionLink href="/properties" className="link-underline hover:text-ivory">
                Properties
              </TransitionLink>
              <span aria-hidden>/</span>
              <TransitionLink href={`/properties?location=${location.slug}`} className="link-underline hover:text-ivory">
                {location.name}
              </TransitionLink>
              <span aria-hidden>/</span>
              <span className="text-ivory">{property.reference}</span>
            </nav>
          </Reveal>
          <SplitReveal as="h1" trigger="load" type="lines" delay={0.1} className="display-xl mt-8 max-w-[13ch] text-balance">
            {property.name}
          </SplitReveal>
          <Reveal className="mt-10 grid grid-cols-12 items-end gap-x-6 gap-y-8 border-t border-ivory/15 pt-8" delay={0.35}>
            <p data-reveal className="col-span-12 max-w-lg text-pretty text-[1.0625rem] leading-relaxed text-ivory/75 md:col-span-6">
              {property.tagline}
            </p>
            <div data-reveal className="col-span-6 md:col-span-3">
              <p className="label-mono text-stone">{property.district}</p>
              <p className="label-mono mt-1 tabular-nums text-bronze-light">{property.coordinates}</p>
            </div>
            <div data-reveal className="col-span-6 text-right md:col-span-3">
              <p className="label-mono text-stone">
                {property.status === "available" ? "Guide price" : property.status === "off-market" ? "Off-market · Guide" : "Under offer"}
              </p>
              <p className="mt-1 font-serif text-[clamp(1.75rem,3vw,2.75rem)] leading-none">{formatPrice(property.price)}</p>
            </div>
          </Reveal>
        </div>
      </header>

      {/* Specifications */}
      <section aria-label="Specifications" className="border-b border-ivory/10">
        <Reveal as="dl" className="container-x" stagger={0.06} y={20}>
          <div className="grid grid-cols-2 gap-px bg-ivory/10 sm:grid-cols-3 lg:grid-cols-6">
          {specs.map((spec) => (
            <div key={spec.label} data-reveal className="bg-ink py-8 pr-4 pl-4 first:pl-0 sm:pl-6">
              <dt className="label-mono text-stone">{spec.label}</dt>
              <dd className="mt-3 font-serif text-[1.75rem] leading-none">{spec.value}</dd>
            </div>
          ))}
          </div>
        </Reveal>
      </section>

      {/* Overview & features */}
      <section className="py-24 sm:py-36">
        <div className="container-x grid grid-cols-12 gap-x-6 gap-y-16">
          <div className="col-span-12 lg:col-span-7">
            <Eyebrow index="01" className="mb-10">
              The residence
            </Eyebrow>
            <SplitReveal as="p" className="display-md text-pretty">
              {property.description[0]}
            </SplitReveal>
            {property.description.slice(1).map((paragraph) => (
              <Reveal key={paragraph.slice(0, 24)}>
                <p className="mt-10 max-w-2xl text-pretty text-[1.0625rem] leading-relaxed text-ivory/65">{paragraph}</p>
              </Reveal>
            ))}
          </div>
          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
              <p className="label-mono mb-6 text-stone">Architectural features</p>
              <Reveal as="ul" className="border-t border-ivory/12" stagger={0.07}>
                {property.features.map((feature, i) => (
                  <li key={feature} data-reveal className="flex gap-5 border-b border-ivory/12 py-5">
                    <span className="label-mono pt-1 text-bronze-light">{pad(i + 1)}</span>
                    <span className="text-[1.0625rem] text-ivory/85">{feature}</span>
                  </li>
                ))}
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section aria-label="Gallery" className="pb-24 sm:pb-36">
        <div className="container-x">
          <div className="mb-10 flex items-end justify-between gap-6">
            <Eyebrow index="02">Gallery</Eyebrow>
            <p className="label-mono text-ivory/50">{pad(property.gallery.length)} photographs · Select to enlarge</p>
          </div>
          <PropertyGallery photos={[cover, ...rest]} title={property.name} />
        </div>
      </section>

      {/* Amenities */}
      <section className="bg-ivory py-24 text-ink sm:py-36">
        <div className="container-x grid grid-cols-12 gap-x-6 gap-y-12">
          <div className="col-span-12 lg:col-span-4">
            <Eyebrow index="03" className="mb-8 text-ash">
              Amenities
            </Eyebrow>
            <SplitReveal as="h2" className="display-md text-balance">
              Everything the day <em className="italic text-bronze">asks of a home.</em>
            </SplitReveal>
          </div>
          <Reveal as="ul" className="col-span-12 grid grid-cols-2 gap-px border border-ink/12 bg-ink/12 sm:grid-cols-3 lg:col-span-7 lg:col-start-6" stagger={0.05} y={20}>
            {property.amenities.map((key) => {
              const Icon = AMENITY_ICONS[key];
              return (
                <li key={key} data-reveal className="flex flex-col gap-6 bg-ivory p-6 sm:p-8">
                  <Icon strokeWidth={1} className="size-7 text-bronze" aria-hidden />
                  <span className="text-[0.975rem] text-ink/85">{AMENITY_LABELS[key]}</span>
                </li>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* Location */}
      <section className="py-24 sm:py-36">
        <div className="container-x grid grid-cols-12 gap-x-6 gap-y-14">
          <div className="col-span-12 md:col-span-6 lg:col-span-5">
            <CoordinateMap coordinates={property.coordinates} label={`${property.district}, ${location.name}`} />
          </div>
          <div className="col-span-12 flex flex-col justify-between gap-12 md:col-span-6 lg:col-span-6 lg:col-start-7">
            <div>
              <Eyebrow index="04" className="mb-8">
                The location
              </Eyebrow>
              <SplitReveal as="h2" className="display-md text-balance">
                {location.headline}
              </SplitReveal>
              <p className="mt-8 max-w-lg text-pretty leading-relaxed text-ivory/65">{location.intro}</p>
            </div>
            <Reveal as="dl" className="grid grid-cols-3 gap-4 border-t border-ivory/12 pt-6" stagger={0.08}>
              {location.facts.map((fact) => (
                <div key={fact.label} data-reveal>
                  <dt className="label-mono text-stone">{fact.label}</dt>
                  <dd className="mt-2 font-serif text-xl leading-tight sm:text-2xl">{fact.value}</dd>
                </div>
              ))}
            </Reveal>
            <ArrowLink href="/locations">Explore {location.name}</ArrowLink>
          </div>
        </div>
      </section>

      {/* Inquiry */}
      <section className="border-y border-ivory/10 bg-coal py-24 sm:py-32">
        <div className="container-x grid grid-cols-12 items-center gap-x-6 gap-y-12">
          <div className="col-span-12 lg:col-span-7">
            <p className="label-mono mb-8 text-stone">Ref. {property.reference} · Private viewing</p>
            <SplitReveal as="h2" className="display-lg text-balance">
              Arrange a <em className="italic text-stone">private viewing.</em>
            </SplitReveal>
            <div className="mt-12 flex flex-wrap gap-4">
              <Button href={`/contact?property=${property.slug}&type=buying`} size="lg">
                Enquire about this home
              </Button>
              <Button href={`/contact?type=selling`} variant="outline" size="lg" icon={false}>
                Sell a similar home
              </Button>
            </div>
          </div>
          <Reveal className="col-span-12 flex items-center gap-6 lg:col-span-4 lg:col-start-9">
            <div className="relative size-24 shrink-0 overflow-hidden rounded-full bg-graphite">
              <Image src={advisor.portrait.src} alt={advisor.portrait.alt} fill sizes="96px" className="object-cover grayscale" />
            </div>
            <div>
              <p className="label-mono text-stone">Your advisor</p>
              <p className="mt-2 font-serif text-2xl">{advisor.name}</p>
              <p className="mt-1 text-sm text-ivory/60">{advisor.role}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Similar */}
      <section className="py-24 sm:py-36">
        <div className="container-x">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow index="05" className="mb-8">
                You may also consider
              </Eyebrow>
              <SplitReveal as="h2" className="display-md">
                Similar residences
              </SplitReveal>
            </div>
            <ArrowLink href="/properties">All properties</ArrowLink>
          </div>
          <Reveal className="grid gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-3" stagger={0.12} y={60}>
            {similar.map((p) => (
              <div key={p.id} data-reveal>
                <PropertyCard property={p} />
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Next property */}
      <TransitionLink
        href={`/properties/${next.slug}`}
        transitionLabel={next.name}
        data-cursor="Next"
        className="group relative block overflow-hidden"
      >
        <div className="absolute inset-0">
          <Image
            src={next.gallery[0].src}
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-40 transition-[opacity,scale] duration-[1.4s] ease-[var(--ease-luxe)] group-hover:scale-105 group-hover:opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink to-ink/30" />
        </div>
        <div className="container-x relative flex min-h-[60vh] flex-col justify-end py-16">
          <p className="label-mono text-stone">Next residence · {getLocation(next.location).name}</p>
          <p className="display-xl mt-6 transition-transform duration-1000 ease-[var(--ease-luxe)] group-hover:translate-x-4">
            {next.name}
          </p>
        </div>
      </TransitionLink>
    </article>
  );
}
