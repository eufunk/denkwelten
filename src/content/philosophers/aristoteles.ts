import type { PhilosopherEntry } from "@/types";

import { sample, sampleTranslation } from "../editorial";

export const aristoteles: PhilosopherEntry = {
  slug: "aristoteles",
  originalName: "Ἀριστοτέλης",
  born: { year: -384 },
  died: { year: -322 },
  era: "antike",
  categories: ["ethik", "metaphysik", "gesellschaft-und-politik"],
  featured: true,
  text: {
    de: {
      editorial: sample,
      name: "Aristoteles",
      birthPlace: "Stageira",
      deathPlace: "Chalkis",
      orientation: "Klassische griechische Philosophie · Logik · Tugendethik",
      summary:
        "Der große Systematiker der Antike, der Logik, Naturforschung, Ethik und Politik als eigenständige Wissensgebiete begründete.",
      biography: [
        "Aristoteles stammte aus Stageira auf der Halbinsel Chalkidike. Mit etwa siebzehn Jahren kam er nach Athen und gehörte rund zwanzig Jahre lang Platons Akademie an.",
        "Nach Platons Tod verließ er Athen, forschte unter anderem auf Lesbos und wurde später Lehrer des jungen Alexander von Makedonien. 335 v. Chr. kehrte er nach Athen zurück und gründete dort eine eigene Schule, das Lykeion.",
        "Nach dem Tod Alexanders wuchs in Athen die Stimmung gegen Makedonien. Aristoteles zog sich nach Chalkis auf Euböa zurück, wo er 322 v. Chr. starb. Die überlieferten Schriften sind überwiegend Lehr- und Vorlesungstexte; seine zu Lebzeiten veröffentlichten Dialoge sind bis auf Fragmente verloren.",
      ],
      keyIdeas: [
        {
          title: "Eudaimonie",
          text: "Das höchste Gut des Menschen ist ein gelingendes Leben. Es besteht in einer Tätigkeit der Seele gemäß der Tugend – über ein ganzes Leben hinweg.",
        },
        {
          title: "Die rechte Mitte",
          text: "Charaktertugenden liegen zwischen zwei Extremen: Tapferkeit etwa zwischen Feigheit und Tollkühnheit. Die Mitte ist dabei keine mechanische Durchschnittsgröße, sondern situationsbezogen.",
        },
        {
          title: "Der Mensch als politisches Lebewesen",
          text: "Der Mensch verwirklicht seine Natur nur in Gemeinschaft. Die Polis ist daher kein bloßer Zweckverband, sondern Ort des guten Lebens.",
        },
      ],
      works: [
        { title: "Organon", originalTitle: "Schriften zur Logik" },
        { title: "Physik" },
        { title: "Metaphysik" },
        { title: "Nikomachische Ethik" },
        { title: "Politik" },
        { title: "Poetik" },
      ],
    },
    en: {
      editorial: sampleTranslation,
      name: "Aristotle",
      birthPlace: "Stagira",
      deathPlace: "Chalcis",
      orientation: "Classical Greek philosophy · Logic · Virtue ethics",
      summary:
        "The great systematiser of antiquity, who founded logic, natural science, ethics and politics as distinct fields of knowledge.",
      biography: [
        "Aristotle came from Stagira on the Chalcidice peninsula. At about seventeen he went to Athens and belonged to Plato's Academy for some twenty years.",
        "After Plato's death he left Athens, carried out research on Lesbos among other places and later became tutor to the young Alexander of Macedon. In 335 BC he returned to Athens and founded his own school there, the Lyceum.",
        "After Alexander's death, anti-Macedonian sentiment grew in Athens. Aristotle withdrew to Chalcis on Euboea, where he died in 322 BC. The surviving writings are mostly teaching and lecture texts; the dialogues he published during his lifetime are lost except for fragments.",
      ],
      keyIdeas: [
        {
          title: "Eudaimonia",
          text: "The highest human good is a flourishing life. It consists in an activity of the soul in accordance with virtue – over a complete life.",
        },
        {
          title: "The mean",
          text: "Virtues of character lie between two extremes: courage, for example, between cowardice and recklessness. The mean is not a mechanical average but depends on the situation.",
        },
        {
          title: "The human being as a political animal",
          text: "Human beings realise their nature only in community. The polis is therefore not a mere association of convenience but the place of the good life.",
        },
      ],
      works: [
        { title: "Organon", originalTitle: "Writings on logic" },
        { title: "Physics" },
        { title: "Metaphysics" },
        { title: "Nicomachean Ethics" },
        { title: "Politics" },
        { title: "Poetics" },
      ],
    },
    ru: {
      editorial: sampleTranslation,
      name: "Аристотель",
      birthPlace: "Стагира",
      deathPlace: "Халкида",
      orientation: "Классическая греческая философия · Логика · Этика добродетели",
      summary:
        "Великий систематик Античности, обосновавший логику, естествознание, этику и политику как самостоятельные области знания.",
      biography: [
        "Аристотель происходил из Стагиры на полуострове Халкидика. Примерно в семнадцать лет он прибыл в Афины и около двадцати лет состоял в платоновской Академии.",
        "После смерти Платона он покинул Афины, занимался исследованиями, в частности на Лесбосе, а затем стал наставником юного Александра Македонского. В 335 году до н. э. он вернулся в Афины и основал там собственную школу – Ликей.",
        "После смерти Александра в Афинах усилились антимакедонские настроения. Аристотель удалился в Халкиду на Эвбее, где и умер в 322 году до н. э. Дошедшие до нас сочинения – в основном учебные тексты и записи лекций; диалоги, опубликованные им при жизни, утрачены, за исключением фрагментов.",
      ],
      keyIdeas: [
        {
          title: "Эвдемония",
          text: "Высшее благо человека – удавшаяся жизнь. Она состоит в деятельности души сообразно добродетели – на протяжении всей жизни.",
        },
        {
          title: "Золотая середина",
          text: "Добродетели характера лежат между двумя крайностями: мужество, например, – между трусостью и безрассудством. Середина – не механическое среднее, а зависит от ситуации.",
        },
        {
          title: "Человек как политическое существо",
          text: "Человек осуществляет свою природу только в сообществе. Поэтому полис – не просто союз ради выгоды, а место благой жизни.",
        },
      ],
      works: [
        { title: "Органон", originalTitle: "Логические сочинения" },
        { title: "Физика" },
        { title: "Метафизика" },
        { title: "Никомахова этика" },
        { title: "Политика" },
        { title: "Поэтика" },
      ],
    },
  },
};
