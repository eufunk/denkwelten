import type { PhilosopherWork } from "@/types";

/** Liste von Werken mit Jahresangabe. */
export function WorksList({ works }: { works: PhilosopherWork[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {works.map((work) => (
        <li key={work.title} className="flex items-baseline justify-between gap-4 py-3">
          <span>
            <span className="italic">{work.title}</span>
            {work.originalTitle ? <span className="text-sm text-muted"> ({work.originalTitle})</span> : null}
          </span>
          {work.year ? <span className="shrink-0 text-sm text-muted tabular-nums">{work.year}</span> : null}
        </li>
      ))}
    </ul>
  );
}
