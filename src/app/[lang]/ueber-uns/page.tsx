import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { Ornament } from "@/components/ui/ornament";
import { localizePath } from "@/i18n/paths";
import { getDictionary, getLocale } from "@/i18n/server";
import { toRoman } from "@/lib/format";
import { createPageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { aboutPage: t } = await getDictionary(locale);
  return createPageMetadata({ locale, title: t.title, description: t.description, path: "/ueber-uns" });
}

export default async function AboutPage() {
  const locale = await getLocale();
  const { aboutPage: t } = await getDictionary(locale);

  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.heading} lead={<p>{t.lead}</p>} />

      <Container className="grid gap-16 lg:grid-cols-[1fr_1fr] lg:gap-24">
        <section aria-labelledby="idee" className="space-y-5 text-lg leading-relaxed">
          <h2 id="idee" className="mb-6 text-4xl font-medium">
            {t.idea.title}
          </h2>
          {t.idea.paragraphs.map((paragraph, index) => (
            <p key={paragraph} className={index === 0 ? "dropcap" : undefined}>
              {paragraph}
            </p>
          ))}
        </section>

        <section aria-labelledby="ziele" className="space-y-5 text-lg leading-relaxed">
          <h2 id="ziele" className="mb-6 text-4xl font-medium">
            {t.goals.title}
          </h2>
          <ul className="space-y-4">
            {t.goals.items.map((goal) => (
              <li key={goal} className="border-t border-line pt-4">
                {goal}
              </li>
            ))}
          </ul>
        </section>
      </Container>

      <Ornament className="mx-auto my-24 max-w-md px-6" />

      <Container as="section" aria-labelledby="grundsaetze">
        <h2 id="grundsaetze" className="mb-14 text-center text-4xl font-medium md:text-5xl">
          {t.principles.title}
        </h2>
        <ol className="grid gap-x-12 gap-y-12 md:grid-cols-2">
          {t.principles.items.map((principle, index) => (
            <li key={principle.title} className="grid grid-cols-[3rem_1fr] gap-2 border-t border-line pt-6">
              <span aria-hidden="true" className="font-display text-2xl text-accent">
                {toRoman(index + 1)}.
              </span>
              <div>
                <h3 className="text-2xl font-medium">{principle.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{principle.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>

      <Container size="narrow" as="section" aria-labelledby="ausblick" className="mt-24 text-center">
        <h2 id="ausblick" className="text-4xl font-medium">
          {t.outlook.title}
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-ink-soft">{t.outlook.text}</p>
        <div className="mt-8">
          <ArrowLink href={localizePath(locale, "/gedanken")}>{t.outlook.action}</ArrowLink>
        </div>
      </Container>
    </>
  );
}
