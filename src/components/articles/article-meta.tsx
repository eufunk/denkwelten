import type { Article } from "@/types";

import { getDictionary } from "@/i18n/server";
import { cn } from "@/lib/cn";
import { formatDate, readingTime } from "@/lib/format";

/** Veröffentlichungsdatum und Lesezeit eines Artikels. */
export async function ArticleMeta({ article, className }: { article: Article; className?: string }) {
  const dict = await getDictionary(article.locale);
  return (
    <p className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted", className)}>
      <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, article.locale)}</time>
      <span aria-hidden="true">·</span>
      <span>{dict.content.readingTime(readingTime(article.body))}</span>
    </p>
  );
}
