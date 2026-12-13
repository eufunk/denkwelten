/**
 * Gemeinsame Basistypen, die von allen Inhaltstypen verwendet werden.
 */
import type { Locale } from "@/i18n/config";

export type { Locale, Translatable } from "@/i18n/config";

/** Ein Wert pro Sprache. TypeScript erzwingt, dass alle Sprachen vorhanden sind. */
export type Localized<T> = Record<Locale, T>;

/** URL-taugliche Kennung eines Inhalts (Kleinbuchstaben, Bindestriche, keine Umlaute). */
export type Slug = string;

/**
 * Bibliografische Angabe zu einem Werk (in einer Sprache aufgelöst).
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
 * Redaktionelle Kennzeichnung – pro Sprachfassung.
 */
export interface EditorialInfo {
  /** `true`, wenn der Text redaktionell verfasst wurde und als Beispielinhalt dient. */
  isSample: boolean;
  /** Optionaler Hinweis. Ohne Angabe wird ein Standardtext aus dem Wörterbuch angezeigt. */
  note?: string;
  /** `true`, wenn diese Sprachfassung eine noch nicht geprüfte Übersetzung ist. */
  unreviewedTranslation?: boolean;
}

/** Felder, die jeder aufgelöste redaktionelle Inhalt besitzt. */
export interface ContentBase {
  slug: Slug;
  locale: Locale;
  editorial: EditorialInfo;
}
