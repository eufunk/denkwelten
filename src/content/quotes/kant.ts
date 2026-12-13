import type { Quote } from "@/types";

/**
 * Zitate von Immanuel Kant.
 * Originalwortlaut, Rechtschreibung modernisiert.
 * Stellenangaben nach der Akademie-Ausgabe (AA, Band und Seite).
 */
export const kantQuotes: Quote[] = [
  {
    id: "kant-aufklaerung-definition",
    locale: "de",
    philosopher: "immanuel-kant",
    text: "Aufklärung ist der Ausgang des Menschen aus seiner selbstverschuldeten Unmündigkeit. Unmündigkeit ist das Unvermögen, sich seines Verstandes ohne Leitung eines anderen zu bedienen.",
    rendering: "original",
    source: {
      author: "Immanuel Kant",
      work: "Beantwortung der Frage: Was ist Aufklärung?",
      year: "1784",
      locator: "AA VIII, 35",
    },
    categories: ["aufklaerung", "gesellschaft-und-politik"],
  },
  {
    id: "kant-aufklaerung-sapere-aude",
    locale: "de",
    philosopher: "immanuel-kant",
    text: "Sapere aude! Habe Mut, dich deines eigenen Verstandes zu bedienen! ist also der Wahlspruch der Aufklärung.",
    rendering: "original",
    source: {
      author: "Immanuel Kant",
      work: "Beantwortung der Frage: Was ist Aufklärung?",
      year: "1784",
      locator: "AA VIII, 35",
    },
    categories: ["aufklaerung", "erkenntnistheorie"],
    note: "„Sapere aude“ (lat. „Wage es, weise zu sein“) übernimmt Kant aus den Episteln des Horaz (I 2, 40).",
  },
  {
    id: "kant-kpv-beschluss",
    locale: "de",
    philosopher: "immanuel-kant",
    text: "Zwei Dinge erfüllen das Gemüt mit immer neuer und zunehmender Bewunderung und Ehrfurcht, je öfter und anhaltender sich das Nachdenken damit beschäftigt: der bestirnte Himmel über mir und das moralische Gesetz in mir.",
    rendering: "original",
    source: {
      author: "Immanuel Kant",
      work: "Kritik der praktischen Vernunft",
      year: "1788",
      locator: "Beschluss, AA V, 161",
    },
    categories: ["aufklaerung", "ethik", "metaphysik"],
    featured: true,
  },
  {
    id: "kant-gms-kategorischer-imperativ",
    locale: "de",
    philosopher: "immanuel-kant",
    text: "Handle nur nach derjenigen Maxime, durch die du zugleich wollen kannst, dass sie ein allgemeines Gesetz werde.",
    rendering: "original",
    source: {
      author: "Immanuel Kant",
      work: "Grundlegung zur Metaphysik der Sitten",
      year: "1785",
      locator: "AA IV, 421",
    },
    categories: ["aufklaerung", "ethik"],
    note: "Die sogenannte Grundformel oder Universalisierungsformel des kategorischen Imperativs.",
  },
];
