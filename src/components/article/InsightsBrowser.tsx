"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { Flip, gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { cn, pad } from "@/lib/utils";
import type { Article, ArticleCategory } from "@/types";
import { ArticleCard } from "./ArticleCard";

/** Category filter for the insights archive, with Flip-animated regrouping. */
export function InsightsBrowser({ articles, categories }: { articles: Article[]; categories: ArticleCategory[] }) {
  const [category, setCategory] = useState<ArticleCategory | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const state = useRef<Flip.FlipState | null>(null);
  const visible = category ? articles.filter((a) => a.category === category) : articles;

  const select = (next: ArticleCategory | null) => {
    if (grid.current && !prefersReducedMotion()) {
      state.current = Flip.getState(grid.current.querySelectorAll("[data-flip-article]"));
    }
    setCategory(next);
  };

  useLayoutEffect(() => {
    const s = state.current;
    state.current = null;
    if (!s || !grid.current) return;
    Flip.from(s, {
      targets: grid.current.querySelectorAll("[data-flip-article]"),
      duration: 0.8,
      ease: "expo.inOut",
      absolute: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.05 }),
    });
  }, [category]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-6 border-y border-ivory/12 py-4">
        <div className="no-scrollbar flex gap-2 overflow-x-auto" role="group" aria-label="Filter by category">
          {[null, ...categories].map((c) => {
            const count = c ? articles.filter((a) => a.category === c).length : articles.length;
            const active = category === c;
            return (
              <button
                key={c ?? "all"}
                type="button"
                aria-pressed={active}
                onClick={() => select(c)}
                className={cn(
                  "label-mono shrink-0 rounded-full border px-4 py-2.5 transition-colors duration-500",
                  active ? "border-ivory bg-ivory text-ink" : "border-ivory/20 text-ivory/70 hover:text-ivory",
                )}
              >
                {c ?? "All"} <span className="opacity-50">{pad(count)}</span>
              </button>
            );
          })}
        </div>
        <p className="label-mono text-stone" aria-live="polite">
          {pad(visible.length)} {visible.length === 1 ? "article" : "articles"}
        </p>
      </div>
      <div ref={grid} className="mt-14 grid gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((article) => (
          <div key={article.slug} data-flip-article data-flip-id={article.slug}>
            <ArticleCard article={article} />
          </div>
        ))}
      </div>
    </div>
  );
}
