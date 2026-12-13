import type { Philosopher } from "@/types";

export const kant: Philosopher = {
  slug: "immanuel-kant",
  locale: "de",
  editorial: {
    isSample: true,
    note: "Redaktionell formulierter Profiltext auf Grundlage gesicherter biografischer Eckdaten.",
  },
  name: "Immanuel Kant",
  born: { year: 1724, label: "22. April 1724", isoDate: "1724-04-22", place: "Königsberg" },
  died: { year: 1804, label: "12. Februar 1804", isoDate: "1804-02-12", place: "Königsberg" },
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
  era: "aufklaerung",
  categories: ["erkenntnistheorie", "ethik", "metaphysik", "gesellschaft-und-politik"],
  featured: true,
};
