import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArticleBody } from "@/components/articles/article-body";
import { ArticleCard } from "@/components/articles/article-card";
import { ArticleMeta } from "@/components/articles/article-meta";
import { ArticleSources } from "@/components/articles/article-sources";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { EditorialNote } from "@/components/ui/editorial-note";
import { JsonLd } from "@/components/ui/json-ld";
import { Ornament } from "@/components/ui/ornament";
import { Tag } from "@/components/ui/tag";
import { getArticleBySlug, getArticleSlugs, getRelatedArticles } from "@/data/articles";
import { getCategoriesBySlugs } from "@/data/categories";
import { getPhilosophersBySlugs } from "@/data/philosophers";
import { localizePath } from "@/i18n/paths";
import { getDictionary, getLocale } from "@/i18n/server";
import { createPageMetadata } from "@/lib/metadata";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/structured-data";

export async function generateStaticParams() {
  const slugs = await getArticleSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/gedanken/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const article = await getArticleBySlug(locale, slug);
  if (!article) return {};
  return createPageMetadata({
    locale,
    title: article.title,
    description: article.excerpt,
    path: `/gedanken/${article.slug}`,
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
    authors: [article.author.name],
    tags: article.tags,
  });
}

export default async function ArticlePage({ params }: PageProps<"/[lang]/gedanken/[slug]">) {
  const { slug } = await params;
  const locale = await getLocale();
  const article = await getArticleBySlug(locale, slug);
  if (!article) notFound();
  const dict = await getDictionary(locale);
  const t = dict.articlePage;

  const [categories, philosophers, related] = await Promise.all([
    getCategoriesBySlugs(locale, article.categories),
    getPhilosophersBySlugs(locale, article.philosophers),
    getRelatedArticles(article),
  ]);

  const breadcrumbs = [
    { name: dict.site.homeLabel, path: localizePath(locale) },
    { name: dict.articlesPage.title, path: localizePath(locale, "/gedanken") },
    { name: article.title, path: localizePath(locale, `/gedanken/${article.slug}`) },
  ];

  return (
    <>
      <JsonLd data={[articleJsonLd(article), breadcrumbJsonLd(breadcrumbs)]} />
      <article>
        <Container size="narrow" as="header" className="pt-12 pb-12 text-center md:pt-16">
          <div className="flex justify-center">
            <Breadcrumbs items={breadcrumbs} />
          </div>
          <div className="motion-safe:animate-rise">
            <p className="eyebrow mb-6">
              {categories.map((category, index) => (
                <span key={category.slug}>
                  {index > 0 ? " · " : null}
                  <Link href={localizePath(locale, `/philosophie/${category.slug}`)} className="link-quiet hover:text-ink">
                    {category.title}
                  </Link>
                </span>
              ))}
            </p>
            <h1 className="text-5xl leading-[1.05] font-medium tracking-tight md:text-7xl">{article.title}</h1>
            {article.subtitle ? (
              <p className="mx-auto mt-6 max-w-2xl font-display text-2xl leading-snug text-ink-soft italic md:text-3xl">
                {article.subtitle}
              </p>
            ) : null}
            <ArticleMeta article={article} className="mt-8 justify-center" />
            <p className="mt-1 text-sm text-muted">{article.author.name}</p>
          </div>
        </Container>

        <Ornament className="mx-auto mb-14 max-w-md px-6" />

        <Container>
          <ArticleBody blocks={article.body} />

          <footer className="measure mx-auto mt-16 space-y-10">
            {philosophers.length > 0 && (
              <div>
                <h2 className="eyebrow mb-3 font-serif">{t.philosophers}</h2>
                <ul className="flex flex-wrap gap-2">
                  {philosophers.map((philosopher) => (
                    <li key={philosopher.slug}>
                      <Tag href={localizePath(locale, `/philosophen/${philosopher.slug}`)}>{philosopher.name}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div>
              <h2 className="eyebrow mb-3 font-serif">{t.tags}</h2>
              <ul className="flex flex-wrap gap-2">
                {article.tags.map((tag) => (
                  <li key={tag}>
                    <Tag>{tag}</Tag>
                  </li>
                ))}
              </ul>
            </div>
            <ArticleSources sources={article.sources} />
            <EditorialNote editorial={article.editorial} />
          </footer>
        </Container>
      </article>

      {related.length > 0 && (
        <Container as="aside" aria-labelledby="weiterlesen" className="mt-24">
          <h2 id="weiterlesen" className="mb-10 border-t border-line pt-6 text-4xl font-medium">
            {t.readMore}
          </h2>
          <div className="grid gap-12 md:grid-cols-2">
            {related.map((other) => (
              <ArticleCard key={other.slug} article={other} />
            ))}
          </div>
        </Container>
      )}
    </>
  );
}
