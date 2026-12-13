import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name} – ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Standard-Vorschaubild für soziale Netzwerke. */
export default function OpenGraphImage() {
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
          {siteConfig.tagline}
        </div>
        <div style={{ fontSize: 150, lineHeight: 1, marginTop: 24, display: "flex" }}>
          Denk<span style={{ color: "#8a3d20", fontStyle: "italic" }}>welten</span>
        </div>
        <div style={{ width: 160, height: 2, background: "#9a7b3f", marginTop: 48 }} />
        <div style={{ fontSize: 34, marginTop: 40, color: "#463e35", maxWidth: 900 }}>
          Philosophie · Wissen · Erkenntnis
        </div>
      </div>
    ),
    size,
  );
}
