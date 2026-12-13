import type { PhilosopherEntry } from "@/types";

import { sample, sampleTranslation } from "../editorial";

export const kant: PhilosopherEntry = {
  slug: "immanuel-kant",
  born: { year: 1724, isoDate: "1724-04-22" },
  died: { year: 1804, isoDate: "1804-02-12" },
  era: "aufklaerung",
  categories: ["erkenntnistheorie", "ethik", "metaphysik", "gesellschaft-und-politik"],
  featured: true,
  text: {
    de: {
      editorial: sample,
      name: "Immanuel Kant",
      birthPlace: "Königsberg",
      deathPlace: "Königsberg",
      orientation: "Aufklärung · Transzendentalphilosophie · Pflichtethik",
      summary:
        "Der Philosoph der kritischen Vernunft, der fragte, was wir wissen können, was wir tun sollen und was wir hoffen dürfen.",
      biography: [
        "Immanuel Kant verbrachte nahezu sein gesamtes Leben in Königsberg in Ostpreußen. Nach dem Studium arbeitete er zunächst als Hauslehrer, dann viele Jahre als Privatdozent, bevor er 1770 Professor für Logik und Metaphysik wurde.",
        "Mit der „Kritik der reinen Vernunft“ (1781) leitete er eine Wende ein, die er selbst mit der kopernikanischen verglich: Nicht unsere Erkenntnis richtet sich nach den Gegenständen, sondern die Gegenstände der Erfahrung nach den Formen unserer Erkenntnis.",
        "In den folgenden Jahren entwickelte Kant eine Ethik der Autonomie, eine Theorie des ästhetischen Urteils und Schriften zu Geschichte, Recht und Frieden. Seine Antwort auf die Frage „Was ist Aufklärung?“ (1784) gilt bis heute als programmatischer Text der Epoche.",
      ],
      keyIdeas: [
        {
          title: "Kopernikanische Wende",
          text: "Raum, Zeit und Kategorien sind keine Eigenschaften der Dinge an sich, sondern Bedingungen, unter denen uns Dinge überhaupt erscheinen können.",
        },
        {
          title: "Kategorischer Imperativ",
          text: "Moralisch richtig handelt, wer nach einer Maxime handelt, die er zugleich als allgemeines Gesetz wollen kann – unabhängig von Neigungen und Folgen.",
        },
        {
          title: "Mündigkeit",
          text: "Aufklärung bedeutet, den eigenen Verstand ohne Leitung eines anderen zu gebrauchen. Sie ist eine Aufgabe, nicht ein abgeschlossener Zustand.",
        },
      ],
      works: [
        { title: "Kritik der reinen Vernunft", year: "1781" },
        { title: "Beantwortung der Frage: Was ist Aufklärung?", year: "1784" },
        { title: "Grundlegung zur Metaphysik der Sitten", year: "1785" },
        { title: "Kritik der praktischen Vernunft", year: "1788" },
        { title: "Kritik der Urteilskraft", year: "1790" },
        { title: "Zum ewigen Frieden", year: "1795" },
      ],
    },
    en: {
      editorial: sampleTranslation,
      name: "Immanuel Kant",
      birthPlace: "Königsberg",
      deathPlace: "Königsberg",
      orientation: "Enlightenment · Transcendental philosophy · Deontological ethics",
      summary:
        "The philosopher of critical reason, who asked what we can know, what we ought to do and what we may hope.",
      biography: [
        "Immanuel Kant spent almost his entire life in Königsberg in East Prussia. After his studies he worked first as a private tutor, then for many years as an unsalaried lecturer, before becoming Professor of Logic and Metaphysics in 1770.",
        "With the “Critique of Pure Reason” (1781) he initiated a turn that he himself compared to that of Copernicus: our knowledge does not conform to objects; rather, the objects of experience conform to the forms of our knowledge.",
        "In the following years Kant developed an ethics of autonomy, a theory of aesthetic judgement and writings on history, law and peace. His answer to the question “What is Enlightenment?” (1784) is still regarded as the programmatic text of the era.",
      ],
      keyIdeas: [
        {
          title: "The Copernican turn",
          text: "Space, time and the categories are not properties of things in themselves but conditions under which things can appear to us at all.",
        },
        {
          title: "The categorical imperative",
          text: "One acts morally rightly by acting on a maxim that one can at the same time will as a universal law – independently of inclinations and consequences.",
        },
        {
          title: "Maturity",
          text: "Enlightenment means using one's own understanding without the guidance of another. It is a task, not a completed state.",
        },
      ],
      works: [
        { title: "Critique of Pure Reason", year: "1781" },
        { title: "An Answer to the Question: What Is Enlightenment?", year: "1784" },
        { title: "Groundwork of the Metaphysics of Morals", year: "1785" },
        { title: "Critique of Practical Reason", year: "1788" },
        { title: "Critique of Judgement", year: "1790" },
        { title: "Toward Perpetual Peace", year: "1795" },
      ],
    },
    ru: {
      editorial: sampleTranslation,
      name: "Иммануил Кант",
      birthPlace: "Кёнигсберг",
      deathPlace: "Кёнигсберг",
      orientation: "Просвещение · Трансцендентальная философия · Этика долга",
      summary:
        "Философ критического разума, спрашивавший, что мы можем знать, что мы должны делать и на что мы смеем надеяться.",
      biography: [
        "Иммануил Кант провёл почти всю жизнь в Кёнигсберге в Восточной Пруссии. После учёбы он работал сначала домашним учителем, затем много лет приват-доцентом, прежде чем в 1770 году стал профессором логики и метафизики.",
        "«Критикой чистого разума» (1781) он совершил поворот, который сам сравнивал с коперниканским: не наше познание сообразуется с предметами, а предметы опыта – с формами нашего познания.",
        "В последующие годы Кант разработал этику автономии, теорию эстетического суждения, а также сочинения об истории, праве и мире. Его ответ на вопрос «Что такое Просвещение?» (1784) и сегодня считается программным текстом эпохи.",
      ],
      keyIdeas: [
        {
          title: "Коперниканский переворот",
          text: "Пространство, время и категории – не свойства вещей самих по себе, а условия, при которых вещи вообще могут нам являться.",
        },
        {
          title: "Категорический императив",
          text: "Морально правильно поступает тот, кто действует согласно максиме, которую он может одновременно желать как всеобщий закон, – независимо от склонностей и последствий.",
        },
        {
          title: "Совершеннолетие",
          text: "Просвещение означает пользоваться собственным рассудком без руководства со стороны другого. Это задача, а не завершённое состояние.",
        },
      ],
      works: [
        { title: "Критика чистого разума", year: "1781" },
        { title: "Ответ на вопрос: что такое Просвещение?", year: "1784" },
        { title: "Основоположение к метафизике нравов", year: "1785" },
        { title: "Критика практического разума", year: "1788" },
        { title: "Критика способности суждения", year: "1790" },
        { title: "К вечному миру", year: "1795" },
      ],
    },
  },
};
