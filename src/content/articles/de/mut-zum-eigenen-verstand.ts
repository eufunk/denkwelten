import type { Article } from "@/types";

export const mutZumEigenenVerstand: Article = {
  slug: "mut-zum-eigenen-verstand",
  locale: "de",
  editorial: {
    isSample: true,
    note: "Redaktionell verfasster Beispielessay. Kant wird im Originalwortlaut mit modernisierter Rechtschreibung zitiert.",
  },
  title: "Mut zum eigenen Verstand",
  subtitle: "Was Kants Antwort auf die Frage „Was ist Aufklärung?“ heute bedeuten kann",
  excerpt:
    "1784 formulierte Immanuel Kant den Wahlspruch einer Epoche. Sein kurzer Aufsatz ist keine historische Fußnote, sondern eine Herausforderung an jede Gegenwart.",
  publishedAt: "2026-11-20",
  author: { name: "Redaktion Denkwelten" },
  categories: ["aufklaerung", "gesellschaft-und-politik", "erkenntnistheorie"],
  tags: ["Mündigkeit", "Vernunft", "Öffentlichkeit"],
  philosophers: ["immanuel-kant"],
  featured: true,
  body: [
    {
      type: "paragraph",
      text: "Im Dezember 1784 erschien in der Berlinischen Monatsschrift ein Aufsatz von wenigen Seiten. Sein Verfasser, der Königsberger Professor Immanuel Kant, antwortete darin auf eine Frage, die in der Zeitschrift zuvor aufgeworfen worden war: Was ist eigentlich Aufklärung?",
    },
    {
      type: "quote",
      text: "Aufklärung ist der Ausgang des Menschen aus seiner selbstverschuldeten Unmündigkeit. Unmündigkeit ist das Unvermögen, sich seines Verstandes ohne Leitung eines anderen zu bedienen.",
      attribution: "Immanuel Kant",
      source: { work: "Beantwortung der Frage: Was ist Aufklärung?", year: "1784", locator: "AA VIII, 35" },
    },
    { type: "heading", text: "Selbstverschuldet – ein unbequemes Wort" },
    {
      type: "paragraph",
      text: "Kant spricht nicht von einer Unmündigkeit, die uns von außen auferlegt wird, sondern von einer selbstverschuldeten. Selbstverschuldet ist sie dann, wenn ihre Ursache nicht im Mangel an Verstand liegt, sondern im Mangel an Entschlossenheit und Mut, ihn ohne Anleitung zu gebrauchen.",
    },
    {
      type: "paragraph",
      text: "Das ist ein unbequemer Gedanke. Er besagt, dass es bequem ist, unmündig zu sein: Wer ein Buch hat, das für ihn Verstand hat, einen Seelsorger, der für ihn Gewissen hat, einen Arzt, der für ihn die Diät beurteilt, der braucht sich, so Kant sinngemäß, nicht selbst zu bemühen.",
    },
    {
      type: "quote",
      text: "Sapere aude! Habe Mut, dich deines eigenen Verstandes zu bedienen! ist also der Wahlspruch der Aufklärung.",
      attribution: "Immanuel Kant",
      source: { work: "Beantwortung der Frage: Was ist Aufklärung?", year: "1784", locator: "AA VIII, 35" },
    },
    { type: "heading", text: "Öffentlicher Gebrauch der Vernunft" },
    {
      type: "paragraph",
      text: "Aufklärung ist für Kant weniger eine Sache einzelner Genies als ein gemeinsamer Prozess. Entscheidend ist die Freiheit, „von seiner Vernunft in allen Stücken öffentlichen Gebrauch zu machen“ – also als Gelehrter vor dem Publikum zu argumentieren, Kritik zu üben und Einwände zu prüfen.",
    },
    {
      type: "paragraph",
      text: "Diesen öffentlichen Gebrauch unterscheidet Kant vom privaten, den jemand in einem Amt oder einer Funktion ausübt. Dort darf und muss man sich an Regeln halten. Aber niemandem soll verwehrt werden, diese Regeln öffentlich zu diskutieren.",
    },
    { type: "heading", text: "Ein aufgeklärtes Zeitalter?" },
    {
      type: "paragraph",
      text: "Lebten sie in einem aufgeklärten Zeitalter, fragt Kant am Ende, und antwortet: Nein, wohl aber in einem Zeitalter der Aufklärung. Die Unterscheidung ist wichtig. Aufklärung ist kein Zustand, den man erreicht und dann besitzt, sondern eine Aufgabe, die jede Generation neu übernehmen muss.",
    },
    {
      type: "list",
      items: [
        "Wo überlassen wir das Urteilen anderen, obwohl wir es selbst könnten?",
        "Welche Bequemlichkeiten halten uns davon ab, eine eigene Position zu entwickeln?",
        "Wie schaffen wir öffentliche Räume, in denen Argumente zählen?",
      ],
    },
    {
      type: "paragraph",
      text: "Diese Fragen haben nichts von ihrer Dringlichkeit verloren. Im Gegenteil: In einer Welt voller Empfehlungen, Rankings und automatisierter Antworten ist der Mut zum eigenen Verstand vielleicht wichtiger denn je.",
    },
  ],
  sources: [
    {
      author: "Immanuel Kant",
      work: "Beantwortung der Frage: Was ist Aufklärung?",
      year: "1784",
      locator: "Berlinische Monatsschrift, Dezember 1784; AA VIII, 33–42",
    },
  ],
};
