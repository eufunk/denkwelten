import { NextResponse, type NextRequest } from "next/server";

import { LOCALE_COOKIE, defaultLocale, isLocale, type Locale } from "@/i18n/config";

/**
 * Leitet Aufrufe ohne Sprachpräfix auf eine Sprachfassung um:
 * `/zitate` → `/ru/zitate`.
 *
 * Reihenfolge: 1. gespeicherte Wahl (Cookie aus dem Sprachumschalter),
 * 2. Browsersprache (`Accept-Language`), 3. Standardsprache Deutsch.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const firstSegment = pathname.split("/")[1] ?? "";
  if (isLocale(firstSegment)) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

function preferredLocale(request: NextRequest): Locale {
  const stored = request.cookies.get(LOCALE_COOKIE)?.value;
  if (stored && isLocale(stored)) return stored;
  return fromAcceptLanguage(request.headers.get("accept-language")) ?? defaultLocale;
}

/** Wählt die am höchsten gewichtete unterstützte Sprache, z. B. aus „ru-RU,ru;q=0.9,en;q=0.8“. */
function fromAcceptLanguage(header: string | null): Locale | undefined {
  if (!header) return undefined;
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((param) => param.trim().startsWith("q="));
      return { language: tag.toLowerCase().split("-")[0], weight: q ? Number(q.trim().slice(2)) : 1 };
    })
    .filter(({ weight }) => weight > 0)
    .sort((a, b) => b.weight - a.weight);
  return ranked.map(({ language }) => language).find((language): language is Locale => isLocale(language));
}

export const config = {
  // Nicht für interne Pfade, API-Routen und Dateien mit Endung (sitemap.xml, robots.txt, icon.svg …).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
