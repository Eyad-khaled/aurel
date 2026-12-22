import { ARTICLES } from "@/data/articles";
import { ArticleCard } from "@/components/article/ArticleCard";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Editorial() {
  const articles = ARTICLES.slice(0, 3);
  return (
    <section data-section="Insights" className="relative border-t border-ivory/10 py-28 sm:py-40">
      <div className="container-x">
        <SectionHeading
          index="07"
          eyebrow="Insights"
          title={
            <>
              Notes on markets, <em className="italic text-stone">architecture and value.</em>
            </>
          }
          aside={<ArrowLink href="/insights">All insights</ArrowLink>}
        />
        <Reveal className="mt-20 grid gap-x-6 gap-y-16 sm:mt-24 sm:grid-cols-2 lg:grid-cols-3" stagger={0.12} y={60}>
          {articles.map((article, i) => (
            <div key={article.slug} data-reveal className={i === 1 ? "lg:mt-20" : i === 2 ? "sm:col-span-2 lg:col-span-1 lg:mt-40" : undefined}>
              <ArticleCard article={article} />
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
