import Link from "next/link";

import type { Article } from "@/types";

import { localizePath } from "@/i18n/paths";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/format";

import { ArticleMeta } from "./article-meta";

interface ArticleCardProps {
  article: Article;
  /** Überzeile, z. B. der Name der Hauptkategorie. */
  eyebrow?: string;
  /**
   * - `lead`: großer Aufmacher
   * - `default`: Standardkarte
   * - `compact`: Listenzeile mit Datum
   */
  variant?: "lead" | "default" | "compact";
  headingLevel?: "h2" | "h3";
  className?: string;
}

/** Vorschau eines Artikels. Die gesamte Karte ist über den Titel-Link anklickbar. */
export function ArticleCard({
  article,
  eyebrow,
  variant = "default",
  headingLevel: Heading = "h3",
  className,
}: ArticleCardProps) {
  const href = localizePath(article.locale, `/gedanken/${article.slug}`);

  if (variant === "compact") {
    return (
      <article className={cn("group relative grid gap-2 py-6 sm:grid-cols-[9rem_1fr] sm:gap-8", className)}>
        <time dateTime={article.publishedAt} className="pt-1 text-sm text-muted">
          {formatDate(article.publishedAt, article.locale)}
        </time>
        <div>
          <Heading className="text-2xl leading-snug font-medium transition-colors group-hover:text-accent">
            <Link href={href} className="after:absolute after:inset-0">
              {article.title}
            </Link>
          </Heading>
          <p className="mt-1 leading-relaxed text-ink-soft">{article.excerpt}</p>
        </div>
      </article>
    );
  }

  const isLead = variant === "lead";

  return (
    <article className={cn("group relative flex flex-col", className)}>
      {eyebrow ? <p className="eyebrow mb-4">{eyebrow}</p> : null}
      <Heading
        className={cn(
          "leading-[1.1] font-medium transition-colors group-hover:text-accent",
          isLead ? "text-4xl md:text-6xl" : "text-3xl",
        )}
      >
        <Link href={href} className="after:absolute after:inset-0">
          {article.title}
        </Link>
      </Heading>
      {article.subtitle && isLead ? (
        <p className="mt-4 font-display text-2xl leading-snug text-ink-soft italic">{article.subtitle}</p>
      ) : null}
      <p className={cn("mt-4 leading-relaxed text-ink-soft", isLead && "text-lg md:max-w-xl")}>
        {article.excerpt}
      </p>
      <ArticleMeta article={article} className="mt-5" />
    </article>
  );
}
