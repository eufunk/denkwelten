/**
 * Gemeinsame Basistypen, die von allen Inhaltstypen verwendet werden.
 */

/** Unterstützte Sprachen. Aktuell wird nur Deutsch ausgespielt; Englisch ist vorbereitet. */
export type Locale = "de" | "en";

/** URL-taugliche Kennung eines Inhalts (Kleinbuchstaben, Bindestriche, keine Umlaute). */
export type Slug = string;

/**
 * Bibliografische Angabe zu einem Werk.
 * `locator` enthält die gängige Stellenangabe (z. B. Stephanus- oder Bekker-Paginierung,
 * Akademie-Ausgabe, Aphorismus-Nummer).
 */
export interface SourceReference {
  author?: string;
  work: string;
  originalTitle?: string;
  year?: string;
  locator?: string;
}

/**
 * Redaktionelle Kennzeichnung. Jeder Inhalt muss angeben, ob es sich um einen
 * redaktionell formulierten Beispieltext handelt.
 */
export interface EditorialInfo {
  /** `true`, wenn der Text redaktionell verfasst wurde und als Beispielinhalt dient. */
  isSample: boolean;
  /** Optionaler Hinweis, der auf der Seite angezeigt wird. */
  note?: string;
}

/** Felder, die jeder redaktionelle Inhalt besitzt. */
export interface ContentBase {
  slug: Slug;
  locale: Locale;
  editorial: EditorialInfo;
}
