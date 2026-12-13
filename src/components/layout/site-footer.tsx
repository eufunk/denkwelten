import Link from "next/link";

import { Container } from "@/components/ui/container";
import { Ornament } from "@/components/ui/ornament";
import { mainNavigation, siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-32 border-t border-line bg-paper-deep/60">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
          <div className="max-w-md">
            <p className="font-display text-3xl font-semibold">{siteConfig.name}</p>
            <p className="mt-4 leading-relaxed text-ink-soft">
              Ein Ort zum Nachdenken: über die großen Fragen, die Menschen seit jeher bewegen – und über die
              Antworten, die sie darauf gefunden haben.
            </p>
          </div>
          <nav aria-label="Fußzeilennavigation">
            <p className="eyebrow mb-4">Entdecken</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {mainNavigation.map((item) => (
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
            © {siteConfig.name} · seit {siteConfig.since}
          </p>
          <p>Alle Zitate mit Quellenangabe. Redaktionelle Texte sind gekennzeichnet.</p>
        </div>
      </Container>
    </footer>
  );
}
