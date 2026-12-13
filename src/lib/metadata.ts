import type { Metadata } from "next";

import { defaultLocale, locales, openGraphLocales, type Locale } from "@/i18n/config";
import { localizePath } from "@/i18n/paths";

import { siteConfig } from "./site";

interface PageMetadataOptions {
  locale: Locale;
  title: string;
  description: string;
  /** Pfad der Seite ohne Sprachpräfix, z. B. „/philosophen/platon“. */
  path: string;
  type?: "website" | "article" | "profile";
  /** Nur für `type: "article"`. ISO-Datum. */
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  tags?: string[];
}

/** Sprachalternativen (hreflang) für einen Pfad ohne Sprachpräfix. */
export function languageAlternates(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((locale) => [locale, localizePath(locale, path)])),
    "x-default": localizePath(defaultLocale, path),
  };
}

/**
 * Erzeugt einheitliche Metadaten (Titel, Beschreibung, Canonical, hreflang,
 * Open Graph, Twitter) für eine Seite. Der Seitentitel wird über das
 * Template im Root-Layout ergänzt.
 */
export function createPageMetadata({
  locale,
  title,
  description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  tags,
}: PageMetadataOptions): Metadata {
  const url = localizePath(locale, path);
  const openGraphBase = {
    title,
    description,
    url,
    siteName: siteConfig.name,
    locale: openGraphLocales[locale],
    alternateLocale: locales.filter((other) => other !== locale).map((other) => openGraphLocales[other]),
    // Explizit gesetzt, da eigene openGraph-Angaben das geerbte Bild sonst überschreiben.
    images: [{ url: `/${locale}/opengraph-image`, width: 1200, height: 630, alt: siteConfig.name }],
  };

  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph:
      type === "article"
        ? { ...openGraphBase, type, publishedTime, modifiedTime, authors, tags }
        : { ...openGraphBase, type },
    twitter: { card: "summary_large_image", title, description },
  };
}
