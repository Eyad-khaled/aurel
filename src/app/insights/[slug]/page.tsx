import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ARTICLES, getArticleBySlug, getRelatedArticles } from "@/data/articles";
import { TEAM } from "@/data/company";
import { formatDate } from "@/lib/utils";
import { ArticleCard } from "@/components/article/ArticleCard";
import { ReadingProgress } from "@/components/article/ReadingProgress";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Button } from "@/components/ui/Button";
import { TransitionLink } from "@/components/ui/TransitionLink";

// Every valid slug is prerendered by generateStaticParams; unknown slugs render
// the not-found page. Reading params at the top level is therefore intentional.
export const instant = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article not found" };
  return { title: article.title, description: article.excerpt };
}

export default async function ArticlePage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const author = TEAM.find((m) => m.name === article.author);
  const related = getRelatedArticles(article);

  return (
    <article data-page="article">
      <ReadingProgress />
      <header className="pt-[calc(var(--nav-h)+4rem)] sm:pt-[calc(var(--nav-h)+6rem)]">
        <div className="container-x">
          <Reveal y={12}>
            <nav aria-label="Breadcrumb" className="label-mono flex flex-wrap items-center gap-x-3 gap-y-1 text-stone">
              <TransitionLink href="/insights" className="link-underline hover:text-ivory">
                Insights
              </TransitionLink>
              <span aria-hidden>/</span>
              <span className="text-bronze-light">{article.category}</span>
              <span aria-hidden>·</span>
              <time dateTime={article.date}>{formatDate(article.date)}</time>
              <span aria-hidden>·</span>
              <span>{article.readingTime} min read</span>
            </nav>
          </Reveal>
          <SplitReveal as="h1" trigger="load" delay={0.1} className="display-lg mt-10 max-w-[20ch] text-balance">
            {article.title}
          </SplitReveal>
          <Reveal className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-ivory/12 pt-6" delay={0.3}>
            <div data-reveal className="flex items-center gap-4">
              {author && (
                <span className="relative size-12 overflow-hidden rounded-full bg-graphite">
                  <Image src={author.portrait.src} alt="" fill sizes="48px" className="object-cover grayscale" />
                </span>
              )}
              <div>
                <p className="text-ivory">{article.author}</p>
                {author && <p className="label-mono mt-1 text-stone">{author.role}</p>}
              </div>
            </div>
            <p data-reveal className="max-w-md text-pretty text-ivory/60">
              {article.excerpt}
            </p>
          </Reveal>
        </div>
        <div className="container-x mt-14 sm:mt-20">
          <ImageReveal src={article.cover.src} alt={article.cover.alt} priority parallax={8} className="aspect-[16/10] sm:aspect-[21/9]" />
        </div>
      </header>

      <div className="container-x grid grid-cols-12 gap-x-6 py-20 sm:py-28">
        <div className="col-span-12 md:col-span-10 md:col-start-2 lg:col-span-7 lg:col-start-4">
          {article.body.map((block, i) => {
            switch (block.type) {
              case "heading":
                return (
                  <SplitReveal key={i} as="h2" className="display-sm mt-16 mb-6">
                    {block.text}
                  </SplitReveal>
                );
              case "quote":
                return (
                  <Reveal key={i} as="figure" className="my-16 border-l border-bronze pl-6 sm:-ml-12 sm:pl-12">
                    <blockquote className="font-serif text-[clamp(1.6rem,3vw,2.4rem)] leading-snug text-ivory italic">
                      “{block.text}”
                    </blockquote>
                    {block.cite && <figcaption className="label-mono mt-6 text-stone">{block.cite}</figcaption>}
                  </Reveal>
                );
              case "image":
                return (
                  <figure key={i} className="my-14">
                    <ImageReveal src={block.photo.src} alt={block.photo.alt} className="aspect-[16/10]" sizes="(min-width: 1024px) 60vw, 100vw" />
                    {block.caption && <figcaption className="label-mono mt-3 text-stone">{block.caption}</figcaption>}
                  </figure>
                );
              default:
                return (
                  <p
                    key={i}
                    className={
                      i === 0
                        ? "text-pretty text-[1.25rem] leading-relaxed text-ivory/85 first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-[4.6rem] first-letter:leading-[0.8] first-letter:text-bronze-light"
                        : "mt-6 text-pretty text-[1.125rem] leading-[1.75] text-ivory/70"
                    }
                  >
                    {block.text}
                  </p>
                );
            }
          })}

          <div className="mt-20 flex flex-wrap items-center justify-between gap-6 border-t border-ivory/12 pt-8">
            <ArrowLink href="/insights">Back to insights</ArrowLink>
            <Button href="/contact" variant="outline">
              Discuss with an advisor
            </Button>
          </div>
        </div>
      </div>

      <section className="border-t border-ivory/10 py-24 sm:py-32">
        <div className="container-x">
          <p className="label-mono mb-12 text-stone">Continue reading</p>
          <Reveal className="grid gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-3" stagger={0.12} y={50}>
            {related.map((a) => (
              <div key={a.slug} data-reveal>
                <ArticleCard article={a} />
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </article>
  );
}
