import {
  historicalDateLabels,
  intlLocales,
  quotationMarks,
  type Locale,
} from "@/i18n/config";
import type { ArticleBlock, HistoricalDate, HistoricalDateEntry, SourceReference } from "@/types";

const dateFormatters = new Map<Locale, Intl.DateTimeFormat>();

/** Formatiert ein ISO-Datum (YYYY-MM-DD), z. B. „4. November 2026“ / „4 November 2026“ / „4 ноября 2026 г.“. */
export function formatDate(isoDate: string, locale: Locale): string {
  let formatter = dateFormatters.get(locale);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(intlLocales[locale], {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
    dateFormatters.set(locale, formatter);
  }
  return formatter.format(new Date(`${isoDate}T00:00:00Z`));
}

/**
 * Anzeigeform eines historischen Datums:
 * tagesgenau („22. April 1724“) oder als Jahr („um 469 v. Chr.“, „c. 469 BC“, „ок. 469 до н. э.“).
 */
export function formatHistoricalDate(date: HistoricalDateEntry, locale: Locale): string {
  if (date.isoDate) return formatDate(date.isoDate, locale);
  const labels = historicalDateLabels[locale];
  const years = date.altYear ? `${Math.abs(date.year)}/${Math.abs(date.altYear)}` : `${Math.abs(date.year)}`;
  const circa = date.circa ? `${labels.circa} ` : "";
  const era = date.year < 0 ? ` ${labels.beforeChrist}` : "";
  return `${circa}${years}${era}`;
}

/** Lebensdaten, z. B. „384 – 322 v. Chr.“ bzw. „1724 – 1804“. */
export function formatLifespan(born: HistoricalDate, died: HistoricalDate, locale: Locale): string {
  if (born.year < 0 && died.year < 0) {
    const suffix = ` ${historicalDateLabels[locale].beforeChrist}`;
    return `${born.label.replace(suffix, "")} – ${died.label}`;
  }
  return `${born.year} – ${died.year}`;
}

/** Setzt Text in die typografischen Anführungszeichen der Sprache. */
export function quote(text: string, locale: Locale): string {
  const [open, close] = quotationMarks[locale];
  return `${open}${text}${close}`;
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
