import { categories } from "@/content/categories";
import type { Category, CategoryKind } from "@/types";

/**
 * Datenzugriff für Themenbereiche.
 *
 * Alle Funktionen sind bewusst `async`: Heute lesen sie lokale Inhalte,
 * später können sie ohne Änderung der Aufrufer eine Datenbank oder ein CMS abfragen.
 */

const byOrder = (a: Category, b: Category) => a.order - b.order;

export async function getCategories(kind?: CategoryKind): Promise<Category[]> {
  return categories.filter((category) => !kind || category.kind === kind).sort(byOrder);
}

export async function getCategoryBySlug(slug: string): Promise<Category | undefined> {
  return categories.find((category) => category.slug === slug);
}

export async function getCategoriesBySlugs(slugs: readonly string[]): Promise<Category[]> {
  return slugs
    .map((slug) => categories.find((category) => category.slug === slug))
    .filter((category): category is Category => Boolean(category));
}

/** Zuordnung Slug → Titel, z. B. für Überzeilen in Artikelkarten. */
export async function getCategoryTitleMap(): Promise<Record<string, string>> {
  return Object.fromEntries(categories.map((category) => [category.slug, category.title]));
}
