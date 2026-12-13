import Link from "next/link";

import { localizePath } from "@/i18n/paths";
import { getDictionary, getLocale } from "@/i18n/server";
import type { Philosopher, Quote } from "@/types";

import { QuoteSource } from "@/components/quotes/quote-source";
import { Container } from "@/components/ui/container";

interface HomeHeroProps {
  /** Philosophischer Leitsatz der Startseite. */
  motto: Quote;
  mottoAuthor?: Pick<Philosopher, "name" | "slug">;
}

export async function HomeHero({ motto, mottoAuthor }: HomeHeroProps) {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const t = dict.home;
  const nameTranslation = dict.site.nameTranslation;
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden">
      <Container className="grid items-center gap-16 pt-14 pb-20 md:pt-20 lg:grid-cols-[1.3fr_1fr] lg:gap-20 lg:pb-28">
        <div className="motion-safe:animate-rise">
          <p className="eyebrow mb-6">{t.eyebrow}</p>
          <h1 id="hero-title" className="text-6xl leading-[0.95] font-medium tracking-tight sm:text-7xl md:text-8xl">
            Denk<span className="text-accent italic">welten</span>
            {nameTranslation ? (
              <span className="mt-4 block font-display text-2xl tracking-normal text-ink-soft italic md:text-3xl">
                {nameTranslation}
              </span>
            ) : null}
          </h1>
          <p className="mt-8 max-w-xl text-xl leading-relaxed text-ink-soft md:text-[1.4rem]">
            {t.intro}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              href={localizePath(locale, "/gedanken")}
              className="inline-flex items-center rounded-full bg-ink px-6 py-3 text-sm font-semibold tracking-wide text-paper transition-colors hover:bg-accent hover:text-accent-ink"
            >
              {t.ctaPrimary}
            </Link>
            <Link href={localizePath(locale, "/philosophie")} className="link-quiet text-sm font-semibold tracking-wide text-ink">
              {t.ctaSecondary}
            </Link>
          </div>
        </div>

        {/* Leitsatz in einer Bogennische */}
        <figure className="relative mx-auto w-full max-w-sm motion-safe:animate-fade lg:max-w-none">
          <div className="relative flex min-h-[26rem] flex-col items-center justify-center rounded-t-full border border-line bg-paper-deep px-10 pt-28 pb-12 text-center">
            <div aria-hidden="true" className="absolute inset-3 rounded-t-full border border-line/70" />
            <p className="eyebrow relative mb-6">{t.motto}</p>
            <blockquote lang={motto.locale} className="relative font-display text-3xl leading-snug text-balance italic md:text-4xl">
              <p>{motto.text}</p>
            </blockquote>
            <figcaption className="relative mt-6 flex flex-col gap-1">
              {mottoAuthor ? <span className="font-semibold">{mottoAuthor.name}</span> : null}
              <QuoteSource quote={motto} />
            </figcaption>
          </div>
        </figure>
      </Container>
    </section>
  );
}
