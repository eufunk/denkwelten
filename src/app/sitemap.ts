import type { MetadataRoute } from "next";

import { getArticles } from "@/data/articles";
import { getCategories } from "@/data/categories";
import { getPhilosophers } from "@/data/philosophers";
import { absoluteUrl, mainNavigation } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, categories, philosophers] = await Promise.all([
    getArticles(),
    getCategories(),
    getPhilosophers(),
  ]);

  return [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    ...mainNavigation.map((item) => ({ url: absoluteUrl(item.href), changeFrequency: "weekly" as const, priority: 0.8 })),
    ...categories.map((c) => ({ url: absoluteUrl(`/philosophie/${c.slug}`), priority: 0.6 })),
    ...philosophers.map((p) => ({ url: absoluteUrl(`/philosophen/${p.slug}`), priority: 0.7 })),
    ...articles.map((a) => ({
      url: absoluteUrl(`/gedanken/${a.slug}`),
      lastModified: a.updatedAt ?? a.publishedAt,
      priority: 0.7,
    })),
  ];
}
