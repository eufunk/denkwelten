import type { PhilosopherEntry } from "@/types";

import { sample, sampleTranslation } from "../editorial";

export const sokrates: PhilosopherEntry = {
  slug: "sokrates",
  originalName: "Σωκράτης",
  born: { year: -469, circa: true },
  died: { year: -399 },
  era: "antike",
  categories: ["ethik", "erkenntnistheorie"],
  featured: true,
  text: {
    de: {
      editorial: sample,
      name: "Sokrates",
      birthPlace: "Athen",
      deathPlace: "Athen",
      orientation: "Klassische griechische Philosophie · Ethik · Dialektik",
      summary:
        "Der Fragende aus Athen, der nichts Schriftliches hinterließ und dennoch zur Urfigur der abendländischen Philosophie wurde.",
      biography: [
        "Sokrates lebte im Athen des fünften Jahrhunderts vor Christus, zur Zeit der attischen Demokratie und des Peloponnesischen Krieges. Er selbst schrieb nichts nieder. Was wir über ihn wissen, verdanken wir vor allem den Dialogen seines Schülers Platon, den Schriften Xenophons und der Komödie „Die Wolken“ des Aristophanes – Quellen, die ein teils sehr unterschiedliches Bild zeichnen.",
        "Statt Lehrsätze zu verkünden, verwickelte Sokrates seine Mitbürger auf Marktplätzen und in Gymnasien in Gespräche. Er fragte nach dem Wesen von Tapferkeit, Frömmigkeit oder Gerechtigkeit und zeigte, dass vermeintlich sicheres Wissen oft nicht standhält.",
        "399 v. Chr. wurde Sokrates wegen Gottlosigkeit und Verführung der Jugend angeklagt und zum Tode verurteilt. Er lehnte eine mögliche Flucht ab und trank den Schierlingsbecher. Platons „Apologie“ und „Phaidon“ haben diesen Prozess und diesen Tod zu einem Gründungsereignis der Philosophie gemacht.",
      ],
      keyIdeas: [
        {
          title: "Wissen um das Nichtwissen",
          text: "Weise ist, wer die Grenzen des eigenen Wissens kennt. Diese Haltung ist kein Skeptizismus, sondern der Ausgangspunkt jeder ernsthaften Untersuchung.",
        },
        {
          title: "Elenchos – die Prüfung im Gespräch",
          text: "Durch gezieltes Nachfragen werden Widersprüche in den Überzeugungen des Gegenübers sichtbar. Ziel ist nicht die Niederlage des anderen, sondern gemeinsame Klärung.",
        },
        {
          title: "Sorge um die Seele",
          text: "Wichtiger als Besitz, Ansehen oder Macht ist, dass die Seele möglichst gut wird. Tugend und Wissen hängen dabei eng zusammen.",
        },
      ],
      worksHeading: "Quellen zu seinem Denken",
      works: [
        { title: "Platon: Apologie des Sokrates" },
        { title: "Platon: Kriton" },
        { title: "Platon: Phaidon" },
        { title: "Xenophon: Erinnerungen an Sokrates", originalTitle: "Memorabilia" },
        { title: "Aristophanes: Die Wolken", year: "423 v. Chr." },
      ],
    },
    en: {
      editorial: sampleTranslation,
      name: "Socrates",
      birthPlace: "Athens",
      deathPlace: "Athens",
      orientation: "Classical Greek philosophy · Ethics · Dialectic",
      summary:
        "The questioner from Athens who left nothing in writing and yet became the archetypal figure of Western philosophy.",
      biography: [
        "Socrates lived in fifth-century BC Athens, at the time of Athenian democracy and the Peloponnesian War. He wrote nothing himself. What we know about him we owe above all to the dialogues of his pupil Plato, the writings of Xenophon and Aristophanes' comedy “The Clouds” – sources that paint a partly very different picture.",
        "Instead of proclaiming doctrines, Socrates drew his fellow citizens into conversation in the marketplace and the gymnasia. He asked about the nature of courage, piety or justice and showed that supposedly secure knowledge often does not hold up.",
        "In 399 BC Socrates was charged with impiety and corrupting the youth and sentenced to death. He refused a possible escape and drank the hemlock. Plato's “Apology” and “Phaedo” turned this trial and this death into a founding event of philosophy.",
      ],
      keyIdeas: [
        {
          title: "Knowing that one does not know",
          text: "Wise is the one who knows the limits of their own knowledge. This attitude is not scepticism but the starting point of every serious inquiry.",
        },
        {
          title: "Elenchus – examination through dialogue",
          text: "Targeted questioning reveals contradictions in the other person's beliefs. The aim is not to defeat them but to reach clarity together.",
        },
        {
          title: "Care for the soul",
          text: "More important than possessions, reputation or power is that the soul becomes as good as possible. Virtue and knowledge are closely connected.",
        },
      ],
      worksHeading: "Sources for his thought",
      works: [
        { title: "Plato: Apology of Socrates" },
        { title: "Plato: Crito" },
        { title: "Plato: Phaedo" },
        { title: "Xenophon: Memorabilia" },
        { title: "Aristophanes: The Clouds", year: "423 BC" },
      ],
    },
    ru: {
      editorial: sampleTranslation,
      name: "Сократ",
      birthPlace: "Афины",
      deathPlace: "Афины",
      orientation: "Классическая греческая философия · Этика · Диалектика",
      summary:
        "Вопрошающий из Афин, не оставивший ни одной строки и всё же ставший прообразом западной философии.",
      biography: [
        "Сократ жил в Афинах V века до н. э., во времена афинской демократии и Пелопоннесской войны. Сам он ничего не записывал. Тем, что мы о нём знаем, мы обязаны прежде всего диалогам его ученика Платона, сочинениям Ксенофонта и комедии Аристофана «Облака» – источникам, которые рисуют местами очень разный образ.",
        "Вместо того чтобы провозглашать учения, Сократ вовлекал сограждан в беседы на рыночной площади и в гимнасиях. Он спрашивал о сущности мужества, благочестия или справедливости и показывал, что мнимо надёжное знание часто не выдерживает проверки.",
        "В 399 году до н. э. Сократа обвинили в нечестии и развращении молодёжи и приговорили к смерти. Он отказался от возможного побега и выпил цикуту. «Апология» и «Федон» Платона сделали этот суд и эту смерть одним из основополагающих событий философии.",
      ],
      keyIdeas: [
        {
          title: "Знание о незнании",
          text: "Мудр тот, кто знает границы собственного знания. Эта позиция – не скептицизм, а отправная точка любого серьёзного исследования.",
        },
        {
          title: "Эленхос – проверка в беседе",
          text: "Целенаправленные вопросы обнажают противоречия в убеждениях собеседника. Цель – не поражение другого, а совместное прояснение.",
        },
        {
          title: "Забота о душе",
          text: "Важнее имущества, славы или власти – чтобы душа стала как можно лучше. Добродетель и знание при этом тесно связаны.",
        },
      ],
      worksHeading: "Источники о его учении",
      works: [
        { title: "Платон: Апология Сократа" },
        { title: "Платон: Критон" },
        { title: "Платон: Федон" },
        { title: "Ксенофонт: Воспоминания о Сократе", originalTitle: "Memorabilia" },
        { title: "Аристофан: Облака", year: "423 до н. э." },
      ],
    },
  },
};
