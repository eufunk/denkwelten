import type { CategoryEntry } from "@/types";

import { eras } from "./eras";
import { fields } from "./fields";

/**
 * Register aller Themenbereiche (in allen Sprachen).
 * Neue Themenbereiche werden in `eras.ts` oder `fields.ts` ergänzt.
 */
export const categories: CategoryEntry[] = [...eras, ...fields];
