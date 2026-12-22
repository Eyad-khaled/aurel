import Image from "next/image";
import { cn, formatDate } from "@/lib/utils";
import { TransitionLink } from "@/components/ui/TransitionLink";
import type { Article } from "@/types";

/** Image-led article card; `size="lg"` is used for the featured story. */
export function ArticleCard({
  article,
  size = "md",
  className,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
}: {
  article: Article;
  size?: "md" | "lg";
  className?: string;
  sizes?: string;
}) {
  const large = size === "lg";
  return (
    <article className={cn("group/article", className)}>
      <TransitionLink
        href={`/insights/${article.slug}`}
        transitionLabel="Insights"
        data-cursor="Read"
        className={cn("block", large && "grid gap-8 lg:grid-cols-12 lg:gap-6")}
      >
        <div className={cn("relative overflow-hidden bg-graphite", large ? "aspect-[16/10] lg:col-span-7" : "aspect-[4/3]")}>
          <Image
            src={article.cover.src}
            alt={article.cover.alt}
            fill
            sizes={large ? "(min-width: 1024px) 58vw, 100vw" : sizes}
            className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover/article:scale-[1.05]"
          />
        </div>
        <div className={cn(large ? "flex flex-col justify-end lg:col-span-5 lg:pl-6" : "pt-6")}>
          <p className="label-mono flex flex-wrap items-center gap-x-3 gap-y-1 text-stone">
            <span className="text-bronze-light">{article.category}</span>
            <span aria-hidden>·</span>
            <time dateTime={article.date}>{formatDate(article.date)}</time>
            <span aria-hidden>·</span>
            <span>{article.readingTime} min read</span>
          </p>
          <h3
            className={cn(
              "mt-4 font-serif leading-[1.08] tracking-[-0.015em] text-balance text-ivory",
              large ? "text-[clamp(2.2rem,4vw,3.75rem)]" : "text-[1.7rem] sm:text-[1.9rem]",
            )}
          >
            <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-700 ease-[var(--ease-luxe)] group-hover/article:bg-[length:100%_1px]">
              {article.title}
            </span>
          </h3>
          <p className={cn("mt-4 text-pretty leading-relaxed text-ivory/60", large ? "max-w-md text-[1.0625rem]" : "line-clamp-2 text-[0.95rem]")}>
            {article.excerpt}
          </p>
          {large && <p className="label-mono mt-8 text-ivory/70">By {article.author}</p>}
        </div>
      </TransitionLink>
    </article>
  );
}
