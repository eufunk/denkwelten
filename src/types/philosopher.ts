import type { ContentBase, EditorialInfo, Localized, Slug } from "./common";

/**
 * Gespeichertes historisches Datum. `year` ist negativ für Jahre vor Christus.
 * Die Anzeigeform (z. B. „um 469 v. Chr.“ / „c. 469 BC“) wird pro Sprache erzeugt.
 */
export interface HistoricalDateEntry {
  year: number;
  /** Zweites mögliches Jahr bei unsicherer Datierung (z. B. 428/427 v. Chr.). */
  altYear?: number;
  /** Ungefähre Angabe („um“). */
  circa?: boolean;
  /** ISO-Datum (YYYY-MM-DD), sofern der genaue Tag gesichert ist. */
  isoDate?: string;
}

/** Aufgelöstes historisches Datum. */
export interface HistoricalDate {
  year: number;
  /** Anzeigeform in der jeweiligen Sprache. */
  label: string;
  isoDate?: string;
  place?: string;
}

export interface PhilosopherWork {
  title: string;
  originalTitle?: string;
  /** Entstehungs- oder Erscheinungsjahr als Anzeigetext (z. B. „1781“). */
  year?: string;
}

export interface KeyIdea {
  title: string;
  text: string;
}

/** Übersetzbare Texte eines Philosophenprofils. */
export interface PhilosopherText {
  name: string;
  birthPlace?: string;
  deathPlace?: string;
  /** Philosophische Ausrichtung in wenigen Worten. */
  orientation: string;
  /** Ein Satz, der den Denker charakterisiert (für Karten und Meta-Beschreibungen). */
  summary: string;
  /** Ausführliche Biografie, ein Eintrag pro Absatz. */
  biography: string[];
  keyIdeas: KeyIdea[];
  works: PhilosopherWork[];
  /** Überschrift der Werkliste, falls abweichend vom Standard („Wichtige Werke“). */
  worksHeading?: string;
  editorial: EditorialInfo;
}

/** Gespeicherte Form (in `src/content/philosophers`). */
export interface PhilosopherEntry {
  slug: Slug;
  /** Name in Originalschrift oder vollständiger Originalname (z. B. „Σωκράτης“). */
  originalName?: string;
  born: HistoricalDateEntry;
  died: HistoricalDateEntry;
  /** Primäre Epoche/Strömung (Slug einer Kategorie der Art `era`). */
  era: Slug;
  /** Weitere zugeordnete Themenbereiche (Epochen oder Disziplinen). */
  categories: Slug[];
  /** Auf der Startseite hervorheben. */
  featured?: boolean;
  text: Localized<PhilosopherText>;
}

/** Aufgelöste Form für eine Sprache (Rückgabe von `src/data/philosophers.ts`). */
export interface Philosopher extends ContentBase {
  name: string;
  fullName?: string;
  born: HistoricalDate;
  died: HistoricalDate;
  orientation: string;
  summary: string;
  biography: string[];
  keyIdeas: KeyIdea[];
  works: PhilosopherWork[];
  worksHeading?: string;
  era: Slug;
  categories: Slug[];
  featured?: boolean;
}
