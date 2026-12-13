import { localizePath } from "@/i18n/paths";
import { getDictionary, getLocale } from "@/i18n/server";
import type { Philosopher } from "@/types";

import { PhilosopherCard } from "@/components/philosophers/philosopher-card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export async function FeaturedPhilosophers({ philosophers }: { philosophers: Philosopher[] }) {
  const locale = await getLocale();
  const { home: t } = await getDictionary(locale);
  return (
    <Container as="section" aria-labelledby="philosophen" className="py-16 md:py-20">
      <SectionHeading
        id="philosophen"
        numeral={3}
        eyebrow={t.philosophers.eyebrow}
        title={t.philosophers.title}
        description={t.philosophers.description}
        action={{ href: localizePath(locale, "/philosophen"), label: t.philosophers.action }}
      />
      <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {philosophers.map((philosopher) => (
          <li key={philosopher.slug}>
            <PhilosopherCard philosopher={philosopher} />
          </li>
        ))}
      </ul>
    </Container>
  );
}
