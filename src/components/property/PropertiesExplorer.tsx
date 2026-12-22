"use client";

import { LayoutGrid, List, Search, SlidersHorizontal, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Flip, gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { LOCATIONS } from "@/data/locations";
import { PRICE_RANGES, PROPERTY_TYPES } from "@/data/properties";
import {
  SORT_OPTIONS,
  applyFilters,
  countActiveFilters,
  filtersToQuery,
  parseFilters,
  type PropertyFilters,
} from "@/lib/property-filters";
import { cn, pad } from "@/lib/utils";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { PropertyCard } from "./PropertyCard";

type View = "grid" | "list";

/**
 * Property discovery. The URL is the source of truth for filters, so results
 * are shareable and the location links elsewhere on the site land pre-filtered.
 * Reordering is animated with GSAP Flip.
 */
export function PropertiesExplorer() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const filters = useMemo(() => parseFilters(new URLSearchParams(searchParams.toString())), [searchParams]);
  const results = useMemo(() => applyFilters(filters), [filters]);
  const activeCount = countActiveFilters(filters);

  const [query, setQuery] = useState(filters.q);
  const typing = useRef(false);
  const [view, setView] = useState<View>("grid");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const grid = useRef<HTMLDivElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);

  const captureLayout = useCallback(() => {
    if (!grid.current || prefersReducedMotion()) return;
    flipState.current = Flip.getState(grid.current.querySelectorAll("[data-flip-card]"));
  }, []);

  const update = useCallback(
    (patch: Partial<PropertyFilters>) => {
      captureLayout();
      router.replace(`${pathname}${filtersToQuery({ ...filters, ...patch })}`, { scroll: false });
    },
    [captureLayout, filters, pathname, router],
  );

  // Keep the search box in step with the URL (e.g. "clear filters", back button).
  useEffect(() => {
    if (!typing.current) setQuery(filters.q);
  }, [filters.q]);

  // Debounce typing into the URL. Only user input writes back, never URL syncs.
  useEffect(() => {
    if (!typing.current || query === filters.q) return;
    const id = window.setTimeout(() => {
      typing.current = false;
      update({ q: query });
    }, 280);
    return () => window.clearTimeout(id);
  }, [query, filters.q, update]);

  const resultKey = results.map((r) => r.id).join("|") + view;

  useLayoutEffect(() => {
    const state = flipState.current;
    flipState.current = null;
    if (!state || !grid.current) return;
    Flip.from(state, {
      targets: grid.current.querySelectorAll("[data-flip-card]"),
      duration: 0.9,
      ease: "expo.inOut",
      stagger: 0.025,
      absolute: true,
      prune: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.05 }),
    });
  }, [resultKey]);

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const changeView = (next: View) => {
    if (next === view) return;
    captureLayout();
    setView(next);
  };

  const clear = () => {
    typing.current = false;
    setQuery("");
    update({ q: "", location: null, type: null, price: null, sort: "featured" });
  };

  return (
    <section className="container-x pt-14 pb-28 sm:pb-40">
      {/* Location tabs */}
      <div className="no-scrollbar -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] pb-2" role="group" aria-label="Filter by location">
        {[{ slug: null, name: "All markets" }, ...LOCATIONS].map((l) => {
          const active = filters.location === l.slug;
          return (
            <button
              key={l.slug ?? "all"}
              type="button"
              aria-pressed={active}
              onClick={() => update({ location: l.slug })}
              className={cn(
                "label-mono shrink-0 rounded-full border px-4 py-2.5 transition-colors duration-500",
                active ? "border-ivory bg-ivory text-ink" : "border-ivory/20 text-ivory/70 hover:border-ivory/50 hover:text-ivory",
              )}
            >
              {l.name}
            </button>
          );
        })}
      </div>

      {/* Toolbar */}
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 border-y border-ivory/12 py-4">
        <label className="flex min-w-0 flex-1 basis-64 items-center gap-3">
          <Search strokeWidth={1.25} className="size-4 shrink-0 text-stone" aria-hidden />
          <span className="sr-only">Search properties by name or location</span>
          <input
            type="search"
            value={query}
            onChange={(e) => {
              typing.current = true;
              setQuery(e.target.value);
            }}
            placeholder="Search by name, district or reference"
            className="min-w-0 flex-1 bg-transparent py-2 text-[0.95rem] text-ivory placeholder:text-ivory/35 focus:outline-none"
          />
        </label>

        <div className="hidden items-center gap-6 lg:flex">
          <FilterSelects filters={filters} onChange={update} />
        </div>

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="label-mono flex items-center gap-2 rounded-full border border-ivory/20 px-4 py-2.5 lg:hidden"
        >
          <SlidersHorizontal strokeWidth={1.25} className="size-4" />
          Filters{activeCount > 0 && ` (${activeCount})`}
        </button>

        <div className="flex items-center gap-1 rounded-full border border-ivory/15 p-1" role="group" aria-label="Layout">
          {(["grid", "list"] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              aria-label={`${v} view`}
              onClick={() => changeView(v)}
              className={cn("flex size-8 items-center justify-center rounded-full transition-colors", view === v ? "bg-ivory text-ink" : "text-ivory/60 hover:text-ivory")}
            >
              {v === "grid" ? <LayoutGrid strokeWidth={1.25} className="size-4" /> : <List strokeWidth={1.25} className="size-4" />}
            </button>
          ))}
        </div>
      </div>

      {/* Result summary */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="label-mono text-stone" aria-live="polite">
          <span className="text-ivory tabular-nums">{pad(results.length)}</span> {results.length === 1 ? "residence" : "residences"}
          {filters.location && ` in ${LOCATIONS.find((l) => l.slug === filters.location)?.name}`}
        </p>
        {activeCount > 0 && (
          <button type="button" onClick={clear} className="label-mono group flex items-center gap-2 text-ivory/70 hover:text-ivory">
            <X strokeWidth={1.25} className="size-3.5 transition-transform duration-500 group-hover:rotate-90" />
            Clear filters
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <div className="mt-16 flex flex-col items-start gap-6 border-t border-ivory/12 pt-16">
          <p className="display-md max-w-xl text-balance">
            Nothing matches <em className="italic text-stone">quite yet.</em>
          </p>
          <p className="max-w-md leading-relaxed text-ivory/60">
            Many of the homes we represent are never listed publicly. Widen your search, or tell us what
            you are looking for and we will search privately on your behalf.
          </p>
          <div className="flex flex-wrap gap-4">
            <button type="button" onClick={clear} className="label-mono rounded-full border border-ivory/25 px-5 py-3 hover:bg-ivory hover:text-ink">
              Clear all filters
            </button>
            <TransitionLink href="/contact?type=buying" className="label-mono rounded-full bg-ivory px-5 py-3 text-ink">
              Request a private search
            </TransitionLink>
          </div>
        </div>
      ) : (
        <div
          ref={grid}
          className={cn(
            "mt-10 grid gap-x-6",
            view === "grid" ? "gap-y-16 sm:grid-cols-2 lg:grid-cols-3" : "gap-y-10",
          )}
        >
          {results.map((property, i) => (
            <div
              key={property.id}
              data-flip-card
              data-flip-id={property.id}
              className={cn(view === "list" && "border-b border-ivory/12 pb-10")}
            >
              <PropertyCard property={property} layout={view} priority={i < 3} />
            </div>
          ))}
        </div>
      )}

      <FilterDrawer
        open={drawerOpen}
        onClose={closeDrawer}
        filters={filters}
        onChange={update}
        onClear={clear}
        count={results.length}
      />
    </section>
  );
}

