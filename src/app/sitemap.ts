import type { MetadataRoute } from "next";

import { getArticleSlugs, getArticles } from "@/data/articles";
import { getCategorySlugs } from "@/data/categories";
import { getPhilosopherSlugs } from "@/data/philosophers";
import { defaultLocale, locales } from "@/i18n/config";
import { localizePath } from "@/i18n/paths";
import { absoluteUrl, mainNavigation } from "@/lib/site";

type Entry = MetadataRoute.Sitemap[number];

/** Ein Eintrag pro Sprache, jeweils mit Verweisen auf alle Sprachfassungen (hreflang). */
function localizedEntries(path: string, options: Omit<Entry, "url" | "alternates"> = {}): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((locale) => [locale, absoluteUrl(localizePath(locale, path))]));
  return locales.map((locale) => ({
    url: absoluteUrl(localizePath(locale, path)),
    alternates: { languages: { ...languages, "x-default": absoluteUrl(localizePath(defaultLocale, path)) } },
    ...options,
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articleSlugs, articles, categorySlugs, philosopherSlugs] = await Promise.all([
    getArticleSlugs(),
    getArticles(defaultLocale),
    getCategorySlugs(),
    getPhilosopherSlugs(),
  ]);
  const lastModified = new Map(articles.map((a) => [a.slug, a.updatedAt ?? a.publishedAt]));

  return [
    ...localizedEntries("/", { changeFrequency: "weekly", priority: 1 }),
    ...mainNavigation.flatMap((item) => localizedEntries(item.path, { changeFrequency: "weekly", priority: 0.8 })),
    ...categorySlugs.flatMap((slug) => localizedEntries(`/philosophie/${slug}`, { priority: 0.6 })),
    ...philosopherSlugs.flatMap((slug) => localizedEntries(`/philosophen/${slug}`, { priority: 0.7 })),
    ...articleSlugs.flatMap((slug) =>
      localizedEntries(`/gedanken/${slug}`, { lastModified: lastModified.get(slug), priority: 0.7 }),
    ),
  ];
}
