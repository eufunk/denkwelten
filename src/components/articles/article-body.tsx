import type { ArticleBlock } from "@/types";

import { cn } from "@/lib/cn";
import { formatSource } from "@/lib/format";

/**
 * Rendert die strukturierten Inhaltsblöcke eines Artikels.
 * Neue Blocktypen werden in `src/types/article.ts` definiert und hier ergänzt.
 */
export function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  const firstParagraph = blocks.findIndex((block) => block.type === "paragraph");

  return (
    <div className="measure mx-auto text-[1.15rem] leading-[1.8] text-ink md:text-[1.2rem]">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return (
              <p key={index} className={cn("mt-6 first:mt-0", index === firstParagraph && "dropcap")}>
                {block.text}
              </p>
            );
          case "heading":
            return (
              <h2 key={index} className="mt-14 mb-2 text-3xl leading-tight font-medium md:text-4xl">
                {block.text}
              </h2>
            );
          case "quote":
            return (
              <figure key={index} className="my-12 border-l-2 border-accent pl-6 md:-mx-8 md:pl-8">
                <blockquote className="font-display text-2xl leading-snug italic md:text-3xl">
                  <p>{block.text}</p>
                </blockquote>
                <figcaption className="mt-4 text-sm text-muted">
                  — {block.attribution}
                  {block.source ? (
                    <>
                      , <cite className="not-italic">{formatSource(block.source, { withAuthor: false })}</cite>
                    </>
                  ) : null}
                </figcaption>
              </figure>
            );
          case "list":
            return (
              <ul key={index} className="mt-6 space-y-3">
                {block.items.map((item) => (
                  <li key={item} className="relative pl-8 before:absolute before:left-0 before:text-gold before:content-['—']">
                    {item}
                  </li>
                ))}
              </ul>
            );
        }
      })}
    </div>
  );
}
