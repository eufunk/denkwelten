import Link from "next/link";

import type { Philosopher } from "@/types";

import { localizePath } from "@/i18n/paths";
import { formatLifespan } from "@/lib/format";

import { PhilosopherPortrait } from "./philosopher-portrait";

/** Vorschaukarte eines Philosophen. */
export function PhilosopherCard({ philosopher }: { philosopher: Philosopher }) {
  return (
    <article className="group relative flex flex-col">
      <PhilosopherPortrait philosopher={philosopher} />
      <p className="mt-5 text-sm text-muted">{formatLifespan(philosopher.born, philosopher.died, philosopher.locale)}</p>
      <h3 className="mt-1 text-3xl font-medium transition-colors group-hover:text-accent">
        <Link href={localizePath(philosopher.locale, `/philosophen/${philosopher.slug}`)} className="after:absolute after:inset-0">
          {philosopher.name}
        </Link>
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{philosopher.summary}</p>
    </article>
  );
}
