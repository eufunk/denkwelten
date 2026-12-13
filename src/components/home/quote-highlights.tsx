import { localizePath } from "@/i18n/paths";
import { getDictionary, getLocale } from "@/i18n/server";
import type { Philosopher, Quote } from "@/types";

import { FeaturedQuote } from "@/components/quotes/featured-quote";
import { QuoteCard } from "@/components/quotes/quote-card";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { Ornament } from "@/components/ui/ornament";

interface QuoteHighlightsProps {
  main: Quote;
  more: Quote[];
  philosophers: Record<string, Pick<Philosopher, "name" | "slug">>;
}

/** Ein großes Zitat und weitere ausgewählte Zitate auf abgesetzter Fläche. */
export async function QuoteHighlights({ main, more, philosophers }: QuoteHighlightsProps) {
  const locale = await getLocale();
  const { home: t } = await getDictionary(locale);
  return (
    <section aria-labelledby="zitate" className="my-16 bg-paper-deep py-20 md:my-20 md:py-28">
      <Container>
        <h2 id="zitate" className="eyebrow mb-12 text-center font-serif">
          {t.quotes.title}
        </h2>
        <FeaturedQuote quote={main} philosopher={philosophers[main.philosopher]} />
        <Ornament className="mx-auto my-16 max-w-md" />
        <ul className="grid gap-10 md:grid-cols-3">
          {more.map((quote) => (
            <li key={quote.id}>
              <QuoteCard quote={quote} philosopher={philosophers[quote.philosopher]} />
            </li>
          ))}
        </ul>
        <div className="mt-12 text-center">
          <ArrowLink href={localizePath(locale, "/zitate")}>{t.quotes.action}</ArrowLink>
        </div>
      </Container>
    </section>
  );
}
