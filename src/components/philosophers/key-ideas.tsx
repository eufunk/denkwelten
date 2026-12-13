import type { KeyIdea } from "@/types";

import { toRoman } from "@/lib/format";

/** Nummerierte Liste zentraler Gedanken eines Philosophen. */
export function KeyIdeas({ ideas }: { ideas: KeyIdea[] }) {
  return (
    <ol className="space-y-10">
      {ideas.map((idea, index) => (
        <li key={idea.title} className="grid gap-2 sm:grid-cols-[3rem_1fr]">
          <span aria-hidden="true" className="font-display text-2xl text-accent">
            {toRoman(index + 1)}.
          </span>
          <div>
            <h3 className="text-2xl font-medium">{idea.title}</h3>
            <p className="mt-2 leading-relaxed text-ink-soft">{idea.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
