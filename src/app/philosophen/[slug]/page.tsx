import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { ArticleCard } from "@/components/articles/article-card";
import { KeyIdeas } from "@/components/philosophers/key-ideas";
import { PhilosopherPortrait } from "@/components/philosophers/philosopher-portrait";
import { WorksList } from "@/components/philosophers/works-list";
import { QuoteCard } from "@/components/quotes/quote-card";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { EditorialNote } from "@/components/ui/editorial-note";
import { JsonLd } from "@/components/ui/json-ld";
import { Tag } from "@/components/ui/tag";
import { getArticlesByPhilosopher } from "@/data/articles";
import { getCategoriesBySlugs } from "@/data/categories";
import { getPhilosopherBySlug, getPhilosophers } from "@/data/philosophers";
import { getQuotes } from "@/data/quotes";
import { formatLifespan } from "@/lib/format";
import { createPageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd, philosopherJsonLd } from "@/lib/structured-data";

export async function generateStaticParams() {
  const philosophers = await getPhilosophers();
  return philosophers.map((philosopher) => ({ slug: philosopher.slug }));
}

export async function generateMetadata({ params }: PageProps<"/philosophen/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const philosopher = await getPhilosopherBySlug(slug);
  if (!philosopher) return {};
  return createPageMetadata({
    title: `${philosopher.name} (${formatLifespan(philosopher.born, philosopher.died)})`,
    description: philosopher.summary,
    path: `/philosophen/${philosopher.slug}`,
    type: "profile",
  });
}

function ProfileSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-line pt-8">
      <h2 id={id} className="mb-8 text-3xl font-medium md:text-4xl">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default async function PhilosopherPage({ params }: PageProps<"/philosophen/[slug]">) {
  const { slug } = await params;
  const philosopher = await getPhilosopherBySlug(slug);
  if (!philosopher) notFound();

  const [categories, quotes, articles] = await Promise.all([
    getCategoriesBySlugs([philosopher.era, ...philosopher.categories]),
    getQuotes({ philosopher: philosopher.slug }),
    getArticlesByPhilosopher(philosopher.slug),
  ]);

  const breadcrumbs = [
    { name: "Startseite", path: "/" },
    { name: "Philosophen", path: "/philosophen" },
    { name: philosopher.name, path: `/philosophen/${philosopher.slug}` },
  ];

  return (
    <article>
      <JsonLd data={[philosopherJsonLd(philosopher), breadcrumbJsonLd(breadcrumbs)]} />
      <Container className="pt-12 md:pt-16">
        <Breadcrumbs items={breadcrumbs} />

        <div className="grid gap-12 lg:grid-cols-[18rem_1fr] lg:gap-20">
          {/* Steckbrief */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <PhilosopherPortrait philosopher={philosopher} size="lg" className="max-w-72" />
            <dl className="mt-8 space-y-4 text-sm">
              <div>
                <dt className="eyebrow">Geboren</dt>
                <dd className="mt-1 text-ink-soft">
                  {philosopher.born.label}
                  {philosopher.born.place ? `, ${philosopher.born.place}` : ""}
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Gestorben</dt>
                <dd className="mt-1 text-ink-soft">
                  {philosopher.died.label}
                  {philosopher.died.place ? `, ${philosopher.died.place}` : ""}
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Ausrichtung</dt>
                <dd className="mt-1 text-ink-soft">{philosopher.orientation}</dd>
              </div>
            </dl>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Themenbereiche">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Tag href={`/philosophie/${category.slug}`}>{category.title}</Tag>
                </li>
              ))}
            </ul>
          </aside>

          {/* Hauptteil */}
          <div className="min-w-0">
            <header className="motion-safe:animate-rise">
              <p className="eyebrow mb-4">{formatLifespan(philosopher.born, philosopher.died)}</p>
              <h1 className="text-5xl leading-none font-medium tracking-tight md:text-7xl">{philosopher.name}</h1>
              {philosopher.fullName ? (
                <p className="mt-3 font-display text-2xl text-muted italic">{philosopher.fullName}</p>
              ) : null}
              <p className="mt-8 max-w-2xl font-display text-2xl leading-snug text-ink-soft md:text-3xl">
                {philosopher.summary}
              </p>
            </header>

            <div className="mt-16 space-y-16">
              <ProfileSection id="biografie" title="Leben">
                <div className="measure space-y-5 text-lg leading-relaxed">
                  {philosopher.biography.map((paragraph, index) => (
                    <p key={paragraph} className={index === 0 ? "dropcap" : undefined}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </ProfileSection>

              <ProfileSection id="gedanken" title="Zentrale Gedanken">
                <KeyIdeas ideas={philosopher.keyIdeas} />
              </ProfileSection>

              <ProfileSection id="werke" title={philosopher.worksHeading ?? "Wichtige Werke"}>
                <WorksList works={philosopher.works} />
              </ProfileSection>

              {quotes.length > 0 && (
                <ProfileSection id="zitate" title="Zitate">
                  <ul className="grid gap-10 md:grid-cols-2">
                    {quotes.map((quote) => (
                      <li key={quote.id}>
                        <QuoteCard quote={quote} />
                      </li>
                    ))}
                  </ul>
                </ProfileSection>
              )}

              {articles.length > 0 && (
                <ProfileSection id="beitraege" title="Beiträge">
                  <div className="grid gap-12 md:grid-cols-2">
                    {articles.map((article) => (
                      <ArticleCard key={article.slug} article={article} />
                    ))}
                  </div>
                </ProfileSection>
              )}

              <EditorialNote editorial={philosopher.editorial} />
            </div>
          </div>
        </div>
      </Container>
    </article>
  );
}
