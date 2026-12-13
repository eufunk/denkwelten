import type { Article } from "@/types";

export const nachDemTodGottes: Article = {
  slug: "nach-dem-tod-gottes",
  locale: "de",
  editorial: {
    isSample: true,
    note: "Redaktionell verfasster Beispielessay. Nietzsche wird im Originalwortlaut mit modernisierter Rechtschreibung zitiert.",
  },
  title: "Nach dem Tod Gottes",
  subtitle: "Nietzsches berühmteste Formel – und warum sie keine Siegesmeldung ist",
  excerpt:
    "„Gott ist tot“ gehört zu den meistzitierten Sätzen der Philosophie. Gelesen im Zusammenhang, ist er weniger Provokation als beunruhigende Diagnose.",
  publishedAt: "2026-12-01",
  author: { name: "Redaktion Denkwelten" },
  categories: ["moderne", "metaphysik", "sinn-des-lebens"],
  tags: ["Nihilismus", "Werte", "Religion"],
  philosophers: ["friedrich-nietzsche"],
  body: [
    {
      type: "paragraph",
      text: "Kaum ein Satz der Philosophiegeschichte ist so oft auf Plakate, T-Shirts und Hauswände geschrieben worden wie dieser. Und kaum einer wird so oft missverstanden. Denn wer ihn nur als atheistische Kampfparole liest, übersieht, in welcher Szene Nietzsche ihn auftreten lässt.",
    },
    { type: "heading", text: "Die Szene auf dem Markt" },
    {
      type: "paragraph",
      text: "Im Aphorismus 125 der „Fröhlichen Wissenschaft“ (1882) läuft ein „toller Mensch“ am hellen Vormittag mit einer Laterne auf den Marktplatz und ruft, er suche Gott. Die Umstehenden, die selbst nicht an Gott glauben, lachen ihn aus. Da springt er mitten unter sie.",
    },
    {
      type: "quote",
      text: "Gott ist tot! Gott bleibt tot! Und wir haben ihn getötet!",
      attribution: "Friedrich Nietzsche",
      source: { work: "Die fröhliche Wissenschaft", year: "1882", locator: "Aph. 125" },
    },
    {
      type: "paragraph",
      text: "Bemerkenswert ist, wer hier verspottet wird: nicht die Gläubigen, sondern die Ungläubigen, die nicht begriffen haben, was ihr Unglaube bedeutet. Der tolle Mensch erkennt schließlich, dass er zu früh kommt. Das Ereignis ist geschehen, aber seine Tragweite ist noch nicht bei den Menschen angekommen.",
    },
    { type: "heading", text: "Was mit Gott verschwindet" },
    {
      type: "paragraph",
      text: "Nietzsche geht es nicht um einen Gottesbeweis oder dessen Widerlegung. Es geht ihm um eine kulturelle Diagnose: Der Glaube an Gott hat in Europa seine verbindliche Kraft verloren. Mit ihm aber geraten auch die Werte ins Wanken, die auf diesem Glauben ruhten – Vorstellungen von Wahrheit, von Gut und Böse, von einem Sinn der Geschichte.",
    },
    {
      type: "paragraph",
      text: "Die Gefahr, die Nietzsche darin sieht, nennt er Nihilismus: den Zustand, in dem die obersten Werte sich entwerten und nichts an ihre Stelle tritt. Der Mensch verliert die Orientierung, ohne es zunächst zu bemerken.",
    },
    { type: "heading", text: "Eine Aufgabe, keine Antwort" },
    {
      type: "paragraph",
      text: "Nietzsches Werk lässt sich als Versuch lesen, auf diese Lage zu antworten, ohne in alte Gewissheiten zurückzufallen. Die Formel „Werde, der du bist“, die er von dem griechischen Dichter Pindar übernimmt, deutet die Richtung an: Wenn keine Ordnung mehr vorgibt, wer wir sein sollen, wird die Gestaltung des eigenen Lebens zur Aufgabe.",
    },
    {
      type: "quote",
      text: "Hat man sein warum? des Lebens, so verträgt man sich fast mit jedem wie?",
      attribution: "Friedrich Nietzsche",
      source: { work: "Götzen-Dämmerung", year: "1889", locator: "Sprüche und Pfeile, 12" },
    },
    {
      type: "paragraph",
      text: "Ob Nietzsches Antworten überzeugen, ist bis heute umstritten. Unbestreitbar aber ist die Schärfe seiner Frage: Worauf gründen wir unsere Werte, wenn kein Jenseits sie mehr verbürgt? Mit dieser Frage hat sich nahezu jede Philosophie nach ihm auseinandergesetzt.",
    },
  ],
  sources: [
    { author: "Friedrich Nietzsche", work: "Die fröhliche Wissenschaft", year: "1882", locator: "Aph. 125, 270" },
    { author: "Friedrich Nietzsche", work: "Götzen-Dämmerung", year: "1889", locator: "Sprüche und Pfeile, 12" },
  ],
};
