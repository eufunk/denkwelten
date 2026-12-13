import type { ArticleBlock, HistoricalDate, SourceReference } from "@/types";

const dateFormatter = new Intl.DateTimeFormat("de-DE", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** Formatiert ein ISO-Datum (YYYY-MM-DD) als „4. November 2026“. Zeitzonenunabhängig. */
export function formatDate(isoDate: string): string {
  return dateFormatter.format(new Date(`${isoDate}T00:00:00Z`));
}

/** Lebensdaten als „384 – 322 v. Chr.“ bzw. „1724 – 1804“. */
export function formatLifespan(born: HistoricalDate, died: HistoricalDate): string {
  const bc = (year: number) => year < 0;
  if (bc(born.year) && bc(died.year)) {
    const strip = (label: string) => label.replace(/\s*v\. Chr\.$/, "");
    return `${strip(born.label)} – ${died.label}`;
  }
  return `${born.year} – ${died.year}`;
}

/** Quellenangabe als lesbarer Text, z. B. „Platon, Apologie des Sokrates, 38a“. */
export function formatSource(source: SourceReference, { withAuthor = true } = {}): string {
  const parts = [
    withAuthor ? source.author : undefined,
    source.year ? `${source.work} (${source.year})` : source.work,
    source.locator,
  ];
  return parts.filter(Boolean).join(", ");
}

const WORDS_PER_MINUTE = 200;

/** Geschätzte Lesezeit in Minuten (mindestens 1). */
export function readingTime(blocks: ArticleBlock[]): number {
  const text = blocks
    .map((block) => (block.type === "list" ? block.items.join(" ") : block.text))
    .join(" ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

/** Römische Ziffern für Abschnittsnummerierungen (1–39 genügt für das Layout). */
export function toRoman(value: number): string {
  const numerals: [number, string][] = [
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ];
  let rest = value;
  let result = "";
  for (const [amount, numeral] of numerals) {
    while (rest >= amount) {
      result += numeral;
      rest -= amount;
    }
  }
  return result;
}

/** Deutsche Mengenangabe, z. B. „1 Beitrag“ / „3 Beiträge“. */
export function pluralize(count: number, singular: string, plural: string): string {
  return `${count} ${count === 1 ? singular : plural}`;
}
