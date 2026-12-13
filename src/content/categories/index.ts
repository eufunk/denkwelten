import type { Category } from "@/types";

/**
 * Themenbereiche von Denkwelten.
 *
 * Alle Einführungstexte sind redaktionell formuliert (siehe `editorial`).
 * Neue Themenbereiche werden einfach an diese Liste angehängt.
 */

const editorial = {
  isSample: true,
  note: "Redaktionell formulierter Einführungstext.",
} as const;

export const categories: Category[] = [
  // ——— Epochen & Strömungen ———
  {
    slug: "antike",
    locale: "de",
    editorial,
    kind: "era",
    order: 1,
    title: "Antike Philosophie",
    period: "ca. 600 v. Chr. – 529 n. Chr.",
    guidingQuestion: "Woraus besteht die Welt – und wie soll der Mensch in ihr leben?",
    summary:
      "Von den Vorsokratikern über Sokrates, Platon und Aristoteles bis zu Stoa und Epikureismus: die Geburt des begründenden Denkens im antiken Griechenland und Rom.",
    introduction: [
      "Die Philosophie beginnt dort, wo Menschen sich mit mythischen Erklärungen nicht mehr zufriedengeben. Die frühen griechischen Denker fragten nach dem Urgrund aller Dinge und suchten ihn in Wasser, Luft, Zahl oder Werden.",
      "Mit Sokrates wendet sich das Denken dem Menschen selbst zu: Was ist Tugend, was Gerechtigkeit, was ein gelingendes Leben? Platon und Aristoteles entwerfen daraus umfassende Systeme, die das abendländische Denken bis heute prägen.",
      "Die hellenistischen Schulen – Stoa, Epikureismus, Skepsis – verstehen Philosophie schließlich als Lebenskunst: als Übung, die zu Gelassenheit und innerer Freiheit führen soll.",
    ],
  },
  {
    slug: "mittelalter",
    locale: "de",
    editorial,
    kind: "era",
    order: 2,
    title: "Mittelalterliche Philosophie",
    period: "ca. 400 – 1500",
    guidingQuestion: "Wie verhalten sich Glaube und Vernunft zueinander?",
    summary:
      "Von Augustinus über Anselm von Canterbury bis Thomas von Aquin: das Ringen um die Vereinbarkeit von Offenbarung und vernünftiger Erkenntnis.",
    introduction: [
      "Das Mittelalter gilt oft zu Unrecht als dunkle Zwischenzeit. Tatsächlich entstehen hier präzise Begriffsarbeit, kunstvolle Argumentationsformen und die ersten Universitäten.",
      "Jüdische, christliche und islamische Denker übernehmen das Erbe der Antike – insbesondere Aristoteles – und fragen, wie es sich mit den Lehren ihrer Religionen verbinden lässt.",
      "Debatten wie der Universalienstreit, also die Frage, ob Allgemeinbegriffe eine eigene Wirklichkeit besitzen, wirken bis in die heutige Sprachphilosophie nach.",
    ],
  },
  {
    slug: "aufklaerung",
    locale: "de",
    editorial,
    kind: "era",
    order: 3,
    title: "Aufklärung",
    period: "ca. 1680 – 1800",
    guidingQuestion: "Was darf der Mensch aus eigener Vernunft erkennen und entscheiden?",
    summary:
      "Das Zeitalter der Kritik: Vernunft, Mündigkeit und Menschenrechte werden zu Leitbegriffen – von Locke und Hume bis zu Kant.",
    introduction: [
      "Die Aufklärung stellt Autoritäten unter Begründungspflicht. Weder Tradition noch Kirche noch Krone sollen fraglos gelten; maßgeblich ist, was sich vor der Vernunft rechtfertigen lässt.",
      "Zugleich fragen die Denker dieser Zeit nach den Grenzen der Vernunft selbst. Immanuel Kant unternimmt es, systematisch zu bestimmen, was wir wissen können, was wir tun sollen und was wir hoffen dürfen.",
      "Viele Grundlagen moderner Demokratien – Gewaltenteilung, Grundrechte, Toleranz – haben hier ihre philosophischen Wurzeln.",
    ],
  },
  {
    slug: "existenzphilosophie",
    locale: "de",
    editorial,
    kind: "era",
    order: 4,
    title: "Existenzphilosophie",
    period: "19. – 20. Jahrhundert",
    guidingQuestion: "Wie lässt sich ein Leben führen, für das es keine vorgegebene Bedeutung gibt?",
    summary:
      "Von Kierkegaard über Nietzsche bis zu Sartre, Beauvoir und Camus: das Denken des einzelnen, konkreten Menschen in Freiheit, Angst und Verantwortung.",
    introduction: [
      "Die Existenzphilosophie setzt nicht beim Allgemeinen an, sondern beim Einzelnen, der sein Leben führen muss, ohne dass ihm jemand die Entscheidung abnehmen kann.",
      "Themen wie Angst, Freiheit, Endlichkeit und Verantwortung rücken ins Zentrum. Der Mensch erscheint als ein Wesen, das sich selbst erst entwirft.",
      "Unter diese Überschrift fallen sehr unterschiedliche Positionen – manche ihrer wichtigsten Vertreter, darunter Albert Camus, lehnten das Etikett „Existentialismus“ für sich ausdrücklich ab.",
    ],
  },
  {
    slug: "moderne",
    locale: "de",
    editorial,
    kind: "era",
    order: 5,
    title: "Moderne Philosophie",
    period: "19. Jahrhundert – Gegenwart",
    guidingQuestion: "Was bleibt von Wahrheit, Moral und Subjekt nach dem Ende der großen Gewissheiten?",
    summary:
      "Von der Kritik der Metaphysik im 19. Jahrhundert über Phänomenologie und analytische Philosophie bis zu den Debatten der Gegenwart.",
    introduction: [
      "Mit dem 19. Jahrhundert geraten die großen Systeme ins Wanken. Denker wie Nietzsche fragen, welche Bedürfnisse und Machtverhältnisse sich hinter unseren Begriffen von Wahrheit und Moral verbergen.",
      "Im 20. Jahrhundert verzweigt sich die Philosophie: Die Phänomenologie beschreibt die Strukturen des Erlebens, die analytische Philosophie untersucht Sprache und Logik, die Kritische Theorie die Gesellschaft.",
      "Heute stellen Wissenschaft, Technik und globale Krisen neue Fragen – etwa nach künstlicher Intelligenz, Verantwortung gegenüber künftigen Generationen oder der Natur des Bewusstseins.",
    ],
  },

  // ——— Disziplinen & Grundfragen ———
  {
    slug: "erkenntnistheorie",
    locale: "de",
    editorial,
    kind: "field",
    order: 1,
    title: "Erkenntnistheorie",
    guidingQuestion: "Was können wir wissen – und woher wissen wir, dass wir es wissen?",
    summary:
      "Die Lehre vom Wissen: Wahrnehmung und Vernunft, Gewissheit und Zweifel, Wahrheit und Rechtfertigung.",
    introduction: [
      "Die Erkenntnistheorie untersucht, was Wissen von bloßer Meinung unterscheidet. Seit Platons Dialog Theaitetos wird diskutiert, ob Wissen etwa als wahre, gut begründete Überzeugung verstanden werden kann.",
      "Zentrale Fragen lauten: Stammt unsere Erkenntnis aus der Erfahrung oder aus der Vernunft? Können wir der Wahrnehmung trauen? Gibt es überhaupt sicheres Wissen?",
    ],
  },
  {
    slug: "ethik",
    locale: "de",
    editorial,
    kind: "field",
    order: 2,
    title: "Ethik und Moral",
    guidingQuestion: "Wie sollen wir handeln – und warum?",
    summary:
      "Die Frage nach dem guten Leben und dem richtigen Handeln: Tugend, Pflicht, Folgen und Verantwortung.",
    introduction: [
      "Die Ethik fragt, woran sich unser Handeln orientieren soll. Die Antworten der Tradition lassen sich grob in drei Familien ordnen: Tugendethik, Pflichtethik und folgenorientierte Ethik.",
      "Daneben steht die ältere und vielleicht grundlegendere Frage, was ein gelingendes Leben ausmacht – eine Frage, die in der Antike im Mittelpunkt stand.",
    ],
  },
  {
    slug: "metaphysik",
    locale: "de",
    editorial,
    kind: "field",
    order: 3,
    title: "Metaphysik",
    guidingQuestion: "Was ist eigentlich wirklich?",
    summary:
      "Die Frage nach dem Sein, nach Ursachen, Zeit, Freiheit und dem Grund der Welt.",
    introduction: [
      "Die Metaphysik fragt nach dem, was allem Seienden zugrunde liegt. Ihr Name geht auf die Anordnung der aristotelischen Schriften zurück: die Bücher „nach der Physik“.",
      "Zu ihren klassischen Themen gehören das Verhältnis von Geist und Materie, die Willensfreiheit, die Existenz Gottes und die Frage, warum überhaupt etwas ist und nicht vielmehr nichts.",
    ],
  },
  {
    slug: "bewusstsein-und-identitaet",
    locale: "de",
    editorial,
    kind: "field",
    order: 4,
    title: "Bewusstsein und Identität",
    guidingQuestion: "Wer oder was ist dieses „Ich“, das denkt?",
    summary:
      "Geist und Körper, Selbst und Person: die Rätsel des Bewusstseins und der persönlichen Identität.",
    introduction: [
      "Wie entsteht aus Nervenzellen Erleben? Was macht mich über die Zeit hinweg zu derselben Person? Diese Fragen gehören zu den ältesten und zugleich aktuellsten der Philosophie.",
      "Heute stehen sie im Gespräch mit Neurowissenschaft, Psychologie und der Forschung zu künstlicher Intelligenz.",
    ],
  },
  {
    slug: "gesellschaft-und-politik",
    locale: "de",
    editorial,
    kind: "field",
    order: 5,
    title: "Gesellschaft und Politik",
    guidingQuestion: "Wie wollen wir zusammenleben?",
    summary:
      "Gerechtigkeit, Macht, Freiheit und Gemeinwohl: die philosophischen Grundlagen des Zusammenlebens.",
    introduction: [
      "Die politische Philosophie fragt, wodurch Herrschaft legitimiert wird, was eine gerechte Gesellschaft ausmacht und wie Freiheit und Gleichheit zueinander stehen.",
      "Von Platons Politeia über die Vertragstheorien der Neuzeit bis zu heutigen Theorien der Gerechtigkeit reicht der Bogen.",
    ],
  },
  {
    slug: "sinn-des-lebens",
    locale: "de",
    editorial,
    kind: "field",
    order: 6,
    title: "Sinn des Lebens",
    guidingQuestion: "Wofür lohnt es sich zu leben?",
    summary:
      "Glück, Endlichkeit und das Absurde: Antworten auf die vielleicht persönlichste aller philosophischen Fragen.",
    introduction: [
      "Ob das Leben einen Sinn hat – und ob dieser gefunden oder erst geschaffen wird –, beschäftigt Menschen unabhängig von Zeit und Kultur.",
      "Die Antworten reichen vom antiken Ideal der Eudaimonie über religiöse Deutungen bis zu Nietzsches Lebensbejahung und Camus' Philosophie des Absurden.",
    ],
  },
];
