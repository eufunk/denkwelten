import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { CategoryCard } from "@/components/philosophy/category-card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { getArticlesByCategory } from "@/data/articles";
import { getCategories } from "@/data/categories";
import { getPhilosophersByCategory } from "@/data/philosophers";
import { createPageMetadata } from "@/lib/metadata";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/de";
import { getDictionary, getLocale } from "@/i18n/server";
import type { Category } from "@/types";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { philosophyPage: t } = await getDictionary(locale);
  return createPageMetadata({ locale, title: t.title, description: t.description, path: "/philosophie" });
}

async function describe(locale: Locale, dict: Dictionary, category: Category): Promise<string | undefined> {
  const [philosophers, articles] = await Promise.all([
    getPhilosophersByCategory(locale, category.slug),
    getArticlesByCategory(locale, category.slug),
  ]);
  const parts = [
    philosophers.length ? dict.content.counts.philosophers(philosophers.length) : null,
    articles.length ? dict.content.counts.articles(articles.length) : null,
  ].filter(Boolean);
  return parts.length ? parts.join(" · ") : undefined;
}

function CategoryList({ categories, meta }: { categories: Category[]; meta: (string | undefined)[] }) {
  return (
    <ul className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((category, index) => (
        <li key={category.slug}>
          <CategoryCard category={category} meta={meta[index]} />
        </li>
      ))}
    </ul>
  );
}

export default async function PhilosophyPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const t = dict.philosophyPage;
  const [eras, fields] = await Promise.all([getCategories(locale, "era"), getCategories(locale, "field")]);
  const [eraMeta, fieldMeta] = await Promise.all([
    Promise.all(eras.map((category) => describe(locale, dict, category))),
    Promise.all(fields.map((category) => describe(locale, dict, category))),
  ]);

  return (
    <>
      <PageHeader
        eyebrow={t.eyebrow}
        title={t.title}
        lead={<p>{t.lead}</p>}
      />

      <Container as="section" aria-labelledby="epochen" className="pb-20">
        <SectionHeading
          id="epochen"
          numeral={1}
          eyebrow={t.eras.eyebrow}
          title={t.eras.title}
          description={t.eras.description}
        />
        <CategoryList categories={eras} meta={eraMeta} />
      </Container>

      <Container as="section" aria-labelledby="disziplinen" className="py-20">
        <SectionHeading
          id="disziplinen"
          numeral={2}
          eyebrow={t.fields.eyebrow}
          title={t.fields.title}
          description={t.fields.description}
        />
        <CategoryList categories={fields} meta={fieldMeta} />
      </Container>
    </>
  );
}
