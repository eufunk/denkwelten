import type { Article } from "@/types";

import { ArticleCard } from "@/components/articles/article-card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

interface FeaturedArticlesProps {
  articles: Article[];
  categoryTitles: Record<string, string>;
}

/** Ein Aufmacher und weitere ausgewählte Artikel. */
export function FeaturedArticles({ articles, categoryTitles }: FeaturedArticlesProps) {
  const [lead, ...rest] = articles;
  if (!lead) return null;

  return (
    <Container as="section" aria-labelledby="ausgewaehlt" className="py-16 md:py-20">
      <SectionHeading
        id="ausgewaehlt"
        numeral={1}
        eyebrow="Ausgewählte Gedanken"
        title="Essays zum Weiterdenken"
        action={{ href: "/gedanken", label: "Alle Beiträge" }}
      />
      <div className="grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <ArticleCard article={lead} variant="lead" eyebrow={categoryTitles[lead.categories[0]]} />
        <div className="flex flex-col gap-12 lg:border-l lg:border-line lg:pl-16">
          {rest.map((article) => (
            <ArticleCard key={article.slug} article={article} eyebrow={categoryTitles[article.categories[0]]} />
          ))}
        </div>
      </div>
    </Container>
  );
}
