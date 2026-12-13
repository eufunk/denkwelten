import { articles } from "@/content/articles";
import type { Article } from "@/types";

/**
 * Datenzugriff für Artikel und Essays.
 * Sortierung: neueste zuerst.
 */

const newestFirst = (a: Article, b: Article) => b.publishedAt.localeCompare(a.publishedAt);

export async function getArticles(): Promise<Article[]> {
  return [...articles].sort(newestFirst);
}

export async function getLatestArticles(limit: number): Promise<Article[]> {
  return (await getArticles()).slice(0, limit);
}

export async function getFeaturedArticles(limit?: number): Promise<Article[]> {
  return (await getArticles()).filter((article) => article.featured).slice(0, limit);
}

export async function getArticleBySlug(slug: string): Promise<Article | undefined> {
  return articles.find((article) => article.slug === slug);
}

export async function getArticlesByCategory(categorySlug: string): Promise<Article[]> {
  return (await getArticles()).filter((article) => article.categories.includes(categorySlug));
}

export async function getArticlesByPhilosopher(philosopherSlug: string): Promise<Article[]> {
  return (await getArticles()).filter((article) => article.philosophers.includes(philosopherSlug));
}

/** Weitere Artikel mit möglichst vielen gemeinsamen Kategorien. */
export async function getRelatedArticles(article: Article, limit = 2): Promise<Article[]> {
  const shared = (other: Article) =>
    other.categories.filter((slug) => article.categories.includes(slug)).length;

  return (await getArticles())
    .filter((other) => other.slug !== article.slug && shared(other) > 0)
    .sort((a, b) => shared(b) - shared(a))
    .slice(0, limit);
}

/** Alle verwendeten Schlagwörter mit Häufigkeit, alphabetisch sortiert. */
export async function getArticleTags(): Promise<{ tag: string; count: number }[]> {
  const counts = new Map<string, number>();
  for (const article of articles) {
    for (const tag of article.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => a.tag.localeCompare(b.tag, "de"));
}
