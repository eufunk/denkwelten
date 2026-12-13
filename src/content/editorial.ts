import type { EditorialInfo } from "@/types";

/**
 * Wiederkehrende redaktionelle Kennzeichnungen.
 * - `sample`: redaktionell formulierter Beispieltext in der Ausgangssprache (Deutsch)
 * - `sampleTranslation`: Übersetzung davon, noch nicht redaktionell geprüft
 */
export const sample: EditorialInfo = { isSample: true };
export const sampleTranslation: EditorialInfo = { isSample: true, unreviewedTranslation: true };
