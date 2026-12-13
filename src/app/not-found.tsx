import Link from "next/link";

import { Container } from "@/components/ui/container";
import { Ornament } from "@/components/ui/ornament";

export default function NotFound() {
  return (
    <Container size="narrow" className="py-28 text-center md:py-36">
      <p className="eyebrow mb-6">Fehler 404</p>
      <h1 className="text-5xl leading-tight font-medium md:text-6xl">Diese Seite wurde noch nicht gedacht.</h1>
      <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
        Vielleicht hat sie nie existiert, vielleicht ist sie umgezogen. In jedem Fall ein guter Anlass, einen anderen Weg
        einzuschlagen.
      </p>
      <Ornament className="mx-auto my-12 max-w-xs" />
      <nav aria-label="Vorschläge" className="flex flex-wrap justify-center gap-x-8 gap-y-3">
        <Link href="/" className="link-quiet font-semibold text-accent">
          Zur Startseite
        </Link>
        <Link href="/gedanken" className="link-quiet font-semibold text-accent">
          Gedanken lesen
        </Link>
        <Link href="/philosophie" className="link-quiet font-semibold text-accent">
          Themen entdecken
        </Link>
      </nav>
    </Container>
  );
}
