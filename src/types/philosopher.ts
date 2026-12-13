import type { ContentBase, Slug } from "./common";

/**
 * Ein historisches Datum mit Anzeige- und Sortierwert.
 * `year` ist negativ für Jahre vor Christus.
 */
export interface HistoricalDate {
  year: number;
  /** Anzeigeform, z. B. „um 469 v. Chr.“ oder „22. April 1724“. */
  label: string;
  /** ISO-Datum (YYYY-MM-DD), sofern der genaue Tag gesichert ist. Für strukturierte Daten. */
  isoDate?: string;
  place?: string;
}

export interface PhilosopherWork {
  title: string;
  originalTitle?: string;
  /** Entstehungs- oder Erscheinungsjahr als Anzeigetext (z. B. „1781“, „um 375 v. Chr.“). */
  year?: string;
}

export interface KeyIdea {
  title: string;
  text: string;
}

export interface Philosopher extends ContentBase {
  name: string;
  /** Vollständiger oder originalsprachlicher Name, falls abweichend. */
  fullName?: string;
  born: HistoricalDate;
  died: HistoricalDate;
  /** Philosophische Ausrichtung in wenigen Worten. */
  orientation: string;
  /** Ein Satz, der den Denker charakterisiert (für Karten und Meta-Beschreibungen). */
  summary: string;
  /** Ausführliche Biografie, ein Eintrag pro Absatz. */
  biography: string[];
  keyIdeas: KeyIdea[];
  works: PhilosopherWork[];
  /**
   * Überschrift der Werkliste. Standard: „Wichtige Werke“.
   * Nützlich z. B. bei Sokrates, der selbst nichts schriftlich hinterlassen hat.
   */
  worksHeading?: string;
  /** Primäre Epoche/Strömung (Slug einer Kategorie der Art `era`). */
  era: Slug;
  /** Weitere zugeordnete Themenbereiche (Epochen oder Disziplinen). */
  categories: Slug[];
  /** Auf der Startseite hervorheben. */
  featured?: boolean;
}
