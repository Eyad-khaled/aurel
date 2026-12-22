import type { Location, LocationSlug } from "@/types";
import { IMAGES as I } from "./images";

export const LOCATIONS: Location[] = [
  {
    slug: "new-cairo",
    name: "New Cairo",
    country: "Egypt",
    coordinates: "30.0300° N, 31.4700° E",
    timezone: "Africa/Cairo",
    headline: "The capital's quiet east.",
    intro:
      "Planned on the high plateau east of the historic city, New Cairo has become the preferred address for families who want space, schools and privacy within reach of the new administrative capital.",
    lifestyle:
      "Life here is organised around gated communities with mature landscaping, international schools and a growing scene of design-led restaurants and galleries. The air is cleaner, the streets wider, and the best villas sit on generous plots rarely found closer to the Nile.",
    hero: I.cairoCitadel,
    highlights: [
      { title: "Fifth Settlement", text: "The established heart of New Cairo, with the deepest stock of large villas." },
      { title: "Mivida & Katameya", text: "Mature compounds with parkland, golf and strong resale liquidity." },
      { title: "Education corridor", text: "Home to the American University in Cairo and leading international schools." },
    ],
    facts: [
      { label: "Typical villa plot", value: "1,000–2,000 m²" },
      { label: "To Downtown Cairo", value: "35 min" },
      { label: "To Cairo Intl. Airport", value: "20 min" },
    ],
  },
  {
    slug: "sheikh-zayed",
    name: "Sheikh Zayed",
    country: "Egypt",
    coordinates: "30.0400° N, 30.9800° E",
    timezone: "Africa/Cairo",
    headline: "Green, low-rise living beside the pyramids.",
    intro:
      "West of the Nile and minutes from the Giza plateau, Sheikh Zayed City pairs low-density compounds and golf courses with some of the region's most interesting new residential architecture.",
    lifestyle:
      "Weekends move between the fairways of Allegria, the cafés of Arkan Plaza and the open desert beyond. It is a calmer, greener counterpoint to the east of the city, favoured by families and by buyers who value land and light.",
    hero: I.pyramidsDusk,
    highlights: [
      { title: "Allegria & Westown", text: "Golf-course living with architect-designed villas." },
      { title: "Arkan Plaza", text: "The district's social centre of restaurants, retail and culture." },
      { title: "The Grand Egyptian Museum", text: "Ten minutes away, anchoring a new cultural quarter." },
    ],
    facts: [
      { label: "Typical villa plot", value: "900–2,500 m²" },
      { label: "To Giza Pyramids", value: "15 min" },
      { label: "To Sphinx Intl. Airport", value: "20 min" },
    ],
  },
  {
    slug: "north-coast",
    name: "North Coast",
    country: "Egypt",
    coordinates: "31.0500° N, 28.2000° E",
    timezone: "Africa/Cairo",
    headline: "Two hundred kilometres of white sand.",
    intro:
      "The Mediterranean coast west of Alexandria, known simply as the Sahel, has evolved from a summer retreat into one of the Mediterranean's most dynamic second-home markets.",
    lifestyle:
      "Turquoise water, white sand and long evenings define the season, which now stretches from spring into late autumn. With major investment at Ras El Hekma, year-round infrastructure is arriving fast, and first-line properties are becoming genuinely scarce.",
    hero: I.coastSunset,
    highlights: [
      { title: "Ras El Hekma", text: "The coast's headline development zone, with a protected bay." },
      { title: "Almaza Bay", text: "Natural dunes and some of the clearest water on the coast." },
      { title: "Sidi Abdel Rahman", text: "Established, low-density and close to the lagoon." },
    ],
    facts: [
      { label: "Season", value: "April – November" },
      { label: "From Cairo", value: "3 hrs by road" },
      { label: "Nearest airport", value: "El Alamein Intl." },
    ],
  },
  {
    slug: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    coordinates: "25.2048° N, 55.2708° E",
    timezone: "Asia/Dubai",
    headline: "A global address, built at speed.",
    intro:
      "Dubai has matured into one of the world's most liquid prime residential markets, attracting buyers from more than a hundred countries with its tax environment, connectivity and quality of life.",
    lifestyle:
      "Beach clubs on the Palm, galleries in Alserkal Avenue, Michelin-starred dining in DIFC and the quiet lakes of Emirates Hills. Dubai rewards buyers who know which streets, towers and floors will hold their value.",
    hero: I.dubaiSkyline,
    highlights: [
      { title: "Palm Jumeirah", text: "Frond villas with private beaches and skyline views." },
      { title: "Emirates Hills", text: "Dubai's most exclusive gated villa community." },
      { title: "Downtown & Marina", text: "Branded and full-floor residences with hotel services." },
    ],
    facts: [
      { label: "Income tax", value: "0%" },
      { label: "Golden Visa", value: "From AED 2M" },
      { label: "Flight to London", value: "7 hrs" },
    ],
  },
  {
    slug: "london",
    name: "London",
    country: "United Kingdom",
    coordinates: "51.5072° N, 0.1276° W",
    timezone: "Europe/London",
    headline: "The enduring market.",
    intro:
      "Prime Central London remains the benchmark for long-term capital preservation, combining legal certainty, world-class education and a depth of architecture that no other city can match.",
    lifestyle:
      "Garden squares in Kensington, the quiet mews of Mayfair, new riverside towers at Nine Elms. London offers every register of city life, and a resale market that has absorbed every cycle for three centuries.",
    hero: I.londonThames,
    highlights: [
      { title: "Mayfair & Belgravia", text: "Lateral apartments and stucco houses on garden squares." },
      { title: "Kensington", text: "Detached houses and large gardens near the parks." },
      { title: "Nine Elms & the river", text: "New-build penthouses with Thames views." },
    ],
    facts: [
      { label: "Legal system", value: "English common law" },
      { label: "Top schools", value: "30+ within 5 miles" },
      { label: "To Dubai", value: "7 hrs" },
    ],
  },
];

export const LOCATION_NAMES: Record<LocationSlug, string> = Object.fromEntries(
  LOCATIONS.map((l) => [l.slug, l.name]),
) as Record<LocationSlug, string>;

export const getLocation = (slug: LocationSlug) =>
  LOCATIONS.find((l) => l.slug === slug)!;

export const isLocationSlug = (value: string | null): value is LocationSlug =>
  !!value && LOCATIONS.some((l) => l.slug === value);
