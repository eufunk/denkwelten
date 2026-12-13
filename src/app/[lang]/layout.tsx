import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Source_Serif_4 } from "next/font/google";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SkipLink } from "@/components/layout/skip-link";
import { locales, openGraphLocales } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/server";
import { languageAlternates } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";
import { themeInitScript } from "@/lib/theme";

import "../globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  style: ["normal", "italic"],
  variable: "--font-source-serif",
  display: "swap",
});

/** Alle Sprachen werden statisch vorgerendert. */
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: dict.site.nameTranslation
        ? `${siteConfig.name} – ${dict.site.nameTranslation}`
        : `${siteConfig.name} – ${dict.site.tagline}`,
      template: `%s · ${siteConfig.name}`,
    },
    description: dict.site.description,
    applicationName: siteConfig.name,
    alternates: { canonical: `/${locale}`, languages: languageAlternates("/") },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: openGraphLocales[locale],
      url: `/${locale}`,
    },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f1e7" },
    { media: "(prefers-color-scheme: dark)", color: "#14120f" },
  ],
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();
  const dict = await getDictionary(locale);

  return (
    <html
      lang={locale}
      data-theme="light"
      className={`${cormorant.variable} ${sourceSerif.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Setzt das Theme vor dem ersten Rendern (verhindert Aufblitzen). */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <SkipLink label={dict.ui.skipLink} />
        <SiteHeader />
        <main id="inhalt" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
