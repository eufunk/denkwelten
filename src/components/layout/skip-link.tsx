/** Ermöglicht Tastatur- und Screenreader-Nutzern, direkt zum Inhalt zu springen. */
export function SkipLink({ label }: { label: string }) {
  return (
    <a
      href="#inhalt"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
    >
      {label}
    </a>
  );
}
