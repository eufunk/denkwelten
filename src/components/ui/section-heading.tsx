import type { ReactNode } from "react";

import { toRoman } from "@/lib/format";

import { ArrowLink } from "./arrow-link";

interface SectionHeadingProps {
  /** ID der Überschrift – wird für `aria-labelledby` des Abschnitts verwendet. */
  id: string;
  title: string;
  /** Abschnittsnummer, wird als römische Ziffer dargestellt. */
  numeral?: number;
  eyebrow?: string;
  description?: ReactNode;
  action?: { href: string; label: string };
}

/** Einheitlicher Kopf für Inhaltsabschnitte – im Stil eines Buchkapitels. */
export function SectionHeading({ id, title, numeral, eyebrow, description, action }: SectionHeadingProps) {
  return (
    <header className="mb-10 flex flex-col gap-6 border-t border-line pt-6 md:mb-14 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {(numeral || eyebrow) && (
          <p className="eyebrow mb-3 flex items-center gap-3">
            {numeral ? <span className="font-display text-base tracking-normal text-accent normal-case">{toRoman(numeral)}.</span> : null}
            {eyebrow}
          </p>
        )}
        <h2 id={id} className="text-4xl leading-tight font-medium md:text-5xl">
          {title}
        </h2>
        {description ? <p className="mt-4 text-lg leading-relaxed text-ink-soft">{description}</p> : null}
      </div>
      {action ? <ArrowLink href={action.href} className="shrink-0">{action.label}</ArrowLink> : null}
    </header>
  );
}
