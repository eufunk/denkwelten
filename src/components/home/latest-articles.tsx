import { localizePath } from "@/i18n/paths";
import { getDictionary, getLocale } from "@/i18n/server";
import type { Article } from "@/types";

import { ArticleCard } from "@/components/articles/article-card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export async function LatestArticles({ articles }: { articles: Article[] }) {
  const locale = await getLocale();
  const { home: t } = await getDictionary(locale);
  return (
    <Container as="section" aria-labelledby="aktuell" className="py-16 md:py-20">
      <SectionHeading
        id="aktuell"
        numeral={4}
        eyebrow={t.latest.eyebrow}
        title={t.latest.title}
        action={{ href: localizePath(locale, "/gedanken"), label: t.latest.action }}
      />
      <div className="divide-y divide-line">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} variant="compact" />
        ))}
      </div>
    </Container>
  );
}
