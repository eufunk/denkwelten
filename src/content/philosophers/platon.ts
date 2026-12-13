import type { PhilosopherEntry } from "@/types";

import { sample, sampleTranslation } from "../editorial";

export const platon: PhilosopherEntry = {
  slug: "platon",
  originalName: "Πλάτων",
  born: { year: -428, altYear: -427 },
  died: { year: -348, altYear: -347 },
  era: "antike",
  categories: ["metaphysik", "erkenntnistheorie", "gesellschaft-und-politik"],
  text: {
    de: {
      editorial: sample,
      name: "Platon",
      birthPlace: "Athen",
      deathPlace: "Athen",
      orientation: "Klassische griechische Philosophie · Ideenlehre · Politische Philosophie",
      summary:
        "Schüler des Sokrates, Gründer der Akademie und Verfasser von Dialogen, die bis heute als Grundtexte der Philosophie gelesen werden.",
      biography: [
        "Platon entstammte einer angesehenen athenischen Familie. Die Begegnung mit Sokrates und dessen Hinrichtung im Jahr 399 v. Chr. wurden zum Wendepunkt seines Lebens: Statt eine politische Laufbahn einzuschlagen, widmete er sich der Philosophie.",
        "Um 387 v. Chr. gründete er in Athen die Akademie, eine Schule, die – mit Unterbrechungen und Wandlungen – über Jahrhunderte Bestand hatte. Zu ihren Mitgliedern gehörte rund zwanzig Jahre lang auch Aristoteles.",
        "Platons Werk ist fast vollständig überliefert. Er schrieb keine Lehrbücher, sondern Dialoge, in denen meist Sokrates das Gespräch führt. Diese literarische Form macht es bis heute zur Aufgabe der Leserinnen und Leser, die eigentliche Position Platons zu erschließen.",
      ],
      keyIdeas: [
        {
          title: "Ideenlehre",
          text: "Hinter den veränderlichen Dingen der Wahrnehmung stehen unveränderliche Urbilder – die Ideen. Wahre Erkenntnis richtet sich auf sie, nicht auf ihre Abbilder.",
        },
        {
          title: "Das Höhlengleichnis",
          text: "In der Politeia vergleicht Platon die menschliche Lage mit Gefangenen, die nur Schatten an einer Höhlenwand sehen. Philosophie ist der mühsame Aufstieg ins Licht.",
        },
        {
          title: "Gerechtigkeit in Seele und Staat",
          text: "Gerecht ist ein Gemeinwesen – wie eine Seele –, wenn jeder Teil das ihm Gemäße tut. Daraus entwickelt Platon das Ideal der Philosophenherrschaft.",
        },
      ],
      works: [
        { title: "Apologie des Sokrates" },
        { title: "Symposion" },
        { title: "Phaidon" },
        { title: "Politeia", originalTitle: "Der Staat" },
        { title: "Theaitetos" },
        { title: "Timaios" },
      ],
    },
    en: {
      editorial: sampleTranslation,
      name: "Plato",
      birthPlace: "Athens",
      deathPlace: "Athens",
      orientation: "Classical Greek philosophy · Theory of Forms · Political philosophy",
      summary:
        "Pupil of Socrates, founder of the Academy and author of dialogues that are still read today as foundational texts of philosophy.",
      biography: [
        "Plato came from a distinguished Athenian family. His encounter with Socrates and Socrates' execution in 399 BC became the turning point of his life: instead of pursuing a political career, he devoted himself to philosophy.",
        "Around 387 BC he founded the Academy in Athens, a school that – with interruptions and transformations – endured for centuries. Aristotle was among its members for some twenty years.",
        "Plato's work has come down to us almost in its entirety. He wrote no textbooks but dialogues, in which Socrates usually leads the conversation. This literary form still leaves it to readers to work out what Plato's own position actually is.",
      ],
      keyIdeas: [
        {
          title: "Theory of Forms",
          text: "Behind the changeable things of perception stand unchanging archetypes – the Forms. True knowledge is directed at them, not at their copies.",
        },
        {
          title: "The Allegory of the Cave",
          text: "In the Republic, Plato compares the human condition to that of prisoners who see only shadows on the wall of a cave. Philosophy is the arduous ascent into the light.",
        },
        {
          title: "Justice in soul and state",
          text: "A community – like a soul – is just when each part does what befits it. From this Plato develops the ideal of rule by philosophers.",
        },
      ],
      works: [
        { title: "Apology of Socrates" },
        { title: "Symposium" },
        { title: "Phaedo" },
        { title: "Republic", originalTitle: "Politeia" },
        { title: "Theaetetus" },
        { title: "Timaeus" },
      ],
    },
    ru: {
      editorial: sampleTranslation,
      name: "Платон",
      birthPlace: "Афины",
      deathPlace: "Афины",
      orientation: "Классическая греческая философия · Учение об идеях · Политическая философия",
      summary:
        "Ученик Сократа, основатель Академии и автор диалогов, которые по сей день читаются как основополагающие тексты философии.",
      biography: [
        "Платон происходил из знатной афинской семьи. Встреча с Сократом и его казнь в 399 году до н. э. стали поворотным пунктом в его жизни: вместо политической карьеры он посвятил себя философии.",
        "Около 387 года до н. э. он основал в Афинах Академию – школу, которая с перерывами и изменениями просуществовала несколько столетий. Около двадцати лет её членом был и Аристотель.",
        "Сочинения Платона дошли до нас почти полностью. Он писал не учебники, а диалоги, в которых беседу чаще всего ведёт Сократ. Эта литературная форма и сегодня оставляет читателю задачу понять, какова же собственная позиция Платона.",
      ],
      keyIdeas: [
        {
          title: "Учение об идеях",
          text: "За изменчивыми вещами восприятия стоят неизменные первообразы – идеи. Истинное познание направлено на них, а не на их подобия.",
        },
        {
          title: "Миф о пещере",
          text: "В «Государстве» Платон сравнивает положение человека с узниками, которые видят лишь тени на стене пещеры. Философия – трудный подъём к свету.",
        },
        {
          title: "Справедливость в душе и в государстве",
          text: "Государство, как и душа, справедливо, когда каждая часть делает то, что ей подобает. Отсюда Платон выводит идеал правления философов.",
        },
      ],
      works: [
        { title: "Апология Сократа" },
        { title: "Пир" },
        { title: "Федон" },
        { title: "Государство", originalTitle: "Politeia" },
        { title: "Теэтет" },
        { title: "Тимей" },
      ],
    },
  },
};
