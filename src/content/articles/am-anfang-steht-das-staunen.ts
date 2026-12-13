import type { Article } from "@/types";

export const amAnfangStehtDasStaunen: Article = {
  slug: "am-anfang-steht-das-staunen",
  locale: "de",
  editorial: {
    isSample: true,
    note: "Redaktionell verfasster Beispielessay. Zitate sind mit Quellen belegt.",
  },
  title: "Am Anfang steht das Staunen",
  subtitle: "Warum Platon und Aristoteles den Ursprung der Philosophie in einer Empfindung sahen",
  excerpt:
    "Nicht der Zweifel, nicht die Neugier, sondern das Staunen gilt in der Antike als Anfang der Philosophie. Was ist damit gemeint – und gilt es noch?",
  publishedAt: "2026-11-04",
  author: { name: "Redaktion Denkwelten" },
  categories: ["antike", "erkenntnistheorie"],
  tags: ["Staunen", "Ursprung der Philosophie", "Wissen"],
  philosophers: ["platon", "aristoteles", "sokrates"],
  featured: true,
  body: [
    {
      type: "paragraph",
      text: "Womit beginnt Philosophie? Man könnte meinen: mit einer Frage, einem Problem, einem Widerspruch. Die beiden einflussreichsten Denker der Antike geben eine überraschend andere Antwort. Für sie beginnt Philosophie nicht mit einer Methode, sondern mit einem Zustand – dem Staunen.",
    },
    {
      type: "quote",
      text: "Denn gerade das ist der Zustand eines Philosophen: das Staunen. Es gibt keinen anderen Anfang der Philosophie als diesen.",
      attribution: "Platon",
      source: { work: "Theaitetos", locator: "155d" },
    },
    {
      type: "paragraph",
      text: "Im Dialog Theaitetos spricht Sokrates diese Worte zu einem jungen Mathematiker, der gerade bemerkt hat, dass ihm bei scheinbar einfachen Fragen schwindlig wird. Das Schwindelgefühl ist für Sokrates kein Zeichen des Scheiterns. Es zeigt, dass jemand begonnen hat, das Selbstverständliche nicht mehr selbstverständlich zu finden.",
    },
    { type: "heading", text: "Vom Rätsel zur Untersuchung" },
    {
      type: "paragraph",
      text: "Aristoteles, Platons Schüler, greift den Gedanken zu Beginn seiner Metaphysik auf und gibt ihm eine eigene Wendung. Die Menschen hätten, schreibt er, aus Staunen zu philosophieren begonnen – zuerst über naheliegende Rätsel, dann allmählich über größere, etwa über die Erscheinungen am Himmel und die Entstehung des Ganzen.",
    },
    {
      type: "quote",
      text: "Denn durch das Staunen haben die Menschen jetzt wie zuerst zu philosophieren begonnen.",
      attribution: "Aristoteles",
      source: { work: "Metaphysik", locator: "I 2, 982b12–13" },
    },
    {
      type: "paragraph",
      text: "Bei Aristoteles ist das Staunen der Ausgangspunkt eines Weges, der in Erkenntnis münden soll. Wer staunt, bemerkt, dass er etwas nicht versteht. Und wer sein Nichtwissen bemerkt, beginnt zu suchen. Am Ende dieses Weges steht im besten Fall die Einsicht in die Ursachen – und mit ihr verschwindet das ursprüngliche Staunen.",
    },
    { type: "heading", text: "Zwei Arten zu staunen" },
    {
      type: "paragraph",
      text: "Hier zeigt sich ein feiner, aber folgenreicher Unterschied. Man kann das Staunen als Durchgangsstadium verstehen, als Anstoß, der durch Wissen überwunden wird. Man kann es aber auch als Grundhaltung begreifen, die das Denken immer begleitet: als Bereitschaft, sich von der Welt überraschen zu lassen, selbst wenn man viel über sie weiß.",
    },
    {
      type: "list",
      items: [
        "Staunen als Anstoß: Es setzt die Untersuchung in Gang und endet mit der Erklärung.",
        "Staunen als Haltung: Es bleibt bestehen und hält das Denken offen für das, was sich nicht erklären lässt.",
      ],
    },
    {
      type: "paragraph",
      text: "Vielleicht braucht Philosophie beides. Ohne den Willen zur Erklärung bliebe das Staunen bloßes Gefühl. Ohne die Fähigkeit zu staunen aber würde das Wissen selbstzufrieden – und hörte auf, Fragen zu stellen.",
    },
    { type: "heading", text: "Und heute?" },
    {
      type: "paragraph",
      text: "In einer Welt, in der fast jede Frage in Sekunden eine Antwort findet, wirkt das Staunen beinahe altmodisch. Doch gerade deshalb lohnt der Blick zurück. Die antiken Denker erinnern daran, dass Antworten erst dann etwas bedeuten, wenn ihnen eine echte Frage vorausging – und dass eine echte Frage mit dem Moment beginnt, in dem uns das Gewohnte fremd wird.",
    },
  ],
  sources: [
    { author: "Platon", work: "Theaitetos", locator: "155d" },
    { author: "Aristoteles", work: "Metaphysik", locator: "Buch I, Kap. 1–2" },
  ],
};
