import type { NextConfig } from "next";

/**
 * Next.js-Konfiguration für Denkwelten.
 *
 * - cacheComponents / partialPrefetching: aktuelles Rendering-Modell von Next.js 16
 *   (statische Shell + optionales Streaming). Die Inhalte sind derzeit vollständig
 *   statisch und werden zur Build-Zeit vorgerendert.
 * - Tailwind CSS v4 wird über den offiziellen Turbopack-Loader eingebunden
 *   (ersetzt die frühere postcss.config.mjs).
 */
const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
