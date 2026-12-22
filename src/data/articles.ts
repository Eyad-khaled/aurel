import type { Article, ArticleCategory } from "@/types";
import { IMAGES as I } from "./images";

export const ARTICLE_CATEGORIES: ArticleCategory[] = [
  "Market Report",
  "Investment",
  "Architecture",
  "Perspective",
];

export const ARTICLES: Article[] = [
  {
    slug: "the-quiet-premium",
    title: "The Quiet Premium: why discretion now commands value",
    excerpt:
      "At the top of the market, the most valuable homes are increasingly the ones that never appear on a portal. We look at why, and at what it means for buyers and sellers.",
    category: "Perspective",
    author: "Karim Hassan",
    date: "2026-11-18",
    readingTime: 7,
    cover: I.darkFacade,
    featured: true,
    body: [
      { type: "paragraph", text: "Over the past three years, close to forty per cent of the transactions AUREL advised on above five million dollars were never publicly marketed. That figure would have seemed improbable a decade ago. Today it reflects a clear preference among the owners of exceptional homes: they would rather sell well to the right buyer than widely to anyone." },
      { type: "paragraph", text: "Discretion has always been part of the luxury market, but its economics have changed. Public listings create a permanent, searchable record of price, days on market and any reductions. For a buyer, that history is leverage. For a seller, it can quietly erode value." },
      { type: "heading", text: "The cost of visibility" },
      { type: "paragraph", text: "When a property is listed publicly and does not sell within the first sixty days, its perceived value begins to decline, regardless of its intrinsic quality. Off-market processes avoid this entirely. A home can be presented to a curated list of qualified buyers, withdrawn without trace, and reintroduced when conditions improve." },
      { type: "quote", text: "The most valuable thing a seller has is the story of their home. Off-market, you control that story completely.", cite: "Layla Mansour, Head of Private Clients" },
      { type: "paragraph", text: "For buyers, the benefit is access. Many of the finest homes in Kensington, on the Palm or in New Cairo's established compounds change hands between people who already know each other, or who share an advisor. Being inside that network is no longer a convenience; it is the market." },
      { type: "heading", text: "What it means in practice" },
      { type: "paragraph", text: "Discretion is not secrecy. The best private sales are supported by the same rigour as any public campaign: independent valuation, professional photography, legal due diligence and clear negotiation strategy. The difference is that every step is shared with a few people rather than with everyone." },
      { type: "paragraph", text: "Sellers should expect a shorter, more focused process. Buyers should expect to move decisively. In both cases, the quality of the advisor, and of their relationships, matters more than ever." },
    ],
  },
  {
    slug: "north-coast-year-round",
    title: "North Coast, year-round: the end of the seasonal market",
    excerpt:
      "New infrastructure at Ras El Hekma and a new airport schedule are extending the Mediterranean season. Our analysis of what this means for value.",
    category: "Market Report",
    author: "Nour El-Sayed",
    date: "2026-10-30",
    readingTime: 6,
    cover: I.poolDeckSea,
    featured: false,
    body: [
      { type: "paragraph", text: "For most of its history, Egypt's North Coast has been a twelve-week market: alive from late June to mid-September and largely shuttered for the rest of the year. That is changing quickly." },
      { type: "heading", text: "Infrastructure first" },
      { type: "paragraph", text: "The scale of investment committed to Ras El Hekma, together with expanded flight schedules into El Alamein, is reshaping how buyers think about the coast. Hospitals, schools and year-round retail are planned or already under construction." },
      { type: "quote", text: "We are seeing families plan for six months on the coast, not six weeks.", cite: "AUREL North Coast desk" },
      { type: "paragraph", text: "First-line beachfront plots, already scarce, have seen the sharpest appreciation. Second- and third-line properties with strong sea views and good architecture are following, particularly in the established bays." },
      { type: "heading", text: "Our view" },
      { type: "paragraph", text: "We expect a continued divergence between well-designed, well-located homes and generic stock. Buyers should prioritise frontage, orientation and build quality over headline amenities, which are increasingly common across developments." },
    ],
  },
  {
    slug: "dubai-after-the-boom",
    title: "Dubai after the boom: where prime value still lives",
    excerpt:
      "After four years of record growth, Dubai's prime market is maturing. We identify the addresses and product types still offering long-term value.",
    category: "Investment",
    author: "Omar Farouk",
    date: "2026-10-12",
    readingTime: 8,
    cover: I.dubaiMarina,
    featured: false,
    body: [
      { type: "paragraph", text: "Dubai's prime residential market has delivered extraordinary returns since 2021. As growth normalises, the question for investors is no longer whether to be in Dubai, but where, and in what." },
      { type: "heading", text: "Scarcity is the strategy" },
      { type: "paragraph", text: "Supply is abundant in Dubai, but not uniformly. Frond-tip villas on the Palm, lakefront plots in Emirates Hills and full-floor penthouses in established towers are genuinely finite. These assets have historically held value through corrections." },
      { type: "quote", text: "In a city that can build anything, buy what cannot be built again.", cite: "Omar Farouk, Director, Dubai" },
      { type: "paragraph", text: "Off-plan remains attractive for its payment structures, but developer selection is critical. We advise clients to focus on developers with a strong completion record and on projects with a clear architectural identity." },
      { type: "heading", text: "Yield versus growth" },
      { type: "paragraph", text: "Well-located apartments in Downtown and Marina continue to deliver gross yields of six to eight per cent in the short-let market. Villas tend to yield less but have shown stronger capital growth. A balanced portfolio may hold both." },
    ],
  },
  {
    slug: "reading-a-floor-plan",
    title: "Reading a floor plan like an architect",
    excerpt:
      "Square metres tell you very little. Here is how to read circulation, orientation and proportion, the qualities that make a home feel exceptional.",
    category: "Architecture",
    author: "Sofia Lindqvist",
    date: "2026-09-24",
    readingTime: 9,
    cover: I.drafting,
    featured: false,
    body: [
      { type: "paragraph", text: "Two houses of identical size can feel completely different. The reason is almost always visible in the plan, if you know where to look." },
      { type: "heading", text: "Follow the light" },
      { type: "paragraph", text: "Start by locating north. In Egypt and the Gulf, the best living spaces face north or are deeply shaded to the south and west. In London, the opposite applies: a south-facing garden and reception room are worth a measurable premium." },
      { type: "heading", text: "Trace the circulation" },
      { type: "paragraph", text: "Draw your finger along the route from the front door to the kitchen, from the bedrooms to the living room, from the garage to the pantry. Good plans keep these journeys short and separate private routes from public ones." },
      { type: "quote", text: "A great plan is one where you never notice the corridors.", cite: "Sofia Lindqvist" },
      { type: "heading", text: "Look for proportion, not size" },
      { type: "paragraph", text: "Ceiling height, the ratio of a room's length to its width and the placement of windows matter more than raw area. A 40 m² room of good proportion will feel calmer and larger than a 60 m² room that is too long or too low." },
    ],
  },
  {
    slug: "london-prime-central-patience",
    title: "London Prime Central: a patient buyer's market",
    excerpt:
      "Prices in prime central London remain below their 2014 peak in real terms. For long-term buyers, the window is open, though not indefinitely.",
    category: "Market Report",
    author: "James Whitford",
    date: "2026-09-02",
    readingTime: 6,
    cover: I.westminster,
    featured: false,
    body: [
      { type: "paragraph", text: "A decade of tax changes, political uncertainty and currency volatility has left prime central London prices broadly flat in nominal terms and meaningfully lower in real terms. For international buyers, especially those holding dollars or dirhams, the discount is larger still." },
      { type: "heading", text: "Where we see value" },
      { type: "paragraph", text: "Lateral apartments in period buildings, family houses with gardens in Kensington and Chelsea, and the very best riverside penthouses continue to attract strong demand. Generic new-build stock, by contrast, remains abundant." },
      { type: "quote", text: "London has never rewarded impatience. It has always rewarded quality.", cite: "James Whitford, Director, London" },
      { type: "paragraph", text: "Buyers who can act without a chain, and who are prepared to look at homes that need some work, are finding the best opportunities in years." },
    ],
  },
  {
    slug: "currency-yield-egypt",
    title: "Currency, yield and the Egyptian opportunity",
    excerpt:
      "For dollar-based investors, Egyptian real estate offers a rare combination of entry price and growth. We explain the opportunity and its risks.",
    category: "Investment",
    author: "Nour El-Sayed",
    date: "2026-08-14",
    readingTime: 7,
    cover: I.gizaPyramid,
    featured: false,
    body: [
      { type: "paragraph", text: "Egypt's currency adjustments have made prime residential property among the most attractively priced in the region for foreign-currency buyers. Comparable villas in New Cairo and Sheikh Zayed trade at a fraction of Gulf or European prices." },
      { type: "heading", text: "Understanding the risk" },
      { type: "paragraph", text: "Currency risk works in both directions, and liquidity at the very top of the market can be thinner than in Dubai or London. We advise clients to focus on established compounds with proven resale records and on developers with strong balance sheets." },
      { type: "quote", text: "The opportunity is real, but it rewards selectivity above all else.", cite: "Nour El-Sayed, Head of Investment Advisory" },
      { type: "paragraph", text: "Rental demand from multinational companies, embassies and returning Egyptian families supports yields in the five to seven per cent range for well-managed villas and apartments." },
    ],
  },
  {
    slug: "material-honesty",
    title: "Material honesty: the return of stone, timber and light",
    excerpt:
      "A new generation of luxury homes is turning away from spectacle toward materials that age well. A conversation about permanence.",
    category: "Architecture",
    author: "Sofia Lindqvist",
    date: "2026-07-21",
    readingTime: 5,
    cover: I.concreteHouse,
    featured: false,
    body: [
      { type: "paragraph", text: "For two decades, luxury residential architecture often meant gloss: lacquer, mirrored glass, polished marble. The most interesting homes we see today are moving in the opposite direction." },
      { type: "heading", text: "Materials that improve with time" },
      { type: "paragraph", text: "Limestone that softens, oak that darkens, bronze that develops a patina. Clients are asking for materials that will look better in twenty years than on the day of completion." },
      { type: "quote", text: "Luxury is no longer what impresses on the first visit. It is what still moves you on the thousandth.", cite: "Sofia Lindqvist" },
      { type: "paragraph", text: "This shift has practical consequences for value. Homes built with honest materials and good proportions tend to require less renovation at resale and appeal to a broader set of buyers." },
    ],
  },
];

export const getArticleBySlug = (slug: string) => ARTICLES.find((a) => a.slug === slug);

export const getFeaturedArticle = () => ARTICLES.find((a) => a.featured) ?? ARTICLES[0];

export const getRelatedArticles = (article: Article, limit = 3) =>
  [...ARTICLES.filter((a) => a.slug !== article.slug)]
    .sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category))
    .slice(0, limit);
