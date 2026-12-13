import type { Locale } from "@/types";

/**
 * Zentrale Konfiguration der Website.
 * Alle seitenweiten Angaben (Name, URL, Navigation) werden ausschließlich hier gepflegt.
 */

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");

export const siteConfig = {
  name: "Denkwelten",
  tagline: "Ein Magazin für Philosophie",
  description:
    "Denkwelten ist ein digitales Magazin für Philosophie, Wissen und Erkenntnis – mit Essays, Philosophenporträts, Themenwelten und belegten Zitaten.",
  url: siteUrl,
  locale: "de" satisfies Locale,
  openGraphLocale: "de_DE",
  /** Gründungsjahr, z. B. für den Footer. */
  since: 2026,
} as const;

export interface NavigationItem {
  href: string;
  label: string;
  /** Kurzbeschreibung, z. B. für das mobile Menü oder den Footer. */
  description?: string;
}

export const mainNavigation: NavigationItem[] = [
  { href: "/philosophie", label: "Philosophie", description: "Epochen, Strömungen und Grundfragen" },
  { href: "/philosophen", label: "Philosophen", description: "Leben, Werk und zentrale Gedanken" },
  { href: "/gedanken", label: "Gedanken", description: "Essays und Artikel" },
  { href: "/zitate", label: "Zitate", description: "Belegte Worte großer Denker" },
  { href: "/ueber-uns", label: "Über uns", description: "Das Projekt Denkwelten" },
];

/** Absolute URL zu einem Pfad der Website. */
export function absoluteUrl(path = "/"): string {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
