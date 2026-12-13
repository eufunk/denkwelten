import type { SourceReference } from "@/types";

import { formatSource } from "@/lib/format";

/** Liste der Quellen am Ende eines Artikels. */
export function ArticleSources({ sources }: { sources: SourceReference[] }) {
  if (sources.length === 0) return null;
  return (
    <section aria-labelledby="quellen" className="border-t border-line pt-8">
      <h2 id="quellen" className="eyebrow mb-4 font-serif">
        Quellen
      </h2>
      <ul className="space-y-2 text-sm leading-relaxed text-ink-soft">
        {sources.map((source) => (
          <li key={formatSource(source)}>{formatSource(source)}</li>
        ))}
      </ul>
    </section>
  );
}
