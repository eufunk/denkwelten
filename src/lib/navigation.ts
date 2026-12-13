import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/de";
import { localizePath } from "@/i18n/paths";

import { mainNavigation, type NavigationItem } from "./site";

/** Hauptnavigation mit übersetzten Bezeichnungen und sprachpräfixierten Pfaden. */
export function getNavigation(locale: Locale, dict: Dictionary): NavigationItem[] {
  return mainNavigation.map(({ key, path }) => ({
    href: localizePath(locale, path),
    label: dict.nav.items[key].label,
    description: dict.nav.items[key].description,
  }));
}
