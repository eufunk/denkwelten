"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { LOCALE_COOKIE, localeNames, locales, type Locale } from "@/i18n/config";
import { switchLocalePath } from "@/i18n/paths";
import { cn } from "@/lib/cn";

interface LanguageSwitcherProps {
  locale: Locale;
  label: string;
  className?: string;
}

/** Ein Jahr in Sekunden. */
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${COOKIE_MAX_AGE}; samesite=lax`;
}

/**
 * Wechselt zwischen den Sprachfassungen derselben Seite.
 * Die Wahl wird in einem Cookie gespeichert, damit `src/proxy.ts` Aufrufe
 * ohne Sprachpräfix künftig in diese Sprache weiterleitet.
 */
export function LanguageSwitcher({ locale, label, className }: LanguageSwitcherProps) {
  const pathname = usePathname();

  return (
    <nav aria-label={label} className={cn("flex items-center", className)}>
      <ul className="flex items-center gap-1 text-sm">
        {locales.map((target, index) => {
          const isCurrent = target === locale;
          return (
            <li key={target} className="flex items-center gap-1">
              {index > 0 ? (
                <span aria-hidden="true" className="text-line">
                  ·
                </span>
              ) : null}
              <Link
                href={switchLocalePath(pathname, target)}
                hrefLang={target}
                lang={target}
                title={localeNames[target]}
                aria-current={isCurrent ? "true" : undefined}
                onClick={() => rememberLocale(target)}
                className={cn(
                  "rounded-full px-2 py-1 font-semibold tracking-[0.12em] uppercase transition-colors",
                  isCurrent ? "text-accent" : "text-muted hover:bg-paper-deep hover:text-ink",
                )}
              >
                <span aria-hidden="true">{target}</span>
                <span className="sr-only">{localeNames[target]}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
