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
import { getPhilosopherBySlug, getPhilosopherSlugs } from "@/data/philosophers";
import { getQuotes } from "@/data/quotes";
import { localizePath } from "@/i18n/paths";
import { getDictionary, getLocale } from "@/i18n/server";
import { formatLifespan } from "@/lib/format";
import { createPageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd, philosopherJsonLd } from "@/lib/structured-data";

export async function generateStaticParams() {
  const slugs = await getPhilosopherSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/philosophen/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const philosopher = await getPhilosopherBySlug(locale, slug);
  if (!philosopher) return {};
  return createPageMetadata({
    locale,
    title: `${philosopher.name} (${formatLifespan(philosopher.born, philosopher.died, locale)})`,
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

export default async function PhilosopherPage({ params }: PageProps<"/[lang]/philosophen/[slug]">) {
  const { slug } = await params;
  const locale = await getLocale();
  const philosopher = await getPhilosopherBySlug(locale, slug);
  if (!philosopher) notFound();
  const dict = await getDictionary(locale);
  const t = dict.philosopherPage;

  const [categories, quotes, articles] = await Promise.all([
    getCategoriesBySlugs(locale, [philosopher.era, ...philosopher.categories]),
    getQuotes(locale, { philosopher: philosopher.slug }),
    getArticlesByPhilosopher(locale, philosopher.slug),
  ]);

  const breadcrumbs = [
    { name: dict.site.homeLabel, path: localizePath(locale) },
    { name: dict.philosophersPage.title, path: localizePath(locale, "/philosophen") },
    { name: philosopher.name, path: localizePath(locale, `/philosophen/${philosopher.slug}`) },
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
                <dt className="eyebrow">{t.born}</dt>
                <dd className="mt-1 text-ink-soft">
                  {philosopher.born.label}
                  {philosopher.born.place ? `, ${philosopher.born.place}` : ""}
                </dd>
              </div>
              <div>
                <dt className="eyebrow">{t.died}</dt>
                <dd className="mt-1 text-ink-soft">
                  {philosopher.died.label}
                  {philosopher.died.place ? `, ${philosopher.died.place}` : ""}
                </dd>
              </div>
              <div>
                <dt className="eyebrow">{t.orientation}</dt>
                <dd className="mt-1 text-ink-soft">{philosopher.orientation}</dd>
              </div>
            </dl>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label={t.categories}>
              {categories.map((category) => (
                <li key={category.slug}>
                  <Tag href={localizePath(locale, `/philosophie/${category.slug}`)}>{category.title}</Tag>
                </li>
              ))}
            </ul>
          </aside>

          {/* Hauptteil */}
          <div className="min-w-0">
            <header className="motion-safe:animate-rise">
              <p className="eyebrow mb-4">{formatLifespan(philosopher.born, philosopher.died, locale)}</p>
              <h1 className="text-5xl leading-none font-medium tracking-tight md:text-7xl">{philosopher.name}</h1>
              {philosopher.fullName ? (
                <p className="mt-3 font-display text-2xl text-muted italic">{philosopher.fullName}</p>
              ) : null}
              <p className="mt-8 max-w-2xl font-display text-2xl leading-snug text-ink-soft md:text-3xl">
                {philosopher.summary}
              </p>
            </header>

            <div className="mt-16 space-y-16">
              <ProfileSection id="biografie" title={t.life}>
                <div className="measure space-y-5 text-lg leading-relaxed">
                  {philosopher.biography.map((paragraph, index) => (
                    <p key={paragraph} className={index === 0 ? "dropcap" : undefined}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </ProfileSection>

              <ProfileSection id="gedanken" title={t.keyIdeas}>
                <KeyIdeas ideas={philosopher.keyIdeas} />
              </ProfileSection>

              <ProfileSection id="werke" title={philosopher.worksHeading ?? t.works}>
                <WorksList works={philosopher.works} />
              </ProfileSection>

              {quotes.length > 0 && (
                <ProfileSection id="zitate" title={t.quotes}>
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
                <ProfileSection id="beitraege" title={t.articles}>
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
