import Link from "next/link";

import { Container } from "@/components/ui/container";
import { Ornament } from "@/components/ui/ornament";
import { getDictionary, getLocale } from "@/i18n/server";
import { getNavigation } from "@/lib/navigation";
import { siteConfig } from "@/lib/site";

export async function SiteFooter() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const items = getNavigation(locale, dict);

  return (
    <footer className="mt-32 border-t border-line bg-paper-deep/60">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
          <div className="max-w-md">
            <p className="font-display text-3xl font-semibold">
              {siteConfig.name}
              {dict.site.nameTranslation ? (
                <span className="ml-3 text-xl font-normal text-muted italic">{dict.site.nameTranslation}</span>
              ) : null}
            </p>
            <p className="mt-4 leading-relaxed text-ink-soft">{dict.footer.about}</p>
          </div>
          <nav aria-label={dict.nav.footerLabel}>
            <p className="eyebrow mb-4">{dict.footer.explore}</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-quiet text-ink-soft hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <Ornament className="my-12" />

        <div className="flex flex-col gap-2 text-sm text-muted sm:flex-row sm:justify-between">
          <p>
            © {siteConfig.name} · {dict.footer.since(siteConfig.since)}
          </p>
          <p>{dict.footer.note}</p>
        </div>
      </Container>
    </footer>
  );
}
