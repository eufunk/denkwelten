import type { Philosopher } from "@/types";

import { aristoteles } from "./aristoteles";
import { camus } from "./camus";
import { kant } from "./kant";
import { nietzsche } from "./nietzsche";
import { platon } from "./platon";
import { sokrates } from "./sokrates";

/**
 * Register aller Philosophenprofile.
 * Neues Profil: Datei in diesem Ordner anlegen und hier ergänzen.
 * Die Reihenfolge ist unerheblich – sortiert wird in `src/data/philosophers.ts`.
 */
export const philosophers: Philosopher[] = [sokrates, platon, aristoteles, kant, nietzsche, camus];
