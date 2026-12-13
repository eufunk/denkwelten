import type { QuoteEntry } from "@/types";

/**
 * Zitate von Friedrich Nietzsche.
 * Original: Deutsch, Rechtschreibung modernisiert (z. B. „todt“ → „tot“).
 * EN/RU: redaktionelle Übersetzungen. Angaben nach Werk und Aphorismus-/Abschnittsnummer.
 */

const NIETZSCHE = { de: "Friedrich Nietzsche", en: "Friedrich Nietzsche", ru: "Фридрих Ницше" };
const FW = { de: "Die fröhliche Wissenschaft", en: "The Gay Science", ru: "Весёлая наука" };
const GD = { de: "Götzen-Dämmerung", en: "Twilight of the Idols", ru: "Сумерки идолов" };
const SPRUECHE = { de: "Sprüche und Pfeile", en: "Maxims and Arrows", ru: "Изречения и стрелы" };

export const nietzscheQuotes: QuoteEntry[] = [
  {
    id: "nietzsche-fw-125",
    philosopher: "friedrich-nietzsche",
    original: { text: "Gott ist tot! Gott bleibt tot! Und wir haben ihn getötet!", language: "de" },
    source: {
      author: NIETZSCHE,
      work: FW,
      year: "1882",
      locator: {
        de: "Drittes Buch, Aph. 125 („Der tolle Mensch“)",
        en: "Book Three, § 125 (“The Madman”)",
        ru: "Книга третья, § 125 («Безумный человек»)",
      },
    },
    categories: ["moderne", "metaphysik", "sinn-des-lebens"],
    translations: {
      de: {
        note: "Im Text ruft dies „der tolle Mensch“ auf dem Marktplatz aus – eine literarische Figur, nicht Nietzsche als Erzähler.",
      },
      en: {
        text: "God is dead! God remains dead! And we have killed him!",
        note: "In the text these words are cried out in the marketplace by “the madman” – a literary figure, not Nietzsche as narrator.",
      },
      ru: {
        text: "Бог умер! Бог остаётся мёртвым! И мы его убили!",
        note: "В тексте эти слова выкрикивает на рыночной площади «безумный человек» – литературный персонаж, а не Ницше-повествователь.",
      },
    },
  },
  {
    id: "nietzsche-fw-270",
    philosopher: "friedrich-nietzsche",
    original: { text: "Was sagt dein Gewissen? – ‚Du sollst der werden, der du bist.‘", language: "de" },
    source: {
      author: NIETZSCHE,
      work: FW,
      year: "1882",
      locator: { de: "Drittes Buch, Aph. 270", en: "Book Three, § 270", ru: "Книга третья, § 270" },
    },
    categories: ["moderne", "existenzphilosophie", "bewusstsein-und-identitaet"],
    translations: {
      de: {
        note: "Die Formel geht auf den griechischen Dichter Pindar zurück (2. Pythische Ode, V. 72).",
      },
      en: {
        text: "What does your conscience say? – ‘You shall become the person you are.’",
        note: "The formula goes back to the Greek poet Pindar (Second Pythian Ode, line 72).",
      },
      ru: {
        text: "Что говорит твоя совесть? – „Ты должен стать тем, кто ты есть“.",
        note: "Формула восходит к греческому поэту Пиндару (Вторая Пифийская ода, ст. 72).",
      },
    },
  },
  {
    id: "nietzsche-gd-spruch-12",
    philosopher: "friedrich-nietzsche",
    original: { text: "Hat man sein warum? des Lebens, so verträgt man sich fast mit jedem wie?", language: "de" },
    source: {
      author: NIETZSCHE,
      work: GD,
      year: "1889",
      locator: { de: `${SPRUECHE.de}, 12`, en: `${SPRUECHE.en}, 12`, ru: `${SPRUECHE.ru}, 12` },
    },
    categories: ["moderne", "sinn-des-lebens"],
    translations: {
      de: {
        note: "Die verbreitete Form „Wer ein Warum zum Leben hat, erträgt fast jedes Wie“ ist eine spätere Paraphrase, bekannt vor allem durch Viktor E. Frankl.",
      },
      en: {
        text: "If one has one's own why? of life, one can get along with almost any how?",
        note: "The popular version “He who has a why to live can bear almost any how” is a later paraphrase, known above all through Viktor E. Frankl.",
      },
      ru: {
        text: "Если у тебя есть своё „зачем?“ жизни, ты уживёшься почти с любым „как?“.",
        note: "Распространённая форма «У кого есть зачем жить, тот выдержит почти любое как» – позднейший пересказ, известный прежде всего благодаря Виктору Франклу.",
      },
    },
  },
  {
    id: "nietzsche-gd-spruch-33",
    philosopher: "friedrich-nietzsche",
    original: { text: "Ohne Musik wäre das Leben ein Irrtum.", language: "de" },
    source: {
      author: NIETZSCHE,
      work: GD,
      year: "1889",
      locator: { de: `${SPRUECHE.de}, 33`, en: `${SPRUECHE.en}, 33`, ru: `${SPRUECHE.ru}, 33` },
    },
    categories: ["moderne", "sinn-des-lebens"],
    featured: true,
    translations: {
      de: {},
      en: { text: "Without music, life would be an error." },
      ru: { text: "Без музыки жизнь была бы ошибкой." },
    },
  },
];
