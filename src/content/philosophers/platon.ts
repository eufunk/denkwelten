import type { Philosopher } from "@/types";

export const platon: Philosopher = {
  slug: "platon",
  locale: "de",
  editorial: {
    isSample: true,
    note: "Redaktionell formulierter Profiltext auf Grundlage gesicherter biografischer Eckdaten.",
  },
  name: "Platon",
  fullName: "Πλάτων",
  born: { year: -428, label: "428/427 v. Chr.", place: "Athen" },
  died: { year: -348, label: "348/347 v. Chr.", place: "Athen" },
  orientation: "Klassische griechische Philosophie · Ideenlehre · Politische Philosophie",
  summary:
    "Schüler des Sokrates, Gründer der Akademie und Verfasser von Dialogen, die bis heute als Grundtexte der Philosophie gelesen werden.",
  biography: [
    "Platon entstammte einer angesehenen athenischen Familie. Die Begegnung mit Sokrates und dessen Hinrichtung im Jahr 399 v. Chr. wurden zum Wendepunkt seines Lebens: Statt eine politische Laufbahn einzuschlagen, widmete er sich der Philosophie.",
    "Um 387 v. Chr. gründete er in Athen die Akademie, eine Schule, die – mit Unterbrechungen und Wandlungen – über Jahrhunderte Bestand hatte. Zu ihren Mitgliedern gehörte rund zwanzig Jahre lang auch Aristoteles.",
    "Platons Werk ist fast vollständig überliefert. Er schrieb keine Lehrbücher, sondern Dialoge, in denen meist Sokrates das Gespräch führt. Diese literarische Form macht es bis heute zur Aufgabe der Leserinnen und Leser, die eigentliche Position Platons zu erschließen.",
  ],
  keyIdeas: [
    {
      title: "Ideenlehre",
      text: "Hinter den veränderlichen Dingen der Wahrnehmung stehen unveränderliche Urbilder – die Ideen. Wahre Erkenntnis richtet sich auf sie, nicht auf ihre Abbilder.",
    },
    {
      title: "Das Höhlengleichnis",
      text: "In der Politeia vergleicht Platon die menschliche Lage mit Gefangenen, die nur Schatten an einer Höhlenwand sehen. Philosophie ist der mühsame Aufstieg ins Licht.",
    },
    {
      title: "Gerechtigkeit in Seele und Staat",
      text: "Gerecht ist ein Gemeinwesen – wie eine Seele –, wenn jeder Teil das ihm Gemäße tut. Daraus entwickelt Platon das Ideal der Philosophenherrschaft.",
    },
  ],
  works: [
    { title: "Apologie des Sokrates" },
    { title: "Symposion" },
    { title: "Phaidon" },
    { title: "Politeia", originalTitle: "Der Staat" },
    { title: "Theaitetos" },
    { title: "Timaios" },
  ],
  era: "antike",
  categories: ["metaphysik", "erkenntnistheorie", "gesellschaft-und-politik"],
};
