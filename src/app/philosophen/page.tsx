import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { PhilosopherGrid } from "@/components/philosophers/philosopher-grid";
import { Container } from "@/components/ui/container";
import { getPhilosophers } from "@/data/philosophers";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Philosophen",
  description:
    "Porträts bedeutender Philosophen: Lebensdaten, Biografie, philosophische Ausrichtung, zentrale Gedanken und wichtige Werke.",
  path: "/philosophen",
});

export default async function PhilosophersPage() {
  const philosophers = await getPhilosophers();

  return (
    <>
      <PageHeader
        eyebrow="Porträts"
        title="Philosophen"
        lead={
          <p>
            Menschen, die Fragen gestellt haben, an denen wir bis heute weiterdenken. Chronologisch geordnet – von der
            Agora im antiken Athen bis zu den Debatten des 20. Jahrhunderts.
          </p>
        }
      />
      <Container className="pb-12">
        <PhilosopherGrid philosophers={philosophers} />
      </Container>
    </>
  );
}
