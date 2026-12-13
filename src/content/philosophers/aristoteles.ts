import type { Philosopher } from "@/types";

export const aristoteles: Philosopher = {
  slug: "aristoteles",
  locale: "de",
  editorial: {
    isSample: true,
    note: "Redaktionell formulierter Profiltext auf Grundlage gesicherter biografischer Eckdaten.",
  },
  name: "Aristoteles",
  fullName: "Ἀριστοτέλης",
  born: { year: -384, label: "384 v. Chr.", place: "Stageira" },
  died: { year: -322, label: "322 v. Chr.", place: "Chalkis" },
  orientation: "Klassische griechische Philosophie · Logik · Tugendethik",
  summary:
    "Der große Systematiker der Antike, der Logik, Naturforschung, Ethik und Politik als eigenständige Wissensgebiete begründete.",
  biography: [
    "Aristoteles stammte aus Stageira auf der Halbinsel Chalkidike. Mit etwa siebzehn Jahren kam er nach Athen und gehörte rund zwanzig Jahre lang Platons Akademie an.",
    "Nach Platons Tod verließ er Athen, forschte unter anderem auf Lesbos und wurde später Lehrer des jungen Alexander von Makedonien. 335 v. Chr. kehrte er nach Athen zurück und gründete dort eine eigene Schule, das Lykeion.",
    "Nach dem Tod Alexanders wuchs in Athen die Stimmung gegen Makedonien. Aristoteles zog sich nach Chalkis auf Euböa zurück, wo er 322 v. Chr. starb. Die überlieferten Schriften sind überwiegend Lehr- und Vorlesungstexte; seine zu Lebzeiten veröffentlichten Dialoge sind bis auf Fragmente verloren.",
  ],
  keyIdeas: [
    {
      title: "Eudaimonie",
      text: "Das höchste Gut des Menschen ist ein gelingendes Leben. Es besteht in einer Tätigkeit der Seele gemäß der Tugend – über ein ganzes Leben hinweg.",
    },
    {
      title: "Die rechte Mitte",
      text: "Charaktertugenden liegen zwischen zwei Extremen: Tapferkeit etwa zwischen Feigheit und Tollkühnheit. Die Mitte ist dabei keine mechanische Durchschnittsgröße, sondern situationsbezogen.",
    },
    {
      title: "Der Mensch als politisches Lebewesen",
      text: "Der Mensch verwirklicht seine Natur nur in Gemeinschaft. Die Polis ist daher kein bloßer Zweckverband, sondern Ort des guten Lebens.",
    },
  ],
  works: [
    { title: "Organon", originalTitle: "Schriften zur Logik" },
    { title: "Physik" },
    { title: "Metaphysik" },
    { title: "Nikomachische Ethik" },
    { title: "Politik" },
    { title: "Poetik" },
  ],
  era: "antike",
  categories: ["ethik", "metaphysik", "gesellschaft-und-politik"],
  featured: true,
};