function FilterSelects({
  filters,
  onChange,
  stacked = false,
}: {
  filters: PropertyFilters;
  onChange: (patch: Partial<PropertyFilters>) => void;
  stacked?: boolean;
}) {
  const id = useId();
  const fields = [
    {
      key: "type",
      label: "Type",
      value: filters.type ?? "",
      options: [{ value: "", label: "All types" }, ...PROPERTY_TYPES.map((t) => ({ value: t.value, label: t.plural }))],
      onChange: (v: string) => onChange({ type: (v || null) as PropertyFilters["type"] }),
    },
    {
      key: "price",
      label: "Price",
      value: filters.price ?? "",
      options: [{ value: "", label: "Any price" }, ...PRICE_RANGES.map((r) => ({ value: r.value, label: r.label }))],
      onChange: (v: string) => onChange({ price: (v || null) as PropertyFilters["price"] }),
    },
    {
      key: "sort",
      label: "Sort",
      value: filters.sort,
      options: SORT_OPTIONS.map((s) => ({ value: s.value, label: s.label })),
      onChange: (v: string) => onChange({ sort: v as PropertyFilters["sort"] }),
    },
  ];

  return (
    <>
      {fields.map((field) => (
        <label
          key={field.key}
          htmlFor={`${id}-${field.key}`}
          className={cn("flex gap-3", stacked ? "flex-col" : "items-center")}
        >
          <span className="label-mono text-stone">{field.label}</span>
          <select
            id={`${id}-${field.key}`}
            value={field.value}
            onChange={(e) => field.onChange(e.target.value)}
            className={cn("field-input", stacked ? "" : "w-auto border-b-0 py-1 text-[0.9rem]")}
          >
            {field.options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      ))}
    </>
  );
}

function FilterDrawer({
  open,
  onClose,
  filters,
  onChange,
  onClear,
  count,
}: {
  open: boolean;
  onClose: () => void;
  filters: PropertyFilters;
  onChange: (patch: Partial<PropertyFilters>) => void;
  onClear: () => void;
  count: number;
}) {
  const { lock, unlock } = useSmoothScroll();

  useEffect(() => {
    if (!open) return;
    lock();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      unlock();
    };
  }, [open, onClose, lock, unlock]);

  // Activity keeps hidden pages mounted: close the drawer when the page is hidden.
  useLayoutEffect(() => () => onClose(), [onClose]);

  return (
    <div className={cn("fixed inset-0 z-[85] lg:hidden", open ? "visible" : "invisible")} inert={!open} aria-hidden={!open}>
      <button
        type="button"
        aria-label="Close filters"
        onClick={onClose}
        className={cn("absolute inset-0 bg-ink/70 backdrop-blur-sm transition-opacity duration-500", open ? "opacity-100" : "opacity-0")}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Filters"
        data-lenis-prevent
        className={cn(
          "absolute inset-x-0 bottom-0 max-h-[85dvh] overflow-y-auto rounded-t-3xl bg-coal px-[var(--gutter)] pt-6 pb-8 transition-transform duration-700 ease-[var(--ease-luxe)]",
          open ? "translate-y-0" : "translate-y-full",
        )}
      >
        <div className="mx-auto mb-6 h-1 w-10 rounded-full bg-ivory/20" />
        <div className="mb-8 flex items-center justify-between">
          <p className="display-sm">Refine</p>
          <button type="button" onClick={onClose} aria-label="Close" className="flex size-10 items-center justify-center rounded-full border border-ivory/20">
            <X strokeWidth={1.25} className="size-4" />
          </button>
        </div>
        <div className="flex flex-col gap-8">
          <FilterSelects filters={filters} onChange={onChange} stacked />
        </div>
        <div className="mt-10 flex gap-3">
          <button type="button" onClick={onClear} className="label-mono flex-1 rounded-full border border-ivory/25 py-4">
            Clear
          </button>
          <button type="button" onClick={onClose} className="label-mono flex-[2] rounded-full bg-ivory py-4 text-ink">
            Show {count} {count === 1 ? "home" : "homes"}
          </button>
        </div>
      </div>
    </div>
  );
}
