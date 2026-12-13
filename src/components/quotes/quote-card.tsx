import Link from "next/link";

import { localizePath } from "@/i18n/paths";
import { quote as quoted } from "@/lib/format";
import type { Philosopher, Quote } from "@/types";

import { QuoteSource } from "./quote-source";

interface QuoteCardProps {
  quote: Quote;
  /** Wenn angegeben, wird der Name verlinkt angezeigt. */
  philosopher?: Pick<Philosopher, "name" | "slug">;
}

/** Zitat mit Originaltext, Quelle und Anmerkung. */
export function QuoteCard({ quote, philosopher }: QuoteCardProps) {
  return (
    <figure
      id={quote.id}
      className="flex h-full flex-col border-t border-line pt-6"
      data-philosopher={quote.philosopher}
      data-categories={quote.categories.join(" ")}
    >
      <blockquote lang={quote.locale} className="font-display text-2xl leading-snug md:text-[1.7rem]">
        <p>{quoted(quote.text, quote.locale)}</p>
      </blockquote>

      {quote.original ? (
        <p lang={quote.original.language} className="mt-4 text-sm leading-relaxed text-muted italic">
          {quote.original.text}
        </p>
      ) : null}

      <figcaption className="mt-auto flex flex-col gap-1 pt-6">
        {philosopher ? (
          <Link href={localizePath(quote.locale, `/philosophen/${philosopher.slug}`)} className="link-quiet self-start font-semibold text-ink">
            {philosopher.name}
          </Link>
        ) : null}
        <QuoteSource quote={quote} />
        {quote.note ? <p className="mt-2 text-sm leading-relaxed text-ink-soft">{quote.note}</p> : null}
      </figcaption>
    </figure>
  );
}
