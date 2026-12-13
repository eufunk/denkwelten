import type { Article } from "@/types";

import { ArticleCard } from "@/components/articles/article-card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function LatestArticles({ articles }: { articles: Article[] }) {
  return (
    <Container as="section" aria-labelledby="aktuell" className="py-16 md:py-20">
      <SectionHeading
        id="aktuell"
        numeral={4}
        eyebrow="Aktuelle Beiträge"
        title="Zuletzt erschienen"
        action={{ href: "/gedanken", label: "Zum Archiv" }}
      />
      <div className="divide-y divide-line">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} variant="compact" />
        ))}
      </div>
    </Container>
  );
}
