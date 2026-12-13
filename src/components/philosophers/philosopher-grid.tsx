import type { Philosopher } from "@/types";

import { PhilosopherCard } from "./philosopher-card";

/** Raster aus Philosophenkarten. */
export function PhilosopherGrid({ philosophers }: { philosophers: Philosopher[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      {philosophers.map((philosopher) => (
        <li key={philosopher.slug}>
          <PhilosopherCard philosopher={philosopher} />
        </li>
      ))}
    </ul>
  );
}
