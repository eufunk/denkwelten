import { philosophers } from "@/content/philosophers";
import { formatHistoricalDate } from "@/lib/format";
import type { Locale, Philosopher, PhilosopherEntry } from "@/types";

/**
 * Datenzugriff für Philosophenprofile.
 * Sortierung: chronologisch nach Geburtsjahr.
 */

function resolve(entry: PhilosopherEntry, locale: Locale): Philosopher {
  const { birthPlace, deathPlace, ...text } = entry.text[locale];
  return {
    ...text,
    slug: entry.slug,
    locale,
    fullName: entry.originalName,
    born: { ...entry.born, label: formatHistoricalDate(entry.born, locale), place: birthPlace },
    died: { ...entry.died, label: formatHistoricalDate(entry.died, locale), place: deathPlace },
    era: entry.era,
    categories: entry.categories,
    featured: entry.featured,
  };
}

const chronological = [...philosophers].sort((a, b) => a.born.year - b.born.year);

export async function getPhilosophers(locale: Locale): Promise<Philosopher[]> {
  return chronological.map((entry) => resolve(entry, locale));
}

export async function getFeaturedPhilosophers(locale: Locale, limit?: number): Promise<Philosopher[]> {
  return (await getPhilosophers(locale)).filter((p) => p.featured).slice(0, limit);
}

export async function getPhilosopherBySlug(locale: Locale, slug: string): Promise<Philosopher | undefined> {
  const entry = philosophers.find((p) => p.slug === slug);
  return entry && resolve(entry, locale);
}

export async function getPhilosophersBySlugs(locale: Locale, slugs: readonly string[]): Promise<Philosopher[]> {
  return slugs
    .map((slug) => philosophers.find((p) => p.slug === slug))
    .filter((entry): entry is PhilosopherEntry => Boolean(entry))
    .map((entry) => resolve(entry, locale));
}

/** Alle Philosophen, die einer Kategorie zugeordnet sind (als Epoche oder Themenbereich). */
export async function getPhilosophersByCategory(locale: Locale, categorySlug: string): Promise<Philosopher[]> {
  return (await getPhilosophers(locale)).filter(
    (p) => p.era === categorySlug || p.categories.includes(categorySlug),
  );
}

/** Zuordnung Slug → Name und Slug, z. B. für Zitatangaben. */
export async function getPhilosopherLinkMap(
  locale: Locale,
): Promise<Record<string, Pick<Philosopher, "name" | "slug">>> {
  return Object.fromEntries(philosophers.map((p) => [p.slug, { name: p.text[locale].name, slug: p.slug }]));
}

/** Alle Slugs – sprachunabhängig, z. B. für `generateStaticParams`. */
export async function getPhilosopherSlugs(): Promise<string[]> {
  return philosophers.map((p) => p.slug);
}
