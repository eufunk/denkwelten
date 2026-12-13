import type { Quote } from "@/types";

import { formatSource } from "@/lib/format";

const renderingLabels: Record<Quote["rendering"], string> = {
  original: "Originalwortlaut",
  editorial: "Redaktionelle Übersetzung",
};

/** Quellenangabe eines Zitats inkl. Hinweis zur Textfassung. */
export function QuoteSource({ quote }: { quote: Quote }) {
  return (
    <span className="text-sm leading-relaxed text-muted">
      <cite className="not-italic">{formatSource(quote.source)}</cite>
      <span aria-hidden="true"> · </span>
      <span>{renderingLabels[quote.rendering]}</span>
    </span>
  );
}
