import type { ContentBase, EditorialInfo, Localized, Slug } from "./common";

/**
 * Art eines Themenbereichs:
 * - `era`:   Epoche oder Strömung (z. B. Antike, Aufklärung, Existenzphilosophie)
 * - `field`: Disziplin oder Grundfrage (z. B. Ethik, Metaphysik, Sinn des Lebens)
 */
export type CategoryKind = "era" | "field";

/** Übersetzbare Texte eines Themenbereichs. */
export interface CategoryText {
  title: string;
  /** Zeitliche Einordnung, nur bei Epochen (z. B. „ca. 600 v. Chr. – 529 n. Chr.“). */
  period?: string;
  /** Leitfrage, die den Themenbereich in einem Satz eröffnet. */
  guidingQuestion: string;
  /** Kurzbeschreibung für Übersichten und Meta-Beschreibungen (1–2 Sätze). */
  summary: string;
  /** Ausführliche Einführung, ein Eintrag pro Absatz. */
  introduction: string[];
  editorial: EditorialInfo;
}

/** Gespeicherte Form (in `src/content/categories`). */
export interface CategoryEntry {
  slug: Slug;
  kind: CategoryKind;
  /** Sortierreihenfolge innerhalb der jeweiligen Art (aufsteigend). */
  order: number;
  text: Localized<CategoryText>;
}

/** Aufgelöste Form für eine Sprache (Rückgabe von `src/data/categories.ts`). */
export interface Category extends ContentBase, Omit<CategoryText, "editorial"> {
  kind: CategoryKind;
  order: number;
}
