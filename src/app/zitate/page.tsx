import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { QuoteCard } from "@/components/quotes/quote-card";
import { Container } from "@/components/ui/container";
import { getPhilosophers } from "@/data/philosophers";
import { getQuotes } from "@/data/quotes";
import { formatLifespan } from "@/lib/format";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Zitate",
  description:
    "Philosophische Zitate von Sokrates bis Camus – jedes mit genauer Quellenangabe und Hinweis auf Originalwortlaut oder Übersetzung.",
  path: "/zitate",
});

export default async function QuotesPage() {
  const [philosophers, quotes] = await Promise.all([getPhilosophers(), getQuotes()]);

  // Zitate nach Philosoph gruppieren (chronologisch); Philosophen ohne Zitate entfallen.
  const groups = philosophers
    .map((philosopher) => ({
      philosopher,
      quotes: quotes.filter((quote) => quote.philosopher === philosopher.slug),
    }))
    .filter((group) => group.quotes.length > 0);

  return (
    <>
      <PageHeader
        eyebrow="Sammlung"
        title="Zitate"
        lead={
          <p>
            Worte, die zum Nachdenken anregen – und zwar so, wie sie tatsächlich überliefert sind. Jedes Zitat ist mit
            Werk und Stelle belegt.
          </p>
        }
      >
        <dl className="mt-10 grid gap-6 border-t border-line pt-6 text-sm leading-relaxed text-ink-soft sm:grid-cols-2">
          <div>
            <dt className="font-semibold text-ink">Originalwortlaut</dt>
            <dd className="mt-1">Deutschsprachige Quellen, zitiert nach dem Original; die Rechtschreibung ist behutsam modernisiert.</dd>
          </div>
          <div>
            <dt className="font-semibold text-ink">Redaktionelle Übersetzung</dt>
            <dd className="mt-1">Übertragungen aus dem Griechischen oder Französischen, jeweils mit dem Wortlaut im Original.</dd>
          </div>
        </dl>
      </PageHeader>

      <Container className="pb-12">
        <nav aria-label="Zitate nach Philosoph" className="mb-16">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 border-y border-line py-4">
            {groups.map(({ philosopher, quotes: items }) => (
              <li key={philosopher.slug}>
                <a href={`#${philosopher.slug}`} className="link-quiet text-ink-soft hover:text-ink">
                  {philosopher.name} <span className="text-sm text-muted">({items.length})</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-24">
          {groups.map(({ philosopher, quotes: items }) => (
            <section key={philosopher.slug} id={philosopher.slug} aria-labelledby={`${philosopher.slug}-titel`}>
              <header className="mb-10 flex flex-wrap items-baseline justify-between gap-2">
                <h2 id={`${philosopher.slug}-titel`} className="text-4xl font-medium md:text-5xl">
                  {philosopher.name}
                </h2>
                <p className="text-sm text-muted">{formatLifespan(philosopher.born, philosopher.died)}</p>
              </header>
              <ul className="grid gap-x-12 gap-y-14 md:grid-cols-2">
                {items.map((quote) => (
                  <li key={quote.id}>
                    <QuoteCard quote={quote} philosopher={philosopher} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
