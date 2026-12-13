import { localizePath } from "@/i18n/paths";
import { getDictionary, getLocale } from "@/i18n/server";
import type { Category } from "@/types";

import { CategoryCard } from "@/components/philosophy/category-card";
import { EraTimeline } from "@/components/philosophy/era-timeline";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

interface CategoryShowcaseProps {
  eras: Category[];
  fields: Category[];
}

/** Epochen als Zeitleiste und Grundfragen als Raster. */
export async function CategoryShowcase({ eras, fields }: CategoryShowcaseProps) {
  const locale = await getLocale();
  const { home: t } = await getDictionary(locale);
  return (
    <Container as="section" aria-labelledby="themenwelten" className="py-16 md:py-20">
      <SectionHeading
        id="themenwelten"
        numeral={2}
        eyebrow={t.categories.eyebrow}
        title={t.categories.title}
        description={t.categories.description}
        action={{ href: localizePath(locale, "/philosophie"), label: t.categories.action }}
      />
      <EraTimeline eras={eras} />
      <h3 className="eyebrow mt-20 mb-8 font-serif">{t.categories.fieldsHeading}</h3>
      <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {fields.map((field) => (
          <li key={field.slug}>
            <CategoryCard category={field} />
          </li>
        ))}
      </ul>
    </Container>
  );
}
