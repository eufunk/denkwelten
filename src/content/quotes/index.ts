import type { QuoteEntry } from "@/types";

import { antiqueQuotes } from "./antike";
import { camusQuotes } from "./camus";
import { kantQuotes } from "./kant";
import { nietzscheQuotes } from "./nietzsche";

/**
 * Register aller Zitate.
 * Regel: Jedes Zitat braucht eine überprüfbare Quellenangabe (Werk + Stelle).
 * Die Originalsprache steht in `original`; alle anderen Sprachfassungen gelten als Übersetzung.
 */
export const quotes: QuoteEntry[] = [...antiqueQuotes, ...kantQuotes, ...nietzscheQuotes, ...camusQuotes];
