import { quotes } from "@/content/quotes";
import { locales, translate } from "@/i18n/config";
import type { Locale, Quote, QuoteEntry } from "@/types";

/**
 * Datenzugriff für Zitate.
 * Die Filterfunktionen bilden die Grundlage für eine spätere Filter-Oberfläche.
 */

// Inhaltsprüfung beim Laden: Jede Sprache außer der Originalsprache braucht eine Übersetzung.
for (const entry of quotes) {
  for (const locale of locales) {
    if (entry.original.language !== locale && !entry.translations[locale].text) {
      throw new Error(`Zitat „${entry.id}“: Übersetzung für „${locale}“ fehlt (src/content/quotes).`);
    }
  }
}

function resolve(entry: QuoteEntry, locale: Locale): Quote {
  const isOriginal = entry.original.language === locale;
  const translation = entry.translations[locale];
  const { author, work, locator, ...source } = entry.source;
  return {
    id: entry.id,
    locale,
    text: isOriginal ? entry.original.text : (translation.text ?? ""),
    rendering: isOriginal ? "original" : "editorial",
    original: isOriginal ? undefined : entry.original,
    philosopher: entry.philosopher,
    source: {
      ...source,
      author: author && translate(author, locale),
      work: translate(work, locale),
      locator: locator && translate(locator, locale),
    },
    categories: entry.categories,
    note: translation.note,
    featured: entry.featured,
  };
}

export interface QuoteFilter {
  philosopher?: string;
  category?: string;
}

export async function getQuotes(locale: Locale, filter: QuoteFilter = {}): Promise<Quote[]> {
  return quotes
    .filter(
      (entry) =>
        (!filter.philosopher || entry.philosopher === filter.philosopher) &&
        (!filter.category || entry.categories.includes(filter.category)),
    )
    .map((entry) => resolve(entry, locale));
}

export async function getFeaturedQuotes(locale: Locale, limit?: number): Promise<Quote[]> {
  return quotes
    .filter((entry) => entry.featured)
    .slice(0, limit)
    .map((entry) => resolve(entry, locale));
}

export async function getQuoteById(locale: Locale, id: string): Promise<Quote | undefined> {
  const entry = quotes.find((quote) => quote.id === id);
  return entry && resolve(entry, locale);
}
