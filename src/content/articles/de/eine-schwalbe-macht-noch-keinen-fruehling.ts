import type { Article } from "@/types";

export const eineSchwalbeMachtNochKeinenFruehling: Article = {
  slug: "eine-schwalbe-macht-noch-keinen-fruehling",
  locale: "de",
  editorial: {
    isSample: true,
    note: "Redaktionell verfasster Beispielessay. Übersetzungen aus dem Altgriechischen sind redaktionell.",
  },
  title: "Eine Schwalbe macht noch keinen Frühling",
  subtitle: "Aristoteles über das gelingende Leben",
  excerpt:
    "Was ist Glück? Für Aristoteles kein flüchtiges Gefühl, sondern die Gestalt eines ganzen Lebens. Eine Einführung in die Ethik der Eudaimonie.",
  publishedAt: "2026-11-12",
  author: { name: "Redaktion Denkwelten" },
  categories: ["antike", "ethik", "sinn-des-lebens"],
  tags: ["Eudaimonie", "Tugend", "Glück"],
  philosophers: ["aristoteles"],
  body: [
    {
      type: "paragraph",
      text: "Alle Menschen wollen glücklich sein – darin, meint Aristoteles, sind sich die meisten einig. Strittig ist nur, worin dieses Glück besteht. Die einen suchen es in Lust, die anderen in Ehre, wieder andere in Reichtum. Die Nikomachische Ethik beginnt mit der Prüfung dieser Antworten.",
    },
    { type: "heading", text: "Das Ziel aller Ziele" },
    {
      type: "paragraph",
      text: "Alles, was wir tun, tun wir um eines Zieles willen. Wir verdienen Geld, um etwas zu kaufen; wir kaufen, um gut zu leben. Irgendwo muss diese Kette enden – bei einem Gut, das wir um seiner selbst willen anstreben und nie bloß als Mittel zu etwas anderem. Dieses höchste Gut nennt Aristoteles Eudaimonie, ein Wort, das man mit „Glück“ nur unvollkommen übersetzt. Treffender ist vielleicht: das gelingende Leben.",
    },
    { type: "heading", text: "Die Funktion des Menschen" },
    {
      type: "paragraph",
      text: "Um zu bestimmen, worin dieses Gelingen liegt, fragt Aristoteles nach dem, was den Menschen auszeichnet. Ein Flötenspieler ist gut, wenn er gut Flöte spielt. Was aber ist die eigentümliche Tätigkeit des Menschen? Seine Antwort: das vernunftgemäße Tätigsein der Seele. Gelingend ist ein Leben, in dem diese Tätigkeit auf vortreffliche Weise ausgeübt wird – also gemäß der Tugend.",
    },
    {
      type: "quote",
      text: "Denn eine Schwalbe macht noch keinen Frühling, und auch nicht ein einziger Tag. So macht auch ein Tag oder eine kurze Zeit niemanden glücklich und selig.",
      attribution: "Aristoteles",
      source: { work: "Nikomachische Ethik", locator: "I, 1098a18–20" },
    },
    {
      type: "paragraph",
      text: "Der berühmte Vergleich macht deutlich: Eudaimonie ist keine Stimmung, die kommt und geht. Sie zeigt sich erst über ein ganzes Leben hinweg – so wie ein einzelner Vogel noch keine Jahreszeit ankündigt.",
    },
    { type: "heading", text: "Tugend als Gewohnheit" },
    {
      type: "paragraph",
      text: "Tugenden des Charakters entstehen nach Aristoteles nicht von Natur aus und nicht durch Belehrung allein, sondern durch Gewöhnung. Gerecht wird man, indem man gerecht handelt; tapfer, indem man tapfer handelt. Ethik ist hier weniger eine Theorie als eine Praxis, die eingeübt werden will.",
    },
    {
      type: "list",
      items: [
        "Tapferkeit liegt zwischen Feigheit und Tollkühnheit.",
        "Großzügigkeit liegt zwischen Geiz und Verschwendung.",
        "Die rechte Mitte bestimmt sich je nach Person und Situation – sie verlangt Urteilskraft.",
      ],
    },
    {
      type: "paragraph",
      text: "Diese Urteilskraft nennt Aristoteles Phronesis, praktische Klugheit. Sie lässt sich nicht in Regeln fassen, die man nur anzuwenden bräuchte. Sie wächst mit der Erfahrung – und damit wird verständlich, warum ein gutes Leben Zeit braucht.",
    },
    { type: "heading", text: "Glück unter Menschen" },
    {
      type: "paragraph",
      text: "Schließlich ist das gelingende Leben für Aristoteles kein Einzelprojekt. Freundschaft widmet er zwei ganze Bücher der Nikomachischen Ethik, und in der Politik nennt er den Menschen ein Lebewesen, das von Natur aus auf Gemeinschaft angelegt ist. Wer nach dem Glück fragt, fragt damit immer auch nach den anderen.",
    },
  ],
  sources: [
    { author: "Aristoteles", work: "Nikomachische Ethik", locator: "Bücher I–II, VIII–IX" },
    { author: "Aristoteles", work: "Politik", locator: "I 2, 1253a" },
  ],
};
