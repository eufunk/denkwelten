import type { ContentBase, Slug, SourceReference } from "./common";

/**
 * Artikelinhalte werden als strukturierte Blöcke gespeichert – nicht als HTML.
 * Das hält Inhalte und Darstellung getrennt und entspricht dem Datenmodell
 * gängiger Headless-CMS (z. B. Portable Text, Rich-Text-Felder).
 */
export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "quote"; text: string; attribution: string; source?: SourceReference }
  | { type: "list"; items: string[] };

export interface Author {
  name: string;
}

export interface Article extends ContentBase {
  title: string;
  subtitle?: string;
  /** Anreißer für Übersichten und Meta-Beschreibungen (max. ca. 160 Zeichen empfohlen). */
  excerpt: string;
  /** ISO-Datum (YYYY-MM-DD). */
  publishedAt: string;
  updatedAt?: string;
  author: Author;
  /** Slugs der zugeordneten Kategorien (Epochen und Disziplinen). */
  categories: Slug[];
  /** Freie Schlagwörter. */
  tags: string[];
  /** Slugs der behandelten Philosophen. */
  philosophers: Slug[];
  body: ArticleBlock[];
  /** Verwendete und weiterführende Quellen. */
  sources: SourceReference[];
  featured?: boolean;
}
