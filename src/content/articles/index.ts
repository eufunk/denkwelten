import type { Article, Localized } from "@/types";

import * as de from "./de/am-anfang-steht-das-staunen";
import * as deSchwalbe from "./de/eine-schwalbe-macht-noch-keinen-fruehling";
import * as deVerstand from "./de/mut-zum-eigenen-verstand";
import * as deGott from "./de/nach-dem-tod-gottes";
import * as deSisyphos from "./de/sisyphos-gluecklich";
import * as en from "./en/am-anfang-steht-das-staunen";
import * as enSchwalbe from "./en/eine-schwalbe-macht-noch-keinen-fruehling";
import * as enVerstand from "./en/mut-zum-eigenen-verstand";
import * as enGott from "./en/nach-dem-tod-gottes";
import * as enSisyphos from "./en/sisyphos-gluecklich";
import * as ru from "./ru/am-anfang-steht-das-staunen";
import * as ruSchwalbe from "./ru/eine-schwalbe-macht-noch-keinen-fruehling";
import * as ruVerstand from "./ru/mut-zum-eigenen-verstand";
import * as ruGott from "./ru/nach-dem-tod-gottes";
import * as ruSisyphos from "./ru/sisyphos-gluecklich";

/**
 * Register aller Artikel, getrennt nach Sprache.
 *
 * Neuer Artikel: in `de/`, `en/` und `ru/` je eine Datei mit demselben Slug anlegen
 * und hier ergänzen. Fehlt eine Sprachfassung, bricht der Build mit einer
 * Fehlermeldung ab (Prüfung in `src/data/articles.ts`).
 */
export const articles: Localized<Article[]> = {
  de: [
    de.amAnfangStehtDasStaunen,
    deSchwalbe.eineSchwalbeMachtNochKeinenFruehling,
    deVerstand.mutZumEigenenVerstand,
    deGott.nachDemTodGottes,
    deSisyphos.sisyphosGluecklich,
  ],
  en: [
    en.amAnfangStehtDasStaunen,
    enSchwalbe.eineSchwalbeMachtNochKeinenFruehling,
    enVerstand.mutZumEigenenVerstand,
    enGott.nachDemTodGottes,
    enSisyphos.sisyphosGluecklich,
  ],
  ru: [
    ru.amAnfangStehtDasStaunen,
    ruSchwalbe.eineSchwalbeMachtNochKeinenFruehling,
    ruVerstand.mutZumEigenenVerstand,
    ruGott.nachDemTodGottes,
    ruSisyphos.sisyphosGluecklich,
  ],
};
