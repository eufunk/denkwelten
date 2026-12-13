import { isLocale, type Locale } from "./config";

/**
 * Pfad mit Sprachpräfix: `localizePath("en", "/zitate")` → `/en/zitate`.
 * Alle internen Links laufen über diese Funktion.
 */
export function localizePath(locale: Locale, path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? `/${locale}` : `/${locale}${normalized}`;
}

/** Ersetzt das Sprachpräfix eines Pfads: `/de/zitate` → `/ru/zitate`. */
export function switchLocalePath(pathname: string, locale: Locale): string {
  const segments = pathname.split("/");
  if (segments[1] && isLocale(segments[1])) {
    segments[1] = locale;
    return segments.join("/");
  }
  return localizePath(locale, pathname);
}
