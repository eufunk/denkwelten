/**
 * Sprachkonfiguration von Denkwelten.
 * Neue Sprache: Code hier ergänzen, Wörterbuch anlegen, Inhalte übersetzen.
 */

export const locales = ["de", "en", "ru"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "de";

/** Cookie, in dem die gewählte Sprache gespeichert wird (ausgewertet in `src/proxy.ts`). */
export const LOCALE_COOKIE = "denkwelten-locale";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Bezeichnung jeder Sprache in ihrer eigenen Sprache. */
export const localeNames: Record<Locale, string> = {
  de: "Deutsch",
  en: "English",
  ru: "Русский",
};

/** Locale für `Intl` (Datums- und Zahlenformate, Pluralregeln). */
export const intlLocales: Record<Locale, string> = {
  de: "de-DE",
  en: "en-GB",
  ru: "ru-RU",
};

/** Open-Graph-Locale. */
export const openGraphLocales: Record<Locale, string> = {
  de: "de_DE",
  en: "en_US",
  ru: "ru_RU",
};

/** Typografische Anführungszeichen: [öffnend, schließend]. */
export const quotationMarks: Record<Locale, [string, string]> = {
  de: ["„", "“"],
  en: ["“", "”"],
  ru: ["«", "»"],
};

/** Ein Wert, der entweder sprachneutral oder pro Sprache angegeben ist. */
export type Translatable = string | Record<Locale, string>;

/** Löst einen `Translatable`-Wert für eine Sprache auf. */
export function translate(value: Translatable, locale: Locale): string {
  return typeof value === "string" ? value : value[locale];
}

/** Kürzel für historische Jahresangaben. */
export const historicalDateLabels: Record<Locale, { circa: string; beforeChrist: string }> = {
  de: { circa: "um", beforeChrist: "v. Chr." },
  en: { circa: "c.", beforeChrist: "BC" },
  ru: { circa: "ок.", beforeChrist: "до н. э." },
};
