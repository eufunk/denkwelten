import { notFound } from "next/navigation";
import { lang } from "next/root-params";

import { isLocale, type Locale } from "./config";
import type { Dictionary } from "./dictionaries/de";

/**
 * Serverseitiger Zugriff auf die aktuelle Sprache.
 *
 * Die Sprache ist der Root-Parameter `[lang]`. Über `next/root-params` können
 * Server Components sie direkt lesen, ohne dass sie durch alle Ebenen
 * weitergereicht werden muss. In Client Components nicht verwendbar.
 */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!isLocale(value)) notFound();
  return value;
}

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  de: () => import("./dictionaries/de").then((module) => module.de),
  en: () => import("./dictionaries/en").then((module) => module.en),
  ru: () => import("./dictionaries/ru").then((module) => module.ru),
};

/** Wörterbuch der aktuellen oder einer angegebenen Sprache. */
export async function getDictionary(locale?: Locale): Promise<Dictionary> {
  return dictionaries[locale ?? (await getLocale())]();
}
