import { ImageResponse } from "next/og";

import { defaultLocale, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/server";
import { siteConfig } from "@/lib/site";

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Standard-Vorschaubild für soziale Netzwerke, je Sprache.
 * Die Standardschrift von ImageResponse enthält keine kyrillischen Glyphen,
 * daher weichen die Texte für Russisch auf Englisch aus.
 *
 * Bildrouten sind Route Handler: `next/root-params` ist dort (noch) nicht
 * verfügbar, deshalb wird die Sprache aus `params` gelesen.
 */
export default async function OpenGraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : defaultLocale;
  const dict = await getDictionary(locale === "ru" ? "en" : locale);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 96px",
          background: "#f6f1e7",
          color: "#1e1a15",
          fontFamily: "serif",
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 8, textTransform: "uppercase", color: "#6b6054" }}>
          {dict.site.tagline}
        </div>
        <div style={{ fontSize: 150, lineHeight: 1, marginTop: 24, display: "flex" }}>
          Denk<span style={{ color: "#8a3d20", fontStyle: "italic" }}>welten</span>
        </div>
        {dict.site.nameTranslation ? (
          <div style={{ fontSize: 48, marginTop: 16, color: "#463e35", fontStyle: "italic" }}>
            {dict.site.nameTranslation}
          </div>
        ) : null}
        <div style={{ width: 160, height: 2, background: "#9a7b3f", marginTop: 48 }} />
        <div style={{ fontSize: 34, marginTop: 40, color: "#463e35", maxWidth: 900 }}>
          {dict.home.eyebrow}
        </div>
      </div>
    ),
    size,
  );
}
