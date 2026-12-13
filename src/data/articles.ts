import { articles } from "@/content/articles";
import { defaultLocale, locales } from "@/i18n/config";
import type { Article, Locale } from "@/types";

/**
 * Datenzugriff für Artikel und Essays.
 * Sortierung: neueste zuerst.
 */

// Inhaltsprüfung beim Laden: Jeder Artikel muss in allen Sprachen mit denselben Metadaten vorliegen.
const reference = articles[defaultLocale];
for (const locale of locales) {
  for (const original of reference) {
    const translation = articles[locale].find((article) => article.slug === original.slug);
    const where = `Artikel „${original.slug}“ (${locale})`;
    if (!translation) throw new Error(`${where}: Sprachfassung fehlt in src/content/articles/${locale}/.`);
    if (translation.locale !== locale) throw new Error(`${where}: falsches Feld „locale“.`);
    if (
      translation.publishedAt !== original.publishedAt ||
      translation.categories.join() !== original.categories.join() ||
      translation.philosophers.join() !== original.philosophers.join()
    ) {
      throw new Error(`${where}: Datum, Kategorien oder Philosophen weichen von der deutschen Fassung ab.`);
    }
  }
  if (articles[locale].length !== reference.length) {
    throw new Error(`Artikel (${locale}): Anzahl weicht von der deutschen Fassung ab.`);
  }
}

const newestFirst = (a: Article, b: Article) => b.publishedAt.localeCompare(a.publishedAt);

export async function getArticles(locale: Locale): Promise<Article[]> {
  return [...articles[locale]].sort(newestFirst);
}

export async function getLatestArticles(locale: Locale, limit: number): Promise<Article[]> {
  return (await getArticles(locale)).slice(0, limit);
}

export async function getFeaturedArticles(locale: Locale, limit?: number): Promise<Article[]> {
  return (await getArticles(locale)).filter((article) => article.featured).slice(0, limit);
}

export async function getArticleBySlug(locale: Locale, slug: string): Promise<Article | undefined> {
  return articles[locale].find((article) => article.slug === slug);
}

export async function getArticlesByCategory(locale: Locale, categorySlug: string): Promise<Article[]> {
  return (await getArticles(locale)).filter((article) => article.categories.includes(categorySlug));
}

export async function getArticlesByPhilosopher(locale: Locale, philosopherSlug: string): Promise<Article[]> {
  return (await getArticles(locale)).filter((article) => article.philosophers.includes(philosopherSlug));
}

/** Weitere Artikel mit möglichst vielen gemeinsamen Kategorien. */
export async function getRelatedArticles(article: Article, limit = 2): Promise<Article[]> {
  const shared = (other: Article) =>
    other.categories.filter((slug) => article.categories.includes(slug)).length;

  return (await getArticles(article.locale))
    .filter((other) => other.slug !== article.slug && shared(other) > 0)
    .sort((a, b) => shared(b) - shared(a))
    .slice(0, limit);
}

/** Alle verwendeten Schlagwörter mit Häufigkeit, alphabetisch sortiert. */
export async function getArticleTags(locale: Locale): Promise<{ tag: string; count: number }[]> {
  const counts = new Map<string, number>();
  for (const article of articles[locale]) {
    for (const tag of article.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => a.tag.localeCompare(b.tag, locale));
}

/** Alle Slugs – sprachunabhängig, z. B. für `generateStaticParams`. */
export async function getArticleSlugs(): Promise<string[]> {
  return reference.map((article) => article.slug);
}
