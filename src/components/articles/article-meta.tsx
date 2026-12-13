import type { Article } from "@/types";

import { cn } from "@/lib/cn";
import { formatDate, readingTime } from "@/lib/format";

/** Veröffentlichungsdatum und Lesezeit eines Artikels. */
export function ArticleMeta({ article, className }: { article: Article; className?: string }) {
  return (
    <p className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted", className)}>
      <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
      <span aria-hidden="true">·</span>
      <span>{readingTime(article.body)} Min. Lesezeit</span>
    </p>
  );
}
