import type { Article } from "@/types";

export const sisyphosGluecklich: Article = {
  slug: "sisyphos-gluecklich",
  locale: "de",
  editorial: {
    isSample: true,
    note: "Redaktionell verfasster Beispielessay. Zitate sind mit Quellen belegt; Übersetzungen aus dem Französischen sind redaktionell.",
  },
  title: "Sisyphos, glücklich",
  subtitle: "Albert Camus und die Frage, wie man ohne letzte Antworten leben kann",
  excerpt:
    "Ein Mann rollt einen Stein bergauf, der immer wieder hinabrollt. Camus macht aus diesem Bild der Vergeblichkeit eine Philosophie der Würde.",
  publishedAt: "2026-12-08",
  author: { name: "Redaktion Denkwelten" },
  categories: ["existenzphilosophie", "sinn-des-lebens"],
  tags: ["Das Absurde", "Revolte", "Sinnfrage"],
  philosophers: ["albert-camus"],
  featured: true,
  body: [
    {
      type: "paragraph",
      text: "Die Götter hatten Sisyphos dazu verurteilt, unablässig einen Felsblock einen Berg hinaufzurollen, von dessen Gipfel der Stein von selbst wieder hinunterfiel. Eine schrecklichere Strafe, so scheint es, lässt sich kaum denken: Arbeit ohne Ziel, Mühe ohne Ende, Wiederholung ohne Sinn.",
    },
    {
      type: "paragraph",
      text: "Albert Camus beginnt seinen Essay „Der Mythos des Sisyphos“ aus dem Jahr 1942 jedoch nicht mit diesem Mythos, sondern mit einer nüchternen Feststellung über die Philosophie selbst.",
    },
    {
      type: "quote",
      text: "Zu urteilen, ob das Leben es wert ist, gelebt zu werden, heißt, auf die Grundfrage der Philosophie zu antworten.",
      attribution: "Albert Camus",
      source: { work: "Der Mythos des Sisyphos", year: "1942" },
    },
    { type: "heading", text: "Was das Absurde ist" },
    {
      type: "paragraph",
      text: "Das Absurde entsteht bei Camus nicht aus der Welt allein und nicht aus dem Menschen allein. Es entsteht aus ihrem Zusammentreffen: Der Mensch verlangt nach Klarheit, nach Einheit, nach Sinn – und die Welt antwortet mit Schweigen. Dieses Missverhältnis lässt sich nicht auflösen, ohne einen seiner beiden Pole zu verleugnen.",
    },
    {
      type: "paragraph",
      text: "Camus untersucht die üblichen Fluchtwege. Man kann sich in eine Hoffnung retten, die über diese Welt hinausweist. Man kann aufgeben. Beides hält er für ein Ausweichen. Seine eigene Antwort lautet: das Absurde bewusst aushalten, ohne es zu beschönigen.",
    },
    { type: "heading", text: "Der Moment des Abstiegs" },
    {
      type: "paragraph",
      text: "Besonders interessiert Camus der Augenblick, in dem Sisyphos dem Stein hinterher ins Tal geht. In dieser Pause wird ihm seine Lage bewusst. Gerade dieses Bewusstsein, das seine Qual ausmachen müsste, macht ihn nach Camus überlegen: Er kennt sein Schicksal, und er nimmt es an, ohne sich ihm zu unterwerfen.",
    },
    {
      type: "quote",
      text: "Der Kampf selbst, hinauf zu den Gipfeln, vermag ein Menschenherz auszufüllen. Man muss sich Sisyphos als einen glücklichen Menschen vorstellen.",
      attribution: "Albert Camus",
      source: { work: "Der Mythos des Sisyphos", year: "1942", locator: "Schluss" },
    },
    {
      type: "paragraph",
      text: "Dieses Glück ist kein Zustand der Zufriedenheit, sondern eine Haltung. Es besteht darin, das eigene Leben mit offenen Augen zu führen – den Stein als den eigenen zu begreifen.",
    },
    { type: "heading", text: "Von der Einsamkeit zur Solidarität" },
    {
      type: "paragraph",
      text: "In seinem späteren Werk „Der Mensch in der Revolte“ (1951) führt Camus den Gedanken weiter. Wer sich gegen Ungerechtigkeit auflehnt, tut dies nicht nur für sich. In der Revolte entdeckt der Einzelne etwas, das er mit anderen teilt. Camus fasst dies in einer bewussten Abwandlung von Descartes' berühmtem Satz zusammen: „Ich empöre mich, also sind wir.“",
    },
    {
      type: "paragraph",
      text: "So wird aus einer Philosophie der Vergeblichkeit eine Ethik des Maßes und der Mitmenschlichkeit. Der Sinn des Lebens liegt für Camus nicht irgendwo bereit, um gefunden zu werden. Aber es gibt eine Weise, zu leben, die dem Fehlen dieses Sinns standhält – und darin ihre Würde findet.",
    },
  ],
  sources: [
    { author: "Albert Camus", work: "Der Mythos des Sisyphos", originalTitle: "Le Mythe de Sisyphe", year: "1942" },
    { author: "Albert Camus", work: "Der Mensch in der Revolte", originalTitle: "L'Homme révolté", year: "1951" },
  ],
};
