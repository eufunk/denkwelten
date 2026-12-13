import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { CategoryCard } from "@/components/philosophy/category-card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { getArticlesByCategory } from "@/data/articles";
import { getCategories } from "@/data/categories";
import { getPhilosophersByCategory } from "@/data/philosophers";
import { pluralize } from "@/lib/format";
import { createPageMetadata } from "@/lib/metadata";
import type { Category } from "@/types";

export const metadata: Metadata = createPageMetadata({
  title: "Philosophie",
  description:
    "Epochen, Strömungen und Grundfragen der Philosophie – von der Antike über die Aufklärung bis zur Existenzphilosophie und Gegenwart.",
  path: "/philosophie",
});

async function describe(category: Category): Promise<string | undefined> {
  const [philosophers, articles] = await Promise.all([
    getPhilosophersByCategory(category.slug),
    getArticlesByCategory(category.slug),
  ]);
  const parts = [
    philosophers.length ? pluralize(philosophers.length, "Philosoph", "Philosophen") : null,
    articles.length ? pluralize(articles.length, "Beitrag", "Beiträge") : null,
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
  const [eras, fields] = await Promise.all([getCategories("era"), getCategories("field")]);
  const [eraMeta, fieldMeta] = await Promise.all([
    Promise.all(eras.map(describe)),
    Promise.all(fields.map(describe)),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Themenwelten"
        title="Philosophie"
        lead={
          <p>
            Philosophie ist keine abgeschlossene Lehre, sondern ein Gespräch über Jahrtausende. Man kann es historisch
            betreten – über Epochen und Strömungen – oder entlang der großen Fragen, die es bis heute antreiben.
          </p>
        }
      />

      <Container as="section" aria-labelledby="epochen" className="pb-20">
        <SectionHeading
          id="epochen"
          numeral={1}
          eyebrow="Historisch"
          title="Epochen und Strömungen"
          description="Wie sich das Denken im Lauf der Geschichte gewandelt hat."
        />
        <CategoryList categories={eras} meta={eraMeta} />
      </Container>

      <Container as="section" aria-labelledby="disziplinen" className="py-20">
        <SectionHeading
          id="disziplinen"
          numeral={2}
          eyebrow="Systematisch"
          title="Disziplinen und Grundfragen"
          description="Die Fragen, die quer durch alle Epochen gestellt werden."
        />
        <CategoryList categories={fields} meta={fieldMeta} />
      </Container>
    </>
  );
}
