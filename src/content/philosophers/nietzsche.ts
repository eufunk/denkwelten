import type { Philosopher } from "@/types";

export const nietzsche: Philosopher = {
  slug: "friedrich-nietzsche",
  locale: "de",
  editorial: {
    isSample: true,
    note: "Redaktionell formulierter Profiltext auf Grundlage gesicherter biografischer Eckdaten.",
  },
  name: "Friedrich Nietzsche",
  fullName: "Friedrich Wilhelm Nietzsche",
  born: { year: 1844, label: "15. Oktober 1844", isoDate: "1844-10-15", place: "Röcken" },
  died: { year: 1900, label: "25. August 1900", isoDate: "1900-08-25", place: "Weimar" },
  orientation: "Moderne · Kulturkritik · Lebensphilosophie",
  summary:
    "Philologe, Kulturkritiker und Stilist, der die Grundlagen von Moral, Religion und Wahrheit radikal befragte.",
  biography: [
    "Friedrich Nietzsche wuchs in einem protestantischen Pfarrhaus auf und studierte klassische Philologie. Bereits 1869, mit 24 Jahren, wurde er Professor in Basel.",
    "Krankheit zwang ihn 1879, die Professur aufzugeben. In den folgenden zehn Jahren lebte er als freier Schriftsteller, meist in Pensionen in der Schweiz, Italien und Südfrankreich, und schrieb in rascher Folge seine Hauptwerke.",
    "Anfang 1889 brach Nietzsche in Turin geistig zusammen; er lebte danach bis zu seinem Tod in der Pflege seiner Mutter und seiner Schwester. Seine Schwester Elisabeth Förster-Nietzsche verwaltete den Nachlass und prägte – teils durch tendenziöse Editionen – die frühe Rezeption. Die kritische Gesamtausgabe von Colli und Montinari hat diese Verzerrungen weitgehend korrigiert.",
  ],
  keyIdeas: [
    {
      title: "Der Tod Gottes",
      text: "Die Formel beschreibt keinen Triumph, sondern eine Diagnose: Der europäische Glaube hat seine verbindliche Kraft verloren, und mit ihm geraten die darauf gegründeten Werte ins Wanken.",
    },
    {
      title: "Genealogie der Moral",
      text: "Moralische Begriffe haben eine Geschichte. Wer fragt, aus welchen Bedürfnissen und Machtverhältnissen sie entstanden sind, kann ihren Geltungsanspruch neu prüfen.",
    },
    {
      title: "Amor fati und Lebensbejahung",
      text: "Das eigene Leben nicht nur zu ertragen, sondern es so zu bejahen, dass man es unverändert wieder wollen könnte – das ist Nietzsches Gegenentwurf zum Nihilismus.",
    },
  ],
  works: [
    { title: "Die Geburt der Tragödie", year: "1872" },
    { title: "Die fröhliche Wissenschaft", year: "1882" },
    { title: "Also sprach Zarathustra", year: "1883–1885" },
    { title: "Jenseits von Gut und Böse", year: "1886" },
    { title: "Zur Genealogie der Moral", year: "1887" },
    { title: "Götzen-Dämmerung", year: "1889" },
  ],
  era: "moderne",
  categories: ["existenzphilosophie", "ethik", "metaphysik", "sinn-des-lebens"],
};
