import { CategoryShowcase } from "@/components/home/category-showcase";
import { FeaturedArticles } from "@/components/home/featured-articles";
import { FeaturedPhilosophers } from "@/components/home/featured-philosophers";
import { HomeHero } from "@/components/home/home-hero";
import { LatestArticles } from "@/components/home/latest-articles";
import { QuoteHighlights } from "@/components/home/quote-highlights";
import { JsonLd } from "@/components/ui/json-ld";
import { getFeaturedArticles, getLatestArticles } from "@/data/articles";
import { getCategories, getCategoryTitleMap } from "@/data/categories";
import { getFeaturedPhilosophers, getPhilosopherLinkMap } from "@/data/philosophers";
import { getFeaturedQuotes, getQuoteById } from "@/data/quotes";
import { websiteJsonLd } from "@/lib/structured-data";

/** Zitat-IDs mit fester Rolle auf der Startseite. */
const MOTTO_QUOTE_ID = "sokrates-apologie-38a";
const MAIN_QUOTE_ID = "kant-kpv-beschluss";

export default async function HomePage() {
  const [motto, mainQuote, featuredQuotes, featured, latest, eras, fields, philosophers, philosopherLinks, categoryTitles] =
    await Promise.all([
      getQuoteById(MOTTO_QUOTE_ID),
      getQuoteById(MAIN_QUOTE_ID),
      getFeaturedQuotes(),
      getFeaturedArticles(3),
      getLatestArticles(4),
      getCategories("era"),
      getCategories("field"),
      getFeaturedPhilosophers(4),
      getPhilosopherLinkMap(),
      getCategoryTitleMap(),
    ]);

  if (!motto || !mainQuote) {
    throw new Error("Startseite: Leitsatz- oder Hauptzitat fehlt in src/content/quotes.");
  }

  const moreQuotes = featuredQuotes.filter((q) => q.id !== motto.id && q.id !== mainQuote.id).slice(0, 3);

  return (
    <>
      <JsonLd data={websiteJsonLd()} />
      <HomeHero motto={motto} mottoAuthor={philosopherLinks[motto.philosopher]} />
      <FeaturedArticles articles={featured} categoryTitles={categoryTitles} />
      <CategoryShowcase eras={eras} fields={fields} />
      <FeaturedPhilosophers philosophers={philosophers} />
      <QuoteHighlights main={mainQuote} more={moreQuotes} philosophers={philosopherLinks} />
      <LatestArticles articles={latest} />
    </>
  );
}
