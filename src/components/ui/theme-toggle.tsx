"use client";

import { useTheme } from "@/hooks/use-theme";

interface ThemeToggleProps {
  labels: { toggle: string; toLight: string; toDark: string };
}

/**
 * Umschalter zwischen heller und dunkler Darstellung.
 * Das Symbol wird per CSS gewählt, damit Server- und Client-HTML übereinstimmen.
 */
export function ThemeToggle({ labels }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const label = theme === undefined ? labels.toggle : theme === "dark" ? labels.toLight : labels.toDark;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="inline-flex size-10 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-paper-deep hover:text-ink"
    >
      {/* Mond – sichtbar in heller Darstellung */}
      <svg className="size-[18px] dark:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" strokeLinejoin="round" />
      </svg>
      {/* Sonne – sichtbar in dunkler Darstellung */}
      <svg className="hidden size-[18px] dark:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" strokeLinecap="round" />
      </svg>
    </button>
  );
}
