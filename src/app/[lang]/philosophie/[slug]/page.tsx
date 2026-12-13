import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ArticleCard } from "@/components/articles/article-card";
import { PageHeader } from "@/components/layout/page-header";
import { PhilosopherGrid } from "@/components/philosophers/philosopher-grid";
import { QuoteCard } from "@/components/quotes/quote-card";
import { Container } from "@/components/ui/container";
import { EditorialNote } from "@/components/ui/editorial-note";
import { JsonLd } from "@/components/ui/json-ld";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";
import { getArticlesByCategory } from "@/data/articles";
import { getCategories, getCategoryBySlug, getCategorySlugs } from "@/data/categories";
import { getPhilosopherLinkMap, getPhilosophersByCategory } from "@/data/philosophers";
import { getQuotes } from "@/data/quotes";
import { localizePath } from "@/i18n/paths";
import { getDictionary, getLocale } from "@/i18n/server";
import { createPageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export async function generateStaticParams() {
  const slugs = await getCategorySlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/philosophie/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const category = await getCategoryBySlug(locale, slug);
  if (!category) return {};
  return createPageMetadata({
    locale,
    title: category.title,
    description: category.summary,
    path: `/philosophie/${category.slug}`,
  });
}

export default async function CategoryPage({ params }: PageProps<"/[lang]/philosophie/[slug]">) {
  const { slug } = await params;
  const locale = await getLocale();
  const category = await getCategoryBySlug(locale, slug);
  if (!category) notFound();
  const dict = await getDictionary(locale);
  const t = dict.categoryPage;

  const [philosophers, articles, quotes, philosopherLinks, allCategories] = await Promise.all([
    getPhilosophersByCategory(locale, category.slug),
    getArticlesByCategory(locale, category.slug),
    getQuotes(locale, { category: category.slug }),
    getPhilosopherLinkMap(locale),
    getCategories(locale, category.kind),
  ]);

  const breadcrumbs = [
    { name: dict.site.homeLabel, path: localizePath(locale) },
    { name: dict.philosophyPage.title, path: localizePath(locale, "/philosophie") },
    { name: category.title, path: localizePath(locale, `/philosophie/${category.slug}`) },
  ];
  const isEmpty = philosophers.length + articles.length + quotes.length === 0;
  // Abschnittsnummern nur für tatsächlich vorhandene Abschnitte vergeben.
  const sections = [
    philosophers.length > 0 && "philosophen",
    articles.length > 0 && "beitraege",
    quotes.length > 0 && "zitate",
  ].filter(Boolean);
  const numeral = (id: string) => sections.indexOf(id) + 1;

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow={category.kind === "era" ? `${dict.content.era} · ${category.period ?? ""}` : dict.content.field}
        title={category.title}
        lead={<p className="font-display text-2xl italic md:text-3xl">{category.guidingQuestion}</p>}
      />

      <Container className="pb-12">
        <div className="measure space-y-5 text-lg leading-relaxed">
          {category.introduction.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="pt-4">
            <EditorialNote editorial={category.editorial} />
          </div>
        </div>
      </Container>

      {philosophers.length > 0 && (
        <Container as="section" aria-labelledby="philosophen" className="py-16">
          <SectionHeading id="philosophen" numeral={numeral("philosophen")} eyebrow={t.philosophers.eyebrow} title={t.philosophers.title} />
          <PhilosopherGrid philosophers={philosophers} />
        </Container>
      )}

      {articles.length > 0 && (
        <Container as="section" aria-labelledby="beitraege" className="py-16">
          <SectionHeading id="beitraege" numeral={numeral("beitraege")} eyebrow={t.articles.eyebrow} title={t.articles.title} />
          <div className="grid gap-12 md:grid-cols-2">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </Container>
      )}

      {quotes.length > 0 && (
        <Container as="section" aria-labelledby="zitate" className="py-16">
          <SectionHeading id="zitate" numeral={numeral("zitate")} eyebrow={t.quotes.eyebrow} title={t.quotes.title} />
          <ul className="grid gap-10 md:grid-cols-2">
            {quotes.map((quote) => (
              <li key={quote.id}>
                <QuoteCard quote={quote} philosopher={philosopherLinks[quote.philosopher]} />
              </li>
            ))}
          </ul>
        </Container>
      )}

      {isEmpty && (
        <Container className="py-8">
          <p className="measure border-t border-line pt-6 text-ink-soft">
            {t.empty}
          </p>
        </Container>
      )}

      <Container as="nav" aria-labelledby="weitere" className="py-16">
        <h2 id="weitere" className="eyebrow mb-5 font-serif">
          {category.kind === "era" ? t.moreEras : t.moreFields}
        </h2>
        <ul className="flex flex-wrap gap-3">
          {allCategories
            .filter((other) => other.slug !== category.slug)
            .map((other) => (
              <li key={other.slug}>
                <Tag href={localizePath(locale, `/philosophie/${other.slug}`)}>{other.title}</Tag>
              </li>
            ))}
        </ul>
      </Container>
    </>
  );
}
