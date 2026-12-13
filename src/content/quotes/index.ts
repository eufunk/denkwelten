import type { Quote } from "@/types";

import { antiqueQuotes } from "./antike";
import { camusQuotes } from "./camus";
import { kantQuotes } from "./kant";
import { nietzscheQuotes } from "./nietzsche";

/**
 * Register aller Zitate.
 * Regel: Jedes Zitat braucht eine überprüfbare Quellenangabe (Werk + Stelle).
 * Übersetzungen werden mit `rendering: "editorial"` gekennzeichnet.
 */
export const quotes: Quote[] = [...antiqueQuotes, ...kantQuotes, ...nietzscheQuotes, ...camusQuotes];
