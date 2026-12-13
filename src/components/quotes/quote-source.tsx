import type { Quote } from "@/types";

import { getDictionary } from "@/i18n/server";
import { formatSource } from "@/lib/format";

/** Quellenangabe eines Zitats inkl. Hinweis zur Textfassung. */
export async function QuoteSource({ quote }: { quote: Quote }) {
  const dict = await getDictionary(quote.locale);
  return (
    <span className="text-sm leading-relaxed text-muted">
      <cite className="not-italic">{formatSource(quote.source)}</cite>
      <span aria-hidden="true"> · </span>
      <span>{dict.content.rendering[quote.rendering]}</span>
    </span>
  );
}
