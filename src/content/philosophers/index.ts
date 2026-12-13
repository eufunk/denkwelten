import type { PhilosopherEntry } from "@/types";

import { aristoteles } from "./aristoteles";
import { camus } from "./camus";
import { kant } from "./kant";
import { nietzsche } from "./nietzsche";
import { platon } from "./platon";
import { sokrates } from "./sokrates";

/**
 * Register aller Philosophenprofile (in allen Sprachen).
 * Neues Profil: Datei in diesem Ordner anlegen und hier ergänzen.
 * Die Reihenfolge ist unerheblich – sortiert wird in `src/data/philosophers.ts`.
 */
export const philosophers: PhilosopherEntry[] = [sokrates, platon, aristoteles, kant, nietzsche, camus];
