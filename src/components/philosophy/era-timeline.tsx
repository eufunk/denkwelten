import Link from "next/link";

import { localizePath } from "@/i18n/paths";
import type { Category } from "@/types";

/**
 * Epochen als Zeitleiste: auf großen Bildschirmen horizontal,
 * auf kleinen vertikal.
 */
export function EraTimeline({ eras }: { eras: Category[] }) {
  return (
    <ol className="relative grid gap-8 border-l border-line pl-8 lg:grid-cols-5 lg:gap-6 lg:border-t lg:border-l-0 lg:pt-10 lg:pl-0">
      {eras.map((era) => (
        <li key={era.slug} className="group relative">
          <span
            aria-hidden="true"
            className="absolute top-2 -left-[2.3rem] size-2.5 rotate-45 border border-accent bg-paper transition-colors group-hover:bg-accent lg:-top-[2.85rem] lg:left-0"
          />
          <p className="text-sm text-muted">{era.period}</p>
          <h3 className="mt-1 text-2xl leading-tight font-medium transition-colors group-hover:text-accent">
            <Link href={localizePath(era.locale, `/philosophie/${era.slug}`)} className="after:absolute after:inset-0">
              {era.title}
            </Link>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">{era.guidingQuestion}</p>
        </li>
      ))}
    </ol>
  );
}
