import { plural } from "../plural";

/**
 * Deutsches Wörterbuch – die Referenz für alle anderen Sprachen.
 * `en.ts` und `ru.ts` müssen exakt dieselbe Struktur haben (`Dictionary`).
 */
export const de = {
  site: {
    /** Übersetzung des Markennamens; im Deutschen leer, da „Denkwelten“ selbst deutsch ist. */
    nameTranslation: "",
    tagline: "Ein Magazin für Philosophie",
    description:
      "Denkwelten ist ein digitales Magazin für Philosophie, Wissen und Erkenntnis – mit Essays, Philosophenporträts, Themenwelten und belegten Zitaten.",
    homeLabel: "Startseite",
  },

  nav: {
    mainLabel: "Hauptnavigation",
    footerLabel: "Fußzeilennavigation",
    menuOpen: "Menü",
    menuClose: "Schließen",
    items: {
      philosophy: { label: "Philosophie", description: "Epochen, Strömungen und Grundfragen" },
      philosophers: { label: "Philosophen", description: "Leben, Werk und zentrale Gedanken" },
      articles: { label: "Gedanken", description: "Essays und Artikel" },
      quotes: { label: "Zitate", description: "Belegte Worte großer Denker" },
      about: { label: "Über uns", description: "Das Projekt Denkwelten" },
    },
  },

  ui: {
    skipLink: "Zum Inhalt springen",
    breadcrumbs: "Brotkrumennavigation",
    languageLabel: "Sprache wählen",
    theme: {
      toggle: "Darstellung wechseln",
      toLight: "Zur hellen Darstellung wechseln",
      toDark: "Zur dunklen Darstellung wechseln",
    },
  },

  footer: {
    about:
      "Ein Ort zum Nachdenken: über die großen Fragen, die Menschen seit jeher bewegen – und über die Antworten, die sie darauf gefunden haben.",
    explore: "Entdecken",
    since: (year: number) => `seit ${year}`,
    note: "Alle Zitate mit Quellenangabe. Redaktionelle Texte sind gekennzeichnet.",
  },

  content: {
    readingTime: (minutes: number) => `${minutes} Min. Lesezeit`,
    sources: "Quellen",
    era: "Epoche",
    field: "Disziplin",
    rendering: {
      original: "Originalwortlaut",
      editorial: "Redaktionelle Übersetzung",
    },
    counts: {
      philosophers: (n: number) => plural("de", n, { one: "Philosoph", other: "Philosophen" }),
      articles: (n: number) => plural("de", n, { one: "Beitrag", other: "Beiträge" }),
    },
  },

  editorial: {
    label: "Redaktioneller Hinweis",
    defaultNote: "Dieser Text wurde redaktionell formuliert und dient als Beispielinhalt.",
    profileNote: "Redaktionell formulierter Profiltext auf Grundlage gesicherter biografischer Eckdaten.",
    introductionNote: "Redaktionell formulierter Einführungstext.",
    unreviewedTranslation: "Diese Sprachfassung ist eine Übersetzung, die noch redaktionell geprüft wird.",
  },

  home: {
    eyebrow: "Philosophie · Wissen · Erkenntnis",
    intro:
      "Ein Magazin für alle, die gerne hinterfragen und weiterdenken. Wir erkunden die großen Fragen des Lebens, die Strömungen der Philosophie und die Gedanken der Menschen, die sie geprägt haben.",
    ctaPrimary: "Gedanken lesen",
    ctaSecondary: "Themenwelten entdecken",
    motto: "Leitsatz",
    featured: { eyebrow: "Ausgewählte Gedanken", title: "Essays zum Weiterdenken", action: "Alle Beiträge" },
    categories: {
      eyebrow: "Themenwelten",
      title: "Von der Antike bis zur Gegenwart",
      description:
        "Philosophie lässt sich historisch erkunden – oder entlang der Fragen, die sie bis heute antreiben.",
      action: "Alle Themen",
      fieldsHeading: "Grundfragen und Disziplinen",
    },
    philosophers: {
      eyebrow: "Vorgestellt",
      title: "Philosophen im Porträt",
      description:
        "Leben, Werk und zentrale Gedanken – von den Gesprächen auf der Agora bis zur Philosophie des Absurden.",
      action: "Alle Philosophen",
    },
    quotes: { title: "Inspirierende Zitate", action: "Zur Zitatsammlung" },
    latest: { eyebrow: "Aktuelle Beiträge", title: "Zuletzt erschienen", action: "Zum Archiv" },
  },

  philosophyPage: {
    title: "Philosophie",
    description:
      "Epochen, Strömungen und Grundfragen der Philosophie – von der Antike über die Aufklärung bis zur Existenzphilosophie und Gegenwart.",
    eyebrow: "Themenwelten",
    lead: "Philosophie ist keine abgeschlossene Lehre, sondern ein Gespräch über Jahrtausende. Man kann es historisch betreten – über Epochen und Strömungen – oder entlang der großen Fragen, die es bis heute antreiben.",
    eras: {
      eyebrow: "Historisch",
      title: "Epochen und Strömungen",
      description: "Wie sich das Denken im Lauf der Geschichte gewandelt hat.",
    },
    fields: {
      eyebrow: "Systematisch",
      title: "Disziplinen und Grundfragen",
      description: "Die Fragen, die quer durch alle Epochen gestellt werden.",
    },
  },

  categoryPage: {
    philosophers: { eyebrow: "Denker", title: "Philosophen" },
    articles: { eyebrow: "Gedanken", title: "Beiträge zum Thema" },
    quotes: { eyebrow: "Zitate", title: "Stimmen zum Thema" },
    empty: "Zu diesem Themenbereich entstehen derzeit Porträts und Beiträge.",
    moreEras: "Weitere Epochen",
    moreFields: "Weitere Disziplinen",
  },

  philosophersPage: {
    title: "Philosophen",
    description:
      "Porträts bedeutender Philosophen: Lebensdaten, Biografie, philosophische Ausrichtung, zentrale Gedanken und wichtige Werke.",
    eyebrow: "Porträts",
    lead: "Menschen, die Fragen gestellt haben, an denen wir bis heute weiterdenken. Chronologisch geordnet – von der Agora im antiken Athen bis zu den Debatten des 20. Jahrhunderts.",
  },

  philosopherPage: {
    born: "Geboren",
    died: "Gestorben",
    orientation: "Ausrichtung",
    categories: "Themenbereiche",
    life: "Leben",
    keyIdeas: "Zentrale Gedanken",
    works: "Wichtige Werke",
    quotes: "Zitate",
    articles: "Beiträge",
  },

  articlesPage: {
    title: "Gedanken",
    description:
      "Essays und Artikel über Philosophie, Erkenntnis, Ethik und den Sinn des Lebens – verständlich geschrieben und mit Quellen belegt.",
    eyebrow: "Essays & Artikel",
    lead: "Längere Texte zum Nachdenken: über einzelne Denker, über Begriffe, die unser Leben prägen, und über Fragen, auf die es keine schnellen Antworten gibt.",
    allArticles: "Alle Beiträge",
    categories: "Kategorien",
    tags: "Schlagwörter",
  },

  articlePage: {
    philosophers: "Philosophen in diesem Beitrag",
    tags: "Schlagwörter",
    readMore: "Weiterlesen",
  },

  quotesPage: {
    title: "Zitate",
    description:
      "Philosophische Zitate von Sokrates bis Camus – jedes mit genauer Quellenangabe und Hinweis auf Originalwortlaut oder Übersetzung.",
    eyebrow: "Sammlung",
    lead: "Worte, die zum Nachdenken anregen – und zwar so, wie sie tatsächlich überliefert sind. Jedes Zitat ist mit Werk und Stelle belegt.",
    legend: {
      original: {
        term: "Originalwortlaut",
        description: "Zitiert nach der Quelle in ihrer Originalsprache; die Rechtschreibung deutscher Texte ist behutsam modernisiert.",
      },
      editorial: {
        term: "Redaktionelle Übersetzung",
        description: "Eigene Übertragung aus der Originalsprache – der Wortlaut im Original steht jeweils dabei.",
      },
    },
    byPhilosopher: "Zitate nach Philosoph",
  },

  aboutPage: {
    title: "Über uns",
    description:
      "Was Denkwelten ist, was es erreichen möchte und nach welchen Grundsätzen hier über Philosophie geschrieben wird.",
    eyebrow: "Das Projekt",
    heading: "Über Denkwelten",
    lead: "Denkwelten ist ein digitales Magazin für Philosophie – ein ruhiger Ort im Netz, an dem Fragen mehr zählen als Schlagzeilen.",
    idea: {
      title: "Die Idee",
      paragraphs: [
        "Jeder Mensch philosophiert – spätestens dann, wenn er sich fragt, was ein gutes Leben ausmacht, ob wir frei sind oder was nach dem Tod bleibt. Diese Fragen sind älter als jede Wissenschaft und doch nie erledigt.",
        "Denkwelten möchte einen Zugang zu diesen Fragen schaffen: über Essays, die zum Weiterdenken einladen, über Porträts der Menschen, die sie gestellt haben, und über Zitate, die in wenigen Worten ganze Welten öffnen.",
      ],
    },
    goals: {
      title: "Was wir wollen",
      items: [
        "Zum eigenen Nachdenken anregen, statt fertige Meinungen anzubieten.",
        "Philosophische Strömungen und ihre Zusammenhänge verständlich machen – von der Antike bis zur Gegenwart.",
        "Die Gedanken bedeutender Philosophen im Original und im Kontext zugänglich machen.",
        "Zeigen, dass alte Fragen in unserer Gegenwart neue Antworten verlangen.",
      ],
    },
    principles: {
      title: "Unsere Grundsätze",
      items: [
        {
          title: "Belegt statt behauptet",
          text: "Zitate erscheinen nur mit Werk und Stelle. Wo wir übersetzen, sagen wir es – und zeigen den Originalwortlaut. Verbreitete Fehlzuschreibungen benennen wir.",
        },
        {
          title: "Verständlich, nicht vereinfacht",
          text: "Philosophie soll ohne Vorwissen zugänglich sein. Wir erklären Begriffe, statt sie vorauszusetzen – ohne die Gedanken dabei zu verflachen.",
        },
        {
          title: "Offen für Widerspruch",
          text: "Wir stellen Positionen dar, nicht Gewissheiten. Ein guter Text endet für uns nicht mit einer Antwort, sondern mit einer besseren Frage.",
        },
        {
          title: "Transparent",
          text: "Redaktionell formulierte Texte sind als solche gekennzeichnet. So bleibt jederzeit erkennbar, was Quelle und was Deutung ist.",
        },
      ],
    },
    outlook: {
      title: "Ein Anfang",
      text: "Denkwelten wächst. Nach und nach kommen weitere Essays, Porträts, Literaturempfehlungen und Themenwelten hinzu – darunter die Philosophie des Mittelalters und die Fragen nach Bewusstsein und Identität.",
      action: "Zu den Beiträgen",
    },
  },

  notFound: {
    eyebrow: "Fehler 404",
    title: "Diese Seite wurde noch nicht gedacht.",
    text: "Vielleicht hat sie nie existiert, vielleicht ist sie umgezogen. In jedem Fall ein guter Anlass, einen anderen Weg einzuschlagen.",
    suggestions: "Vorschläge",
    home: "Zur Startseite",
    articles: "Gedanken lesen",
    philosophy: "Themen entdecken",
  },
};

export type Dictionary = typeof de;
