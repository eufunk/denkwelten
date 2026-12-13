import type { Metadata } from "next";
import Link from "next/link";

import { ArticleCard } from "@/components/articles/article-card";
import { PageHeader } from "@/components/layout/page-header";
import { Container } from "@/components/ui/container";
import { Tag } from "@/components/ui/tag";
import { getArticles, getArticleTags } from "@/data/articles";
import { getCategories, getCategoryTitleMap } from "@/data/categories";
import { localizePath } from "@/i18n/paths";
import { getDictionary, getLocale } from "@/i18n/server";
import { createPageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { articlesPage: t } = await getDictionary(locale);
  return createPageMetadata({ locale, title: t.title, description: t.description, path: "/gedanken" });
}

export default async function ArticlesPage() {
  const locale = await getLocale();
  const { articlesPage: t } = await getDictionary(locale);
  const [articles, categories, categoryTitles, tags] = await Promise.all([
    getArticles(locale),
    getCategories(locale),
    getCategoryTitleMap(locale),
    getArticleTags(locale),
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
        eyebrow={t.eyebrow}
        title={t.title}
        lead={<p>{t.lead}</p>}
      />

      <Container className="grid gap-16 pb-12 lg:grid-cols-[1fr_16rem] lg:gap-20">
        <section aria-label={t.allArticles} className="divide-y divide-line border-t border-line">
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
              {t.categories}
            </h2>
            <ul className="space-y-2">
              {usedCategories.map(({ category, count }) => (
                <li key={category.slug} className="flex items-baseline justify-between gap-4">
                  <Link href={localizePath(locale, `/philosophie/${category.slug}`)} className="link-quiet text-ink-soft hover:text-ink">
                    {category.title}
                  </Link>
                  <span className="text-sm text-muted tabular-nums">{count}</span>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="eyebrow mb-4 font-serif">{t.tags}</h2>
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
