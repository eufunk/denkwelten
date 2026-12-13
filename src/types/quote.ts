import type { Locale, Localized, Slug, SourceReference, Translatable } from "./common";

/**
 * Art der Textfassung in einer Sprache:
 * - `original`:  Originalwortlaut (Rechtschreibung ggf. modernisiert)
 * - `editorial`: Redaktionelle Übersetzung aus der Originalsprache
 */
export type QuoteRendering = "original" | "editorial";

/** Quellenangabe, deren Bestandteile sprachneutral oder pro Sprache angegeben werden. */
export interface QuoteSourceEntry {
  author?: Translatable;
  work: Translatable;
  originalTitle?: string;
  year?: string;
  locator?: Translatable;
}

/** Gespeicherte Form (in `src/content/quotes`). */
export interface QuoteEntry {
  /** Eindeutige, sprechende Kennung (z. B. „kant-kpv-beschluss“). */
  id: string;
  philosopher: Slug;
  /** Wortlaut in der Originalsprache. Sprachcode nach BCP 47 (z. B. „grc“, „de“, „fr“). */
  original: { text: string; language: string };
  /** Quelle; Pflichtfeld – ohne belegbare Quelle wird kein Zitat aufgenommen. */
  source: QuoteSourceEntry;
  /** Kategorien, denen das Zitat zugeordnet ist (für spätere Filterung). */
  categories: Slug[];
  featured?: boolean;
  /**
   * Fassung pro Sprache. `text` entfällt in der Originalsprache – dort wird
   * `original.text` verwendet. `note` erläutert Überlieferung oder Fehlzuschreibungen.
   */
  translations: Localized<{ text?: string; note?: string }>;
}

/** Aufgelöste Form für eine Sprache (Rückgabe von `src/data/quotes.ts`). */
export interface Quote {
  id: string;
  locale: Locale;
  text: string;
  rendering: QuoteRendering;
  /** Nur gesetzt, wenn die Originalsprache von der Anzeigesprache abweicht. */
  original?: { text: string; language: string };
  philosopher: Slug;
  source: SourceReference;
  categories: Slug[];
  note?: string;
  featured?: boolean;
}
