import type { Article } from "@/types";

import { amAnfangStehtDasStaunen } from "./am-anfang-steht-das-staunen";
import { eineSchwalbeMachtNochKeinenFruehling } from "./eine-schwalbe-macht-noch-keinen-fruehling";
import { mutZumEigenenVerstand } from "./mut-zum-eigenen-verstand";
import { nachDemTodGottes } from "./nach-dem-tod-gottes";
import { sisyphosGluecklich } from "./sisyphos-gluecklich";

/**
 * Register aller Artikel und Essays.
 * Neuer Artikel: Datei in diesem Ordner anlegen und hier ergänzen.
 * Die Sortierung (nach Datum) übernimmt `src/data/articles.ts`.
 */
export const articles: Article[] = [
  amAnfangStehtDasStaunen,
  eineSchwalbeMachtNochKeinenFruehling,
  mutZumEigenenVerstand,
  nachDemTodGottes,
  sisyphosGluecklich,
];
