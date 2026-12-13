import type { Metadata } from "next";

import { siteConfig } from "./site";

interface PageMetadataOptions {
  title: string;
  description: string;
  /** Pfad der Seite, z. B. „/philosophen/platon“. Wird für die kanonische URL verwendet. */
  path: string;
  type?: "website" | "article" | "profile";
  /** Nur für `type: "article"`. ISO-Datum. */
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  tags?: string[];
}

/**
 * Erzeugt einheitliche Metadaten (Titel, Beschreibung, Canonical, Open Graph, Twitter)
 * für eine Seite. Der Seitentitel wird über das Template im Root-Layout ergänzt.
 */
export function createPageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  tags,
}: PageMetadataOptions): Metadata {
  const openGraphBase = {
    title,
    description,
    url: path,
    siteName: siteConfig.name,
    locale: siteConfig.openGraphLocale,
    // Explizit gesetzt, da eigene openGraph-Angaben das geerbte Bild sonst überschreiben.
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: siteConfig.name }],
  };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph:
      type === "article"
        ? { ...openGraphBase, type, publishedTime, modifiedTime, authors, tags }
        : { ...openGraphBase, type },
    twitter: { card: "summary_large_image", title, description },
  };
}
