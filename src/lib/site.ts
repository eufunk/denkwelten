/**
 * Zentrale, sprachunabhängige Konfiguration der Website.
 * Übersetzbare Texte (Untertitel, Beschreibung, Navigationsbezeichnungen)
 * stehen in den Wörterbüchern unter `src/i18n/dictionaries/`.
 */

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");

export const siteConfig = {
  name: "Denkwelten",
  url: siteUrl,
  /** Gründungsjahr, z. B. für den Footer. */
  since: 2026,
} as const;

/** Hauptnavigation: Schlüssel im Wörterbuch (`nav.items`) und Pfad ohne Sprachpräfix. */
export const mainNavigation = [
  { key: "philosophy", path: "/philosophie" },
  { key: "philosophers", path: "/philosophen" },
  { key: "articles", path: "/gedanken" },
  { key: "quotes", path: "/zitate" },
  { key: "about", path: "/ueber-uns" },
] as const;

export interface NavigationItem {
  href: string;
  label: string;
  description?: string;
}

/** Absolute URL zu einem Pfad der Website. */
export function absoluteUrl(path = "/"): string {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
