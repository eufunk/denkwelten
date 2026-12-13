import type { QuoteEntry } from "@/types";

/**
 * Zitate von Immanuel Kant.
 * Original: Deutsch, Rechtschreibung modernisiert. EN/RU: redaktionelle Übersetzungen.
 * Stellenangaben nach der Akademie-Ausgabe (AA, Band und Seite).
 */

const KANT = { de: "Immanuel Kant", en: "Immanuel Kant", ru: "Иммануил Кант" };
const AUFKLAERUNG = {
  de: "Beantwortung der Frage: Was ist Aufklärung?",
  en: "An Answer to the Question: What Is Enlightenment?",
  ru: "Ответ на вопрос: что такое Просвещение?",
};

export const kantQuotes: QuoteEntry[] = [
  {
    id: "kant-aufklaerung-definition",
    philosopher: "immanuel-kant",
    original: {
      text: "Aufklärung ist der Ausgang des Menschen aus seiner selbstverschuldeten Unmündigkeit. Unmündigkeit ist das Unvermögen, sich seines Verstandes ohne Leitung eines anderen zu bedienen.",
      language: "de",
    },
    source: { author: KANT, work: AUFKLAERUNG, year: "1784", locator: "AA VIII, 35" },
    categories: ["aufklaerung", "gesellschaft-und-politik"],
    translations: {
      de: {},
      en: {
        text: "Enlightenment is the human being's exit from their self-incurred immaturity. Immaturity is the inability to use one's own understanding without the guidance of another.",
      },
      ru: {
        text: "Просвещение – это выход человека из состояния несовершеннолетия, в котором он находится по собственной вине. Несовершеннолетие – это неспособность пользоваться своим рассудком без руководства со стороны кого-то другого.",
      },
    },
  },
  {
    id: "kant-aufklaerung-sapere-aude",
    philosopher: "immanuel-kant",
    original: {
      text: "Sapere aude! Habe Mut, dich deines eigenen Verstandes zu bedienen! ist also der Wahlspruch der Aufklärung.",
      language: "de",
    },
    source: { author: KANT, work: AUFKLAERUNG, year: "1784", locator: "AA VIII, 35" },
    categories: ["aufklaerung", "erkenntnistheorie"],
    translations: {
      de: {
        note: "„Sapere aude“ (lat. „Wage es, weise zu sein“) übernimmt Kant aus den Episteln des Horaz (I 2, 40).",
      },
      en: {
        text: "Sapere aude! Have the courage to use your own understanding! – that, then, is the motto of enlightenment.",
        note: "Kant takes “sapere aude” (Latin: “dare to be wise”) from Horace's Epistles (I 2, 40).",
      },
      ru: {
        text: "Sapere aude! Имей мужество пользоваться собственным рассудком! – таков, следовательно, девиз Просвещения.",
        note: "Выражение «sapere aude» (лат. «дерзай быть мудрым») Кант заимствует из «Посланий» Горация (I 2, 40).",
      },
    },
  },
  {
    id: "kant-kpv-beschluss",
    philosopher: "immanuel-kant",
    original: {
      text: "Zwei Dinge erfüllen das Gemüt mit immer neuer und zunehmender Bewunderung und Ehrfurcht, je öfter und anhaltender sich das Nachdenken damit beschäftigt: der bestirnte Himmel über mir und das moralische Gesetz in mir.",
      language: "de",
    },
    source: {
      author: KANT,
      work: { de: "Kritik der praktischen Vernunft", en: "Critique of Practical Reason", ru: "Критика практического разума" },
      year: "1788",
      locator: { de: "Beschluss, AA V, 161", en: "Conclusion, AA V, 161", ru: "Заключение, AA V, 161" },
    },
    categories: ["aufklaerung", "ethik", "metaphysik"],
    featured: true,
    translations: {
      de: {},
      en: {
        text: "Two things fill the mind with ever new and increasing admiration and reverence, the more often and the more steadily reflection dwells on them: the starry heavens above me and the moral law within me.",
      },
      ru: {
        text: "Две вещи наполняют душу всё новым и возрастающим восхищением и благоговением, чем чаще и дольше размышление занимается ими: звёздное небо надо мной и моральный закон во мне.",
      },
    },
  },
  {
    id: "kant-gms-kategorischer-imperativ",
    philosopher: "immanuel-kant",
    original: {
      text: "Handle nur nach derjenigen Maxime, durch die du zugleich wollen kannst, dass sie ein allgemeines Gesetz werde.",
      language: "de",
    },
    source: {
      author: KANT,
      work: {
        de: "Grundlegung zur Metaphysik der Sitten",
        en: "Groundwork of the Metaphysics of Morals",
        ru: "Основоположение к метафизике нравов",
      },
      year: "1785",
      locator: "AA IV, 421",
    },
    categories: ["aufklaerung", "ethik"],
    translations: {
      de: { note: "Die sogenannte Grundformel oder Universalisierungsformel des kategorischen Imperativs." },
      en: {
        text: "Act only according to that maxim through which you can at the same time will that it should become a universal law.",
        note: "The so-called basic formula or formula of universal law of the categorical imperative.",
      },
      ru: {
        text: "Поступай только согласно такой максиме, руководствуясь которой ты в то же время можешь желать, чтобы она стала всеобщим законом.",
        note: "Так называемая основная формула, или формула всеобщего закона, категорического императива.",
      },
    },
  },
];
