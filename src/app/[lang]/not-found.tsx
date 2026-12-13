import Link from "next/link";

import { Container } from "@/components/ui/container";
import { Ornament } from "@/components/ui/ornament";
import { localizePath } from "@/i18n/paths";
import { getDictionary, getLocale } from "@/i18n/server";

export default async function NotFound() {
  const locale = await getLocale();
  const { notFound: t } = await getDictionary(locale);

  return (
    <Container size="narrow" className="py-28 text-center md:py-36">
      <p className="eyebrow mb-6">{t.eyebrow}</p>
      <h1 className="text-5xl leading-tight font-medium md:text-6xl">{t.title}</h1>
      <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">{t.text}</p>
      <Ornament className="mx-auto my-12 max-w-xs" />
      <nav aria-label={t.suggestions} className="flex flex-wrap justify-center gap-x-8 gap-y-3">
        <Link href={localizePath(locale)} className="link-quiet font-semibold text-accent">
          {t.home}
        </Link>
        <Link href={localizePath(locale, "/gedanken")} className="link-quiet font-semibold text-accent">
          {t.articles}
        </Link>
        <Link href={localizePath(locale, "/philosophie")} className="link-quiet font-semibold text-accent">
          {t.philosophy}
        </Link>
      </nav>
    </Container>
  );
}
