import type { Quote } from "@/types";

/**
 * Zitate von Albert Camus.
 * Deutsche Fassungen sind redaktionelle Übersetzungen aus dem Französischen.
 */
export const camusQuotes: Quote[] = [
  {
    id: "camus-sisyphos-grundfrage",
    locale: "de",
    philosopher: "albert-camus",
    text: "Zu urteilen, ob das Leben es wert ist, gelebt zu werden, heißt, auf die Grundfrage der Philosophie zu antworten.",
    rendering: "editorial",
    original: {
      text: "Juger que la vie vaut ou ne vaut pas la peine d'être vécue, c'est répondre à la question fondamentale de la philosophie.",
      language: "fr",
    },
    source: {
      author: "Albert Camus",
      work: "Der Mythos des Sisyphos",
      originalTitle: "Le Mythe de Sisyphe",
      year: "1942",
      locator: "Eröffnung des Kapitels „Das Absurde und der Selbstmord“",
    },
    categories: ["existenzphilosophie", "sinn-des-lebens"],
  },
  {
    id: "camus-sisyphos-gipfel",
    locale: "de",
    philosopher: "albert-camus",
    text: "Der Kampf selbst, hinauf zu den Gipfeln, vermag ein Menschenherz auszufüllen.",
    rendering: "editorial",
    original: {
      text: "La lutte elle-même vers les sommets suffit à remplir un cœur d'homme.",
      language: "fr",
    },
    source: {
      author: "Albert Camus",
      work: "Der Mythos des Sisyphos",
      originalTitle: "Le Mythe de Sisyphe",
      year: "1942",
      locator: "Schluss des Kapitels „Der Mythos des Sisyphos“",
    },
    categories: ["existenzphilosophie", "sinn-des-lebens"],
  },
  {
    id: "camus-sisyphos-gluecklich",
    locale: "de",
    philosopher: "albert-camus",
    text: "Man muss sich Sisyphos als einen glücklichen Menschen vorstellen.",
    rendering: "editorial",
    original: { text: "Il faut imaginer Sisyphe heureux.", language: "fr" },
    source: {
      author: "Albert Camus",
      work: "Der Mythos des Sisyphos",
      originalTitle: "Le Mythe de Sisyphe",
      year: "1942",
      locator: "Schlusssatz",
    },
    categories: ["existenzphilosophie", "sinn-des-lebens"],
    featured: true,
  },
  {
    id: "camus-revolte-wir-sind",
    locale: "de",
    philosopher: "albert-camus",
    text: "Ich empöre mich, also sind wir.",
    rendering: "editorial",
    original: { text: "Je me révolte, donc nous sommes.", language: "fr" },
    source: {
      author: "Albert Camus",
      work: "Der Mensch in der Revolte",
      originalTitle: "L'Homme révolté",
      year: "1951",
      locator: "Kapitel I „Der Mensch in der Revolte“",
    },
    categories: ["existenzphilosophie", "gesellschaft-und-politik", "ethik"],
    note: "Eine bewusste Abwandlung von Descartes' „Ich denke, also bin ich“.",
  },
];
