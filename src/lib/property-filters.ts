import { PRICE_RANGES, PROPERTIES, PROPERTY_TYPES, type PriceRangeValue } from "@/data/properties";
import { LOCATION_NAMES, isLocationSlug } from "@/data/locations";
import type { LocationSlug, Property, PropertyType } from "@/types";

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured first" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
  { value: "area-desc", label: "Largest first" },
] as const;

export type SortValue = (typeof SORT_OPTIONS)[number]["value"];

export interface PropertyFilters {
  q: string;
  location: LocationSlug | null;
  type: PropertyType | null;
  price: PriceRangeValue | null;
  sort: SortValue;
}

const isType = (v: string | null): v is PropertyType => !!v && PROPERTY_TYPES.some((t) => t.value === v);
const isPrice = (v: string | null): v is PriceRangeValue => !!v && PRICE_RANGES.some((r) => r.value === v);
const isSort = (v: string | null): v is SortValue => !!v && SORT_OPTIONS.some((s) => s.value === v);

/** URL search params → validated filters (unknown values are ignored). */
export const parseFilters = (params: URLSearchParams): PropertyFilters => {
  const location = params.get("location");
  const type = params.get("type");
  const price = params.get("price");
  const sort = params.get("sort");
  return {
    q: params.get("q") ?? "",
    location: isLocationSlug(location) ? location : null,
    type: isType(type) ? type : null,
    price: isPrice(price) ? price : null,
    sort: isSort(sort) ? sort : "featured",
  };
};

export const filtersToQuery = (filters: PropertyFilters) => {
  const params = new URLSearchParams();
  if (filters.q.trim()) params.set("q", filters.q.trim());
  if (filters.location) params.set("location", filters.location);
  if (filters.type) params.set("type", filters.type);
  if (filters.price) params.set("price", filters.price);
  if (filters.sort !== "featured") params.set("sort", filters.sort);
  const query = params.toString();
  return query ? `?${query}` : "";
};

export const countActiveFilters = (f: PropertyFilters) =>
  [f.q.trim(), f.location, f.type, f.price].filter(Boolean).length;

const normalise = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export const applyFilters = (filters: PropertyFilters, source: Property[] = PROPERTIES) => {
  const query = normalise(filters.q.trim());
  const range = PRICE_RANGES.find((r) => r.value === filters.price);

  const results = source.filter((p) => {
    if (filters.location && p.location !== filters.location) return false;
    if (filters.type && p.type !== filters.type) return false;
    if (range && (p.price < range.min || p.price >= range.max)) return false;
    if (query) {
      const haystack = normalise(`${p.name} ${p.district} ${LOCATION_NAMES[p.location]} ${p.reference}`);
      if (!query.split(/\s+/).every((word) => haystack.includes(word))) return false;
    }
    return true;
  });

  return results.sort((a, b) => {
    switch (filters.sort) {
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "area-desc":
        return b.area - a.area;
      default:
        return Number(b.featured) - Number(a.featured) || b.price - a.price;
    }
  });
};
