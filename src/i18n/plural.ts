import { intlLocales, type Locale } from "./config";

/** Pluralformen nach CLDR. Russisch nutzt `one`, `few` und `many`. */
export type PluralForms = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };

const rules = new Map<Locale, Intl.PluralRules>();

/** Wählt die passende Pluralform, z. B. `plural("ru", 3, {one: "философ", few: "философа", many: "философов", other: "философа"})`. */
export function plural(locale: Locale, count: number, forms: PluralForms): string {
  let rule = rules.get(locale);
  if (!rule) {
    rule = new Intl.PluralRules(intlLocales[locale]);
    rules.set(locale, rule);
  }
  return `${count} ${forms[rule.select(count)] ?? forms.other}`;
}
