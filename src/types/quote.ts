import type { Locale, Slug, SourceReference } from "./common";

/**
 * Art der deutschen Textfassung:
 * - `original`:  Originalwortlaut (deutschsprachige Quelle, Rechtschreibung ggf. modernisiert)
 * - `editorial`: Redaktionelle Übersetzung aus der Originalsprache
 */
export type QuoteRendering = "original" | "editorial";

export interface Quote {
  /** Eindeutige, sprechende Kennung (z. B. „kant-kpv-beschluss“). */
  id: string;
  locale: Locale;
  /** Deutscher Wortlaut. */
  text: string;
  rendering: QuoteRendering;
  /** Wortlaut in der Originalsprache, falls nicht Deutsch. */
  original?: {
    text: string;
    /** Sprachcode nach BCP 47, z. B. „grc“ (Altgriechisch), „fr“. */
    language: string;
  };
  philosopher: Slug;
  /** Quelle; Pflichtfeld – ohne belegbare Quelle wird kein Zitat aufgenommen. */
  source: SourceReference;
  /** Kategorien, denen das Zitat zugeordnet ist (für spätere Filterung). */
  categories: Slug[];
  /** Hinweis zur Überlieferung oder zu verbreiteten Fehlzuschreibungen. */
  note?: string;
  featured?: boolean;
}
