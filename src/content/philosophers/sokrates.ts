import type { Philosopher } from "@/types";

export const sokrates: Philosopher = {
  slug: "sokrates",
  locale: "de",
  editorial: {
    isSample: true,
    note: "Redaktionell formulierter Profiltext auf Grundlage gesicherter biografischer Eckdaten.",
  },
  name: "Sokrates",
  fullName: "Σωκράτης",
  born: { year: -469, label: "um 469 v. Chr.", place: "Athen" },
  died: { year: -399, label: "399 v. Chr.", place: "Athen" },
  orientation: "Klassische griechische Philosophie · Ethik · Dialektik",
  summary:
    "Der Fragende aus Athen, der nichts Schriftliches hinterließ und dennoch zur Urfigur der abendländischen Philosophie wurde.",
  biography: [
    "Sokrates lebte im Athen des fünften Jahrhunderts vor Christus, zur Zeit der attischen Demokratie und des Peloponnesischen Krieges. Er selbst schrieb nichts nieder. Was wir über ihn wissen, verdanken wir vor allem den Dialogen seines Schülers Platon, den Schriften Xenophons und der Komödie „Die Wolken“ des Aristophanes – Quellen, die ein teils sehr unterschiedliches Bild zeichnen.",
    "Statt Lehrsätze zu verkünden, verwickelte Sokrates seine Mitbürger auf Marktplätzen und in Gymnasien in Gespräche. Er fragte nach dem Wesen von Tapferkeit, Frömmigkeit oder Gerechtigkeit und zeigte, dass vermeintlich sicheres Wissen oft nicht standhält.",
    "399 v. Chr. wurde Sokrates wegen Gottlosigkeit und Verführung der Jugend angeklagt und zum Tode verurteilt. Er lehnte eine mögliche Flucht ab und trank den Schierlingsbecher. Platons „Apologie“ und „Phaidon“ haben diesen Prozess und diesen Tod zu einem Gründungsereignis der Philosophie gemacht.",
  ],
  keyIdeas: [
    {
      title: "Wissen um das Nichtwissen",
      text: "Weise ist, wer die Grenzen des eigenen Wissens kennt. Diese Haltung ist kein Skeptizismus, sondern der Ausgangspunkt jeder ernsthaften Untersuchung.",
    },
    {
      title: "Elenchos – die Prüfung im Gespräch",
      text: "Durch gezieltes Nachfragen werden Widersprüche in den Überzeugungen des Gegenübers sichtbar. Ziel ist nicht die Niederlage des anderen, sondern gemeinsame Klärung.",
    },
    {
      title: "Sorge um die Seele",
      text: "Wichtiger als Besitz, Ansehen oder Macht ist, dass die Seele möglichst gut wird. Tugend und Wissen hängen dabei eng zusammen.",
    },
  ],
  worksHeading: "Quellen zu seinem Denken",
  works: [
    { title: "Platon: Apologie des Sokrates" },
    { title: "Platon: Kriton" },
    { title: "Platon: Phaidon" },
    { title: "Xenophon: Erinnerungen an Sokrates", originalTitle: "Memorabilia" },
    { title: "Aristophanes: Die Wolken", year: "423 v. Chr." },
  ],
  era: "antike",
  categories: ["ethik", "erkenntnistheorie"],
  featured: true,
};
