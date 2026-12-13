import type { Philosopher } from "@/types";

import { cn } from "@/lib/cn";

const GREEK = /\p{Script=Greek}/u;

/** Monogramm: griechischer Anfangsbuchstabe bei antiken Denkern, sonst Initiale des Nachnamens. */
function monogram(philosopher: Pick<Philosopher, "name" | "fullName">): string {
  if (philosopher.fullName && GREEK.test(philosopher.fullName)) return philosopher.fullName.charAt(0);
  const parts = philosopher.name.split(" ");
  return parts[parts.length - 1].charAt(0);
}

interface PhilosopherPortraitProps {
  philosopher: Pick<Philosopher, "name" | "fullName">;
  size?: "md" | "lg";
  className?: string;
}

/**
 * Typografisches „Porträt“ in Form einer Bogennische – angelehnt an antike Architektur.
 * Ersetzt Bilder, solange keine lizenzierten Porträts vorliegen.
 */
export function PhilosopherPortrait({ philosopher, size = "md", className }: PhilosopherPortraitProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex aspect-[3/4] items-center justify-center overflow-hidden rounded-t-full border border-line bg-paper-deep",
        className,
      )}
    >
      <div className="absolute inset-2.5 rounded-t-full border border-line/70" />
      <span
        className={cn(
          "relative font-display leading-none text-accent transition-transform duration-700 group-hover:scale-105",
          size === "lg" ? "text-[9rem]" : "text-7xl",
        )}
      >
        {monogram(philosopher)}
      </span>
    </div>
  );
}
