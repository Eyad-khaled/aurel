import type { Metadata } from "next";
import { ARTICLES, ARTICLE_CATEGORIES, getFeaturedArticle } from "@/data/articles";
import { ArticleCard } from "@/components/article/ArticleCard";
import { InsightsBrowser } from "@/components/article/InsightsBrowser";
import { Reveal } from "@/components/motion/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PageHeader } from "@/components/ui/PageHeader";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

export const metadata: Metadata = {
  title: "Insights",
  description: "Perspectives on prime property markets, investment and architecture from the AUREL partners.",
};

export default function InsightsPage() {
  const featured = getFeaturedArticle();
  const rest = ARTICLES.filter((a) => a.slug !== featured.slug);

  return (
    <div data-page="insights">
      <PageHeader
        eyebrow="Insights"
        title={
          <>
            Notes from <em className="italic text-stone">the field.</em>
          </>
        }
        intro="Market reports, investment perspectives and essays on architecture, written by the partners who advise our clients every day."
      />

      <section className="container-x py-20 sm:py-28">
        <Eyebrow index="01" className="mb-10">
          Featured
        </Eyebrow>
        <Reveal y={60}>
          <ArticleCard article={featured} size="lg" />
        </Reveal>
      </section>

      <section className="container-x pb-28 sm:pb-40">
        <Eyebrow index="02" className="mb-10">
          The archive
        </Eyebrow>
        <InsightsBrowser articles={rest} categories={ARTICLE_CATEGORIES} />
      </section>

      <section className="border-t border-ivory/10 bg-coal py-24 sm:py-32">
        <div className="container-x grid grid-cols-12 gap-x-6 gap-y-10">
          <h2 className="display-md col-span-12 text-balance lg:col-span-6">
            The AUREL Letter, <em className="italic text-stone">four times a year.</em>
          </h2>
          <div className="col-span-12 self-end lg:col-span-5 lg:col-start-8">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </div>
  );
}
