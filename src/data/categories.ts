import { categories } from "@/content/categories";
import type { Category, CategoryEntry, CategoryKind, Locale } from "@/types";

/**
 * Datenzugriff für Themenbereiche.
 *
 * Alle Funktionen sind bewusst `async` und erhalten die Sprache als ersten Parameter:
 * Heute lesen sie lokale Inhalte, später können sie ohne Änderung der Aufrufer
 * eine Datenbank oder ein CMS abfragen.
 */

function resolve(entry: CategoryEntry, locale: Locale): Category {
  const { editorial, ...text } = entry.text[locale];
  return { slug: entry.slug, locale, kind: entry.kind, order: entry.order, editorial, ...text };
}

const byOrder = (a: CategoryEntry, b: CategoryEntry) => a.order - b.order;

export async function getCategories(locale: Locale, kind?: CategoryKind): Promise<Category[]> {
  return categories
    .filter((entry) => !kind || entry.kind === kind)
    .sort(byOrder)
    .map((entry) => resolve(entry, locale));
}

export async function getCategoryBySlug(locale: Locale, slug: string): Promise<Category | undefined> {
  const entry = categories.find((category) => category.slug === slug);
  return entry && resolve(entry, locale);
}

export async function getCategoriesBySlugs(locale: Locale, slugs: readonly string[]): Promise<Category[]> {
  return slugs
    .map((slug) => categories.find((category) => category.slug === slug))
    .filter((entry): entry is CategoryEntry => Boolean(entry))
    .map((entry) => resolve(entry, locale));
}

/** Zuordnung Slug → Titel, z. B. für Überzeilen in Artikelkarten. */
export async function getCategoryTitleMap(locale: Locale): Promise<Record<string, string>> {
  return Object.fromEntries(categories.map((entry) => [entry.slug, entry.text[locale].title]));
}

/** Alle Slugs – sprachunabhängig, z. B. für `generateStaticParams`. */
export async function getCategorySlugs(): Promise<string[]> {
  return categories.map((entry) => entry.slug);
}
