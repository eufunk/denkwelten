import type { ContentBase, Slug } from "./common";

/**
 * Art eines Themenbereichs:
 * - `era`:   Epoche oder Strömung (z. B. Antike, Aufklärung, Existenzphilosophie)
 * - `field`: Disziplin oder Grundfrage (z. B. Ethik, Metaphysik, Sinn des Lebens)
 */
export type CategoryKind = "era" | "field";

export interface Category extends ContentBase {
  title: string;
  kind: CategoryKind;
  /** Zeitliche Einordnung, nur bei Epochen (z. B. „ca. 600 v. Chr. – 529 n. Chr.“). */
  period?: string;
  /** Leitfrage, die den Themenbereich in einem Satz eröffnet. */
  guidingQuestion: string;
  /** Kurzbeschreibung für Übersichten und Meta-Beschreibungen (1–2 Sätze). */
  summary: string;
  /** Ausführliche Einführung, ein Eintrag pro Absatz. */
  introduction: string[];
  /** Sortierreihenfolge innerhalb der jeweiligen Art (aufsteigend). */
  order: number;
}

export type CategorySlug = Slug;
