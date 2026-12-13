import Link from "next/link";

import { MainNav } from "@/components/navigation/main-nav";
import { MobileNav } from "@/components/navigation/mobile-nav";
import { Container } from "@/components/ui/container";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { mainNavigation, siteConfig } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-md">
      <Container className="relative flex h-18 items-center justify-between gap-6">
        <Link href="/" className="group flex items-baseline gap-3" aria-label={`${siteConfig.name} – Startseite`}>
          <span className="font-display text-[1.7rem] leading-none font-semibold tracking-tight">
            {siteConfig.name}
          </span>
          <span className="eyebrow hidden xl:inline">{siteConfig.tagline}</span>
        </Link>

        <div className="flex items-center gap-2 lg:gap-6">
          <MainNav items={mainNavigation} />
          <ThemeToggle />
          <MobileNav items={mainNavigation} />
        </div>
      </Container>
    </header>
  );
}
