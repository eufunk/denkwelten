import Link from "next/link";

import type { Category } from "@/types";

import { getDictionary } from "@/i18n/server";
import { localizePath } from "@/i18n/paths";
import { cn } from "@/lib/cn";

interface CategoryCardProps {
  category: Category;
  /** Zusatzzeile, z. B. „3 Philosophen · 2 Beiträge“. */
  meta?: string;
  className?: string;
}

/** Karte eines Themenbereichs mit Leitfrage. */
export async function CategoryCard({ category, meta, className }: CategoryCardProps) {
  const dict = await getDictionary(category.locale);
  return (
    <article className={cn("group relative flex h-full flex-col border-t border-line pt-6", className)}>
      <p className="eyebrow mb-3">{category.kind === "era" ? (category.period ?? dict.content.era) : dict.content.field}</p>
      <h3 className="text-3xl leading-tight font-medium transition-colors group-hover:text-accent">
        <Link href={localizePath(category.locale, `/philosophie/${category.slug}`)} className="after:absolute after:inset-0">
          {category.title}
        </Link>
      </h3>
      <p className="mt-3 font-display text-xl leading-snug text-ink-soft italic">{category.guidingQuestion}</p>
      <p className="mt-3 text-sm leading-relaxed text-muted">{category.summary}</p>
      {meta ? <p className="mt-4 text-xs tracking-wide text-accent">{meta}</p> : null}
    </article>
  );
}
