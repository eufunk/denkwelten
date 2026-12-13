import Link from "next/link";

import { quotationMarks } from "@/i18n/config";
import type { Philosopher, Quote } from "@/types";

import { localizePath } from "@/i18n/paths";
import { cn } from "@/lib/cn";

import { QuoteSource } from "./quote-source";

interface FeaturedQuoteProps {
  quote: Quote;
  philosopher?: Pick<Philosopher, "name" | "slug">;
  className?: string;
}

/** Großformatiges Zitat – als ruhiger Blickfang zwischen Inhaltsabschnitten. */
export function FeaturedQuote({ quote, philosopher, className }: FeaturedQuoteProps) {
  return (
    <figure className={cn("mx-auto max-w-4xl text-center", className)}>
      <span aria-hidden="true" className="block font-display text-7xl leading-none text-gold">
        {quotationMarks[quote.locale][0]}
      </span>
      <blockquote lang={quote.locale} className="mt-2 font-display text-3xl leading-[1.3] text-balance italic md:text-[2.6rem]">
        <p>{quote.text}</p>
      </blockquote>
      <figcaption className="mt-8 flex flex-col items-center gap-1">
        {philosopher ? (
          <Link href={localizePath(quote.locale, `/philosophen/${philosopher.slug}`)} className="link-quiet eyebrow text-ink-soft">
            {philosopher.name}
          </Link>
        ) : null}
        <QuoteSource quote={quote} />
      </figcaption>
    </figure>
  );
}
