import type { Philosopher } from "@/types";

export const camus: Philosopher = {
  slug: "albert-camus",
  locale: "de",
  editorial: {
    isSample: true,
    note: "Redaktionell formulierter Profiltext auf Grundlage gesicherter biografischer Eckdaten.",
  },
  name: "Albert Camus",
  born: {
    year: 1913,
    label: "7. November 1913",
    isoDate: "1913-11-07",
    place: "Mondovi (heute Dréan), Algerien",
  },
  died: { year: 1960, label: "4. Januar 1960", isoDate: "1960-01-04", place: "Villeblevin, Frankreich" },
  orientation: "Philosophie des Absurden · Revolte · Humanismus",
  summary:
    "Schriftsteller und Denker des Absurden, der nach einem Leben in Würde fragte – ohne letzte Gewissheiten.",
  biography: [
    "Albert Camus wuchs in ärmlichen Verhältnissen in Algier auf; sein Vater fiel im Ersten Weltkrieg, als Camus noch kein Jahr alt war. Ein Stipendium ermöglichte ihm den Besuch des Gymnasiums und das Studium der Philosophie.",
    "Während der deutschen Besatzung Frankreichs arbeitete er für die Résistance-Zeitung „Combat“. 1942 erschienen der Roman „Der Fremde“ und der Essay „Der Mythos des Sisyphos“, die ihn schlagartig bekannt machten.",
    "Camus wird oft dem Existentialismus zugerechnet, lehnte diese Zuordnung jedoch selbst ab. Sein Bruch mit Jean-Paul Sartre nach „Der Mensch in der Revolte“ (1951) wurde zu einer der bekanntesten intellektuellen Kontroversen der Nachkriegszeit. 1957 erhielt er den Nobelpreis für Literatur; 1960 kam er bei einem Autounfall ums Leben.",
  ],
  keyIdeas: [
    {
      title: "Das Absurde",
      text: "Das Absurde entsteht aus der Konfrontation zwischen dem menschlichen Verlangen nach Sinn und dem Schweigen der Welt. Es liegt weder im Menschen noch in der Welt allein, sondern in ihrem Gegenüber.",
    },
    {
      title: "Revolte",
      text: "Die angemessene Antwort auf das Absurde ist weder Flucht in Hoffnung noch Resignation, sondern die bewusste, fortgesetzte Auflehnung – und mit ihr Solidarität.",
    },
    {
      title: "Maß und Grenze",
      text: "Gegen totalitäre Heilsversprechen setzt Camus ein Denken des Maßes: Keine Idee rechtfertigt, Menschen zu opfern.",
    },
  ],
  works: [
    { title: "Der Fremde", originalTitle: "L'Étranger", year: "1942" },
    { title: "Der Mythos des Sisyphos", originalTitle: "Le Mythe de Sisyphe", year: "1942" },
    { title: "Die Pest", originalTitle: "La Peste", year: "1947" },
    { title: "Der Mensch in der Revolte", originalTitle: "L'Homme révolté", year: "1951" },
    { title: "Der Fall", originalTitle: "La Chute", year: "1956" },
  ],
  era: "existenzphilosophie",
  categories: ["moderne", "sinn-des-lebens", "ethik", "gesellschaft-und-politik"],
  featured: true,
};
