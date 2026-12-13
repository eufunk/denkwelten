import type { Philosopher } from "@/types";

import { PhilosopherCard } from "@/components/philosophers/philosopher-card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function FeaturedPhilosophers({ philosophers }: { philosophers: Philosopher[] }) {
  return (
    <Container as="section" aria-labelledby="philosophen" className="py-16 md:py-20">
      <SectionHeading
        id="philosophen"
        numeral={3}
        eyebrow="Vorgestellt"
        title="Philosophen im Porträt"
        description="Leben, Werk und zentrale Gedanken – von den Gesprächen auf der Agora bis zur Philosophie des Absurden."
        action={{ href: "/philosophen", label: "Alle Philosophen" }}
      />
      <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {philosophers.map((philosopher) => (
          <li key={philosopher.slug}>
            <PhilosopherCard philosopher={philosopher} />
          </li>
        ))}
      </ul>
    </Container>
  );
}
