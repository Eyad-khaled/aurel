export type LocationSlug =
  | "new-cairo"
  | "sheikh-zayed"
  | "north-coast"
  | "dubai"
  | "london";

export type PropertyType =
  | "villa"
  | "penthouse"
  | "apartment"
  | "mansion"
  | "beach-house";

export interface Photo {
  src: string;
  alt: string;
}

export interface Property {
  id: string;
  slug: string;
  reference: string;
  name: string;
  location: LocationSlug;
  district: string;
  price: number;
  type: PropertyType;
  bedrooms: number;
  bathrooms: number;
  area: number;
  plot?: number;
  yearCompleted: number;
  tagline: string;
  description: string[];
  features: string[];
  amenities: AmenityKey[];
  gallery: Photo[];
  featured: boolean;
  status: "available" | "off-market" | "under-offer";
  coordinates: string;
}

export type AmenityKey =
  | "pool"
  | "gym"
  | "spa"
  | "cinema"
  | "garden"
  | "concierge"
  | "parking"
  | "smart-home"
  | "sea-view"
  | "wine-cellar"
  | "terrace"
  | "security"
  | "staff-quarters"
  | "beach-access"
  | "elevator";

export interface Location {
  slug: LocationSlug;
  name: string;
  country: string;
  coordinates: string;
  timezone: string;
  headline: string;
  intro: string;
  lifestyle: string;
  hero: Photo;
  highlights: { title: string; text: string }[];
  facts: { label: string; value: string }[];
}

export type ArticleCategory =
  | "Market Report"
  | "Investment"
  | "Architecture"
  | "Perspective";

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "image"; photo: Photo; caption?: string };

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  author: string;
  date: string;
  readingTime: number;
  cover: Photo;
  featured: boolean;
  body: ArticleBlock[];
}

export interface TeamMember {
  name: string;
  role: string;
  office: string;
  bio: string;
  portrait: Photo;
}

export interface Service {
  number: string;
  title: string;
  summary: string;
  points: string[];
}

export interface NavItem {
  label: string;
  href: string;
}
