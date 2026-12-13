import { philosophers } from "@/content/philosophers";
import type { Philosopher } from "@/types";

/**
 * Datenzugriff für Philosophenprofile.
 * Sortierung: chronologisch nach Geburtsjahr.
 */

const chronologically = (a: Philosopher, b: Philosopher) => a.born.year - b.born.year;

export async function getPhilosophers(): Promise<Philosopher[]> {
  return [...philosophers].sort(chronologically);
}

export async function getFeaturedPhilosophers(limit?: number): Promise<Philosopher[]> {
  return (await getPhilosophers()).filter((p) => p.featured).slice(0, limit);
}

export async function getPhilosopherBySlug(slug: string): Promise<Philosopher | undefined> {
  return philosophers.find((p) => p.slug === slug);
}

export async function getPhilosophersBySlugs(slugs: readonly string[]): Promise<Philosopher[]> {
  return slugs
    .map((slug) => philosophers.find((p) => p.slug === slug))
    .filter((p): p is Philosopher => Boolean(p));
}

/** Alle Philosophen, die einer Kategorie zugeordnet sind (als Epoche oder Themenbereich). */
export async function getPhilosophersByCategory(categorySlug: string): Promise<Philosopher[]> {
  return (await getPhilosophers()).filter(
    (p) => p.era === categorySlug || p.categories.includes(categorySlug),
  );
}

/** Zuordnung Slug → Name und Slug, z. B. für Zitatangaben. */
export async function getPhilosopherLinkMap(): Promise<Record<string, Pick<Philosopher, "name" | "slug">>> {
  return Object.fromEntries(philosophers.map((p) => [p.slug, { name: p.name, slug: p.slug }]));
}
