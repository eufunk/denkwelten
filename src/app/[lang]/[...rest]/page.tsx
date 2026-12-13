import { notFound } from "next/navigation";

/**
 * Fängt alle unbekannten Pfade innerhalb einer Sprache ab, damit die
 * sprachspezifische `not-found.tsx` samt Layout angezeigt wird statt der
 * Standard-404-Seite von Next.js.
 */
export default function CatchAll() {
  notFound();
}
