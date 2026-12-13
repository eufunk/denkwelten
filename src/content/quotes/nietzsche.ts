import type { Quote } from "@/types";

/**
 * Zitate von Friedrich Nietzsche.
 * Originalwortlaut, Rechtschreibung modernisiert (z. B. „todt“ → „tot“).
 * Angaben nach Werk und Aphorismus-/Abschnittsnummer.
 */
export const nietzscheQuotes: Quote[] = [
  {
    id: "nietzsche-fw-125",
    locale: "de",
    philosopher: "friedrich-nietzsche",
    text: "Gott ist tot! Gott bleibt tot! Und wir haben ihn getötet!",
    rendering: "original",
    source: {
      author: "Friedrich Nietzsche",
      work: "Die fröhliche Wissenschaft",
      year: "1882",
      locator: "Drittes Buch, Aph. 125 („Der tolle Mensch“)",
    },
    categories: ["moderne", "metaphysik", "sinn-des-lebens"],
    note: "Im Text ruft dies „der tolle Mensch“ auf dem Marktplatz aus – eine literarische Figur, nicht Nietzsche als Erzähler.",
  },
  {
    id: "nietzsche-fw-270",
    locale: "de",
    philosopher: "friedrich-nietzsche",
    text: "Was sagt dein Gewissen? – „Du sollst der werden, der du bist.“",
    rendering: "original",
    source: {
      author: "Friedrich Nietzsche",
      work: "Die fröhliche Wissenschaft",
      year: "1882",
      locator: "Drittes Buch, Aph. 270",
    },
    categories: ["moderne", "existenzphilosophie", "bewusstsein-und-identitaet"],
    note: "Die Formel geht auf den griechischen Dichter Pindar zurück (2. Pythische Ode, V. 72).",
  },
  {
    id: "nietzsche-gd-spruch-12",
    locale: "de",
    philosopher: "friedrich-nietzsche",
    text: "Hat man sein warum? des Lebens, so verträgt man sich fast mit jedem wie?",
    rendering: "original",
    source: {
      author: "Friedrich Nietzsche",
      work: "Götzen-Dämmerung",
      year: "1889",
      locator: "Sprüche und Pfeile, 12",
    },
    categories: ["moderne", "sinn-des-lebens"],
    note: "Die verbreitete Form „Wer ein Warum zum Leben hat, erträgt fast jedes Wie“ ist eine spätere Paraphrase, bekannt vor allem durch Viktor E. Frankl.",
  },
  {
    id: "nietzsche-gd-spruch-33",
    locale: "de",
    philosopher: "friedrich-nietzsche",
    text: "Ohne Musik wäre das Leben ein Irrtum.",
    rendering: "original",
    source: {
      author: "Friedrich Nietzsche",
      work: "Götzen-Dämmerung",
      year: "1889",
      locator: "Sprüche und Pfeile, 33",
    },
    categories: ["moderne", "sinn-des-lebens"],
    featured: true,
  },
];
