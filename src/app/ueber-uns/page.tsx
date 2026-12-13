import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { Ornament } from "@/components/ui/ornament";
import { toRoman } from "@/lib/format";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Über uns",
  description:
    "Was Denkwelten ist, was es erreichen möchte und nach welchen Grundsätzen hier über Philosophie geschrieben wird.",
  path: "/ueber-uns",
});

const principles = [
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
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Das Projekt"
        title="Über Denkwelten"
        lead={
          <p>
            Denkwelten ist ein digitales Magazin für Philosophie – ein ruhiger Ort im Netz, an dem Fragen mehr zählen als
            Schlagzeilen.
          </p>
        }
      />

      <Container className="grid gap-16 lg:grid-cols-[1fr_1fr] lg:gap-24">
        <section aria-labelledby="idee" className="space-y-5 text-lg leading-relaxed">
          <h2 id="idee" className="mb-6 text-4xl font-medium">
            Die Idee
          </h2>
          <p className="dropcap">
            Jeder Mensch philosophiert – spätestens dann, wenn er sich fragt, was ein gutes Leben ausmacht, ob wir frei
            sind oder was nach dem Tod bleibt. Diese Fragen sind älter als jede Wissenschaft und doch nie erledigt.
          </p>
          <p>
            Denkwelten möchte einen Zugang zu diesen Fragen schaffen: über Essays, die zum Weiterdenken einladen, über
            Porträts der Menschen, die sie gestellt haben, und über Zitate, die in wenigen Worten ganze Welten öffnen.
          </p>
        </section>

        <section aria-labelledby="ziele" className="space-y-5 text-lg leading-relaxed">
          <h2 id="ziele" className="mb-6 text-4xl font-medium">
            Was wir wollen
          </h2>
          <ul className="space-y-4">
            <li className="border-t border-line pt-4">Zum eigenen Nachdenken anregen, statt fertige Meinungen anzubieten.</li>
            <li className="border-t border-line pt-4">
              Philosophische Strömungen und ihre Zusammenhänge verständlich machen – von der Antike bis zur Gegenwart.
            </li>
            <li className="border-t border-line pt-4">
              Die Gedanken bedeutender Philosophen im Original und im Kontext zugänglich machen.
            </li>
            <li className="border-t border-line pt-4">Zeigen, dass alte Fragen in unserer Gegenwart neue Antworten verlangen.</li>
          </ul>
        </section>
      </Container>

      <Ornament className="mx-auto my-24 max-w-md px-6" />

      <Container as="section" aria-labelledby="grundsaetze">
        <h2 id="grundsaetze" className="mb-14 text-center text-4xl font-medium md:text-5xl">
          Unsere Grundsätze
        </h2>
        <ol className="grid gap-x-12 gap-y-12 md:grid-cols-2">
          {principles.map((principle, index) => (
            <li key={principle.title} className="grid grid-cols-[3rem_1fr] gap-2 border-t border-line pt-6">
              <span aria-hidden="true" className="font-display text-2xl text-accent">
                {toRoman(index + 1)}.
              </span>
              <div>
                <h3 className="text-2xl font-medium">{principle.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{principle.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>

      <Container size="narrow" as="section" aria-labelledby="ausblick" className="mt-24 text-center">
        <h2 id="ausblick" className="text-4xl font-medium">
          Ein Anfang
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-ink-soft">
          Denkwelten wächst. Nach und nach kommen weitere Essays, Porträts, Literaturempfehlungen und Themenwelten hinzu
          – darunter die Philosophie des Mittelalters und die Fragen nach Bewusstsein und Identität.
        </p>
        <div className="mt-8">
          <ArrowLink href="/gedanken">Zu den Beiträgen</ArrowLink>
        </div>
      </Container>
    </>
  );
}
