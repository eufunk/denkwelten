import type { Locale } from "@/i18n/config";
import { localizePath } from "@/i18n/paths";
import type { Article, Philosopher } from "@/types";

import { absoluteUrl, siteConfig } from "./site";

/**
 * Builder für strukturierte Daten (JSON-LD, schema.org).
 * Ausgegeben werden sie über die Komponente `<JsonLd />`.
 */

type JsonLdObject = Record<string, unknown>;

const publisher = {
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
};

export function websiteJsonLd(locale: Locale, description: string, alternateName?: string): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    alternateName: alternateName || undefined,
    description,
    url: absoluteUrl(localizePath(locale)),
    inLanguage: locale,
    publisher,
  };
}

export function articleJsonLd(article: Article): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    inLanguage: article.locale,
    keywords: article.tags.join(", "),
    author: { "@type": "Organization", name: article.author.name },
    publisher,
    mainEntityOfPage: absoluteUrl(localizePath(article.locale, `/gedanken/${article.slug}`)),
  };
}

export function philosopherJsonLd(philosopher: Philosopher): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: philosopher.name,
    alternateName: philosopher.fullName,
    description: philosopher.summary,
    // Nur exakt belegte Daten ausgeben; Jahresangaben v. Chr. sind kein gültiges ISO-Datum.
    birthDate: philosopher.born.isoDate,
    deathDate: philosopher.died.isoDate,
    birthPlace: philosopher.born.place,
    deathPlace: philosopher.died.place,
    url: absoluteUrl(localizePath(philosopher.locale, `/philosophen/${philosopher.slug}`)),
  };
}

/** `items[].path` ist bereits sprachpräfixiert. */
export function breadcrumbJsonLd(items: { name: string; path: string }[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
