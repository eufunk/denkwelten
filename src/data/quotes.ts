import { quotes } from "@/content/quotes";
import type { Quote } from "@/types";

/**
 * Datenzugriff für Zitate.
 * Die Filterfunktionen bilden die Grundlage für eine spätere Filter-Oberfläche.
 */

export interface QuoteFilter {
  philosopher?: string;
  category?: string;
}

export async function getQuotes(filter: QuoteFilter = {}): Promise<Quote[]> {
  return quotes.filter(
    (quote) =>
      (!filter.philosopher || quote.philosopher === filter.philosopher) &&
      (!filter.category || quote.categories.includes(filter.category)),
  );
}

export async function getFeaturedQuotes(limit?: number): Promise<Quote[]> {
  return quotes.filter((quote) => quote.featured).slice(0, limit);
}

export async function getQuoteById(id: string): Promise<Quote | undefined> {
  return quotes.find((quote) => quote.id === id);
}
