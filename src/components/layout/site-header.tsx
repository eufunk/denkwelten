import Link from "next/link";

import { LanguageSwitcher } from "@/components/navigation/language-switcher";
import { MainNav } from "@/components/navigation/main-nav";
import { MobileNav } from "@/components/navigation/mobile-nav";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Container } from "@/components/ui/container";
import { localizePath } from "@/i18n/paths";
import { getDictionary, getLocale } from "@/i18n/server";
import { getNavigation } from "@/lib/navigation";
import { siteConfig } from "@/lib/site";

export async function SiteHeader() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const items = getNavigation(locale, dict);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-md">
      <Container className="relative flex h-18 items-center justify-between gap-6">
        <Link
          href={localizePath(locale)}
          className="group flex items-baseline gap-3"
          aria-label={`${siteConfig.name} – ${dict.site.homeLabel}`}
        >
          <span className="font-display text-[1.7rem] leading-none font-semibold tracking-tight">
            {siteConfig.name}
          </span>
          <span className="eyebrow hidden whitespace-nowrap 2xl:inline">{dict.site.tagline}</span>
        </Link>

        <div className="flex items-center gap-2 lg:gap-6">
          <MainNav items={items} label={dict.nav.mainLabel} />
          <div className="flex items-center gap-1">
            <LanguageSwitcher locale={locale} label={dict.ui.languageLabel} className="hidden sm:flex" />
            <ThemeToggle labels={dict.ui.theme} />
          </div>
          <MobileNav
            items={items}
            labels={{ nav: dict.nav.mainLabel, open: dict.nav.menuOpen, close: dict.nav.menuClose }}
            languageSwitcher={<LanguageSwitcher locale={locale} label={dict.ui.languageLabel} />}
          />
        </div>
      </Container>
    </header>
  );
}
