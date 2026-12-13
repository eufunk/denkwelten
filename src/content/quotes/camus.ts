import type { QuoteEntry } from "@/types";

/**
 * Zitate von Albert Camus.
 * Alle Sprachfassungen sind redaktionelle Übersetzungen aus dem Französischen.
 */

const CAMUS = { de: "Albert Camus", en: "Albert Camus", ru: "Альбер Камю" };
const SISYPHOS = { de: "Der Mythos des Sisyphos", en: "The Myth of Sisyphus", ru: "Миф о Сизифе" };

export const camusQuotes: QuoteEntry[] = [
  {
    id: "camus-sisyphos-grundfrage",
    philosopher: "albert-camus",
    original: {
      text: "Juger que la vie vaut ou ne vaut pas la peine d'être vécue, c'est répondre à la question fondamentale de la philosophie.",
      language: "fr",
    },
    source: {
      author: CAMUS,
      work: SISYPHOS,
      originalTitle: "Le Mythe de Sisyphe",
      year: "1942",
      locator: {
        de: "Eröffnung des Kapitels „Das Absurde und der Selbstmord“",
        en: "Opening of the chapter “The Absurd and Suicide”",
        ru: "Начало главы «Абсурд и самоубийство»",
      },
    },
    categories: ["existenzphilosophie", "sinn-des-lebens"],
    translations: {
      de: {
        text: "Zu urteilen, ob das Leben es wert ist, gelebt zu werden, heißt, auf die Grundfrage der Philosophie zu antworten.",
      },
      en: {
        text: "To judge whether or not life is worth living is to answer the fundamental question of philosophy.",
      },
      ru: {
        text: "Решить, стоит ли жизнь того, чтобы её прожить, – значит ответить на основной вопрос философии.",
      },
    },
  },
  {
    id: "camus-sisyphos-gipfel",
    philosopher: "albert-camus",
    original: { text: "La lutte elle-même vers les sommets suffit à remplir un cœur d'homme.", language: "fr" },
    source: {
      author: CAMUS,
      work: SISYPHOS,
      originalTitle: "Le Mythe de Sisyphe",
      year: "1942",
      locator: {
        de: "Schluss des Kapitels „Der Mythos des Sisyphos“",
        en: "End of the chapter “The Myth of Sisyphus”",
        ru: "Конец главы «Миф о Сизифе»",
      },
    },
    categories: ["existenzphilosophie", "sinn-des-lebens"],
    translations: {
      de: { text: "Der Kampf selbst, hinauf zu den Gipfeln, vermag ein Menschenherz auszufüllen." },
      en: { text: "The very struggle, upwards to the summits, suffices to fill a human heart." },
      ru: { text: "Уже сама борьба, восхождение к вершинам, способна наполнить человеческое сердце." },
    },
  },
  {
    id: "camus-sisyphos-gluecklich",
    philosopher: "albert-camus",
    original: { text: "Il faut imaginer Sisyphe heureux.", language: "fr" },
    source: {
      author: CAMUS,
      work: SISYPHOS,
      originalTitle: "Le Mythe de Sisyphe",
      year: "1942",
      locator: { de: "Schlusssatz", en: "Final sentence", ru: "Заключительная фраза" },
    },
    categories: ["existenzphilosophie", "sinn-des-lebens"],
    featured: true,
    translations: {
      de: { text: "Man muss sich Sisyphos als einen glücklichen Menschen vorstellen." },
      en: { text: "One must imagine Sisyphus happy." },
      ru: { text: "Нужно представлять себе Сизифа счастливым." },
    },
  },
  {
    id: "camus-revolte-wir-sind",
    philosopher: "albert-camus",
    original: { text: "Je me révolte, donc nous sommes.", language: "fr" },
    source: {
      author: CAMUS,
      work: { de: "Der Mensch in der Revolte", en: "The Rebel", ru: "Бунтующий человек" },
      originalTitle: "L'Homme révolté",
      year: "1951",
      locator: {
        de: "Kapitel I „Der Mensch in der Revolte“",
        en: "Chapter I “The Rebel”",
        ru: "Глава I «Бунтующий человек»",
      },
    },
    categories: ["existenzphilosophie", "gesellschaft-und-politik", "ethik"],
    translations: {
      de: {
        text: "Ich empöre mich, also sind wir.",
        note: "Eine bewusste Abwandlung von Descartes' „Ich denke, also bin ich“.",
      },
      en: {
        text: "I rebel – therefore we exist.",
        note: "A deliberate variation on Descartes' “I think, therefore I am”.",
      },
      ru: {
        text: "Я бунтую, следовательно, мы существуем.",
        note: "Сознательная перекличка с формулой Декарта «Мыслю, следовательно, существую».",
      },
    },
  },
];
