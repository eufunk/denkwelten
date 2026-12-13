import type { Metadata } from "next";
import Link from "next/link";

import { ArticleCard } from "@/components/articles/article-card";
import { PageHeader } from "@/components/layout/page-header";
import { Container } from "@/components/ui/container";
import { Tag } from "@/components/ui/tag";
import { getArticles, getArticleTags } from "@/data/articles";
import { getCategories, getCategoryTitleMap } from "@/data/categories";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Gedanken",
  description:
    "Essays und Artikel über Philosophie, Erkenntnis, Ethik und den Sinn des Lebens – verständlich geschrieben und mit Quellen belegt.",
  path: "/gedanken",
});

export default async function ArticlesPage() {
  const [articles, categories, categoryTitles, tags] = await Promise.all([
    getArticles(),
    getCategories(),
    getCategoryTitleMap(),
    getArticleTags(),
  ]);

  const usedCategories = categories
    .map((category) => ({
      category,
      count: articles.filter((article) => article.categories.includes(category.slug)).length,
    }))
    .filter(({ count }) => count > 0);

  return (
    <>
      <PageHeader
        eyebrow="Essays & Artikel"
        title="Gedanken"
        lead={
          <p>
            Längere Texte zum Nachdenken: über einzelne Denker, über Begriffe, die unser Leben prägen, und über Fragen,
            auf die es keine schnellen Antworten gibt.
          </p>
        }
      />

      <Container className="grid gap-16 pb-12 lg:grid-cols-[1fr_16rem] lg:gap-20">
        <section aria-label="Alle Beiträge" className="divide-y divide-line border-t border-line">
          {articles.map((article, index) => (
            <ArticleCard
              key={article.slug}
              article={article}
              eyebrow={categoryTitles[article.categories[0]]}
              headingLevel="h2"
              className={index === 0 ? "pt-8 pb-12" : "py-12"}
            />
          ))}
        </section>

        <aside className="space-y-12 lg:sticky lg:top-28 lg:self-start">
          <nav aria-labelledby="kategorien">
            <h2 id="kategorien" className="eyebrow mb-4 font-serif">
              Kategorien
            </h2>
            <ul className="space-y-2">
              {usedCategories.map(({ category, count }) => (
                <li key={category.slug} className="flex items-baseline justify-between gap-4">
                  <Link href={`/philosophie/${category.slug}`} className="link-quiet text-ink-soft hover:text-ink">
                    {category.title}
                  </Link>
                  <span className="text-sm text-muted tabular-nums">{count}</span>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="eyebrow mb-4 font-serif">Schlagwörter</h2>
            <ul className="flex flex-wrap gap-2">
              {tags.map(({ tag }) => (
                <li key={tag}>
                  <Tag>{tag}</Tag>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </Container>
    </>
  );
}
