# Projektstruktur

Dieses Dokument beschreibt jeden Ordner und jede wichtige Datei von Denkwelten. Es legt außerdem fest, **was wohin gehört**, damit keine doppelten Zuständigkeiten entstehen.

> Die Architektur dahinter (Datenfluss, Rendering, Erweiterbarkeit) beschreibt [ARCHITECTURE.md](ARCHITECTURE.md).

---

## Grundprinzip: vier Schichten

| Schicht           | Ordner                   | Frage, die sie beantwortet               | Darf importieren aus            |
| ----------------- | ------------------------ | ---------------------------------------- | ------------------------------- |
| Inhalt            | `src/content/`           | *Was* wird veröffentlicht?               | `types/`                        |
| Datenzugriff      | `src/data/`              | *Wie* kommen Inhalte zur Seite?          | `content/`, `types/`            |
| Seiten            | `src/app/`               | *Welche* Inhalte erscheinen *wo*?        | `data/`, `components/`, `lib/`  |
| Darstellung       | `src/components/`        | *Wie* sieht ein Inhalt aus?              | `components/`, `lib/`, `hooks/`, `types/` |

Querschnitt: `src/types/` (Datenmodell), `src/lib/` (reine Hilfsfunktionen und Konfiguration), `src/hooks/` (Client-Logik).

**Regeln:**

- Komponenten importieren **nie** aus `content/` oder `data/`. Sie erhalten Daten ausschließlich über Props.
- Nur `data/` liest aus `content/`.
- `lib/` enthält keine React-Komponenten. `components/` enthält keine allgemeinen Hilfsfunktionen.
- Texte für Inhalte (Biografien, Essays, Zitate) stehen nur in `content/`. Seitentexte wie Einleitungen und die „Über uns“-Seite stehen in der jeweiligen Seite unter `app/`.

---

## Wurzelverzeichnis

| Datei                | Zweck                                                                                                             |
| -------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `package.json`       | Abhängigkeiten und Skripte (`dev`, `build`, `start`, `lint`, `typecheck`, `check`).                              |
| `package-lock.json`  | Exakt aufgelöste Versionen. Wird eingecheckt.                                                                     |
| `next.config.ts`     | Next.js-Konfiguration: Cache Components, Partial Prefetching, Tailwind-Loader für Turbopack.                     |
| `tsconfig.json`      | TypeScript (strict). Pfad-Alias `@/*` → `src/*`.                                                                  |
| `eslint.config.mjs`  | ESLint Flat Config mit `eslint-config-next` (Core Web Vitals und TypeScript-Regeln).                             |
| `.env.example`       | Vorlage für Umgebungsvariablen (`NEXT_PUBLIC_SITE_URL` sowie auskommentierte Platzhalter für spätere Dienste).   |
| `.gitignore`         | Schließt Build-Artefakte, `node_modules`, `.env*` (außer `.env.example`) und generierte Typen aus.               |
| `README.md`          | Einstieg: Installation, Skripte und Anleitungen zum Hinzufügen von Inhalten.                                     |
| `next-env.d.ts`      | Wird von Next.js generiert und nicht eingecheckt.                                                                |

> **Abweichung von der ursprünglichen Planung:** Eine `postcss.config.mjs` gibt es nicht. Next.js 16 bindet Tailwind CSS 4 offiziell über den Loader `@tailwindcss/turbopack` in `next.config.ts` ein, und eine zusätzliche PostCSS-Konfiguration wäre überflüssig. Wer später mit Webpack baut, ersetzt den Loader durch `@tailwindcss/postcss` und legt die PostCSS-Datei an.

---

## `public/`: statische Dateien

Alles in `public/` wird unverändert unter der Wurzel-URL ausgeliefert.

| Ordner                        | Inhalt                                                                                                           |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `public/images/philosophers/` | Porträts der Philosophen, Dateiname gleich dem Slug (z. B. `immanuel-kant.jpg`). Nur gemeinfreie oder lizenzierte Bilder. Solange keine Bilder vorliegen, zeigt `PhilosopherPortrait` ein typografisches Monogramm. |
| `public/images/articles/`     | Titelbilder und Abbildungen zu Artikeln, Dateiname gleich dem Artikel-Slug.                                      |
| `public/images/general/`      | Allgemeine Bilder der Website (z. B. für „Über uns“).                                                            |
| `public/icons/`               | Zusätzliche Icons, etwa für ein späteres Web-App-Manifest. Das Favicon liegt als `src/app/icon.svg` (Next.js-Konvention). |
| `public/fonts/`               | Für lokal eingebundene Schriften (`next/font/local`). Derzeit leer, weil `next/font/google` die Schriften beim Build lädt und selbst ausliefert. |

Die `.gitkeep`-Dateien halten die leeren Ordner im Repository.

---

## `src/app/`: Routing, Seiten, Metadaten

Jeder Ordner mit einer `page.tsx` ist eine Route. Dynamische Segmente stehen in eckigen Klammern.

| Datei / Ordner                     | Route / Zweck                                                                                                   |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `layout.tsx`                       | Root-Layout: `<html lang="de">`, Schriften, Theme-Skript, Skip-Link, Header, `<main>` und Footer. Setzt globale Metadaten (Titel-Template, `metadataBase`, Open Graph) und den Viewport. |
| `globals.css`                      | Designsystem: Farb-Tokens (hell/dunkel), Schriftzuordnung, Animationen, Basisstile und typografische Utilities (`eyebrow`, `measure`, `dropcap`, `link-quiet`). |
| `page.tsx`                         | `/`, Startseite: Leitsatz, ausgewählte Artikel, Themenwelten, Porträts, Zitate, aktuelle Beiträge, JSON-LD `WebSite`. |
| `philosophie/page.tsx`             | `/philosophie`: Epochen und Disziplinen mit der Anzahl zugeordneter Inhalte.                                    |
| `philosophie/[slug]/page.tsx`      | `/philosophie/antike` usw.: Einführung, zugeordnete Philosophen, Beiträge und Zitate, verwandte Bereiche.       |
| `philosophen/page.tsx`             | `/philosophen`: alle Porträts in chronologischer Reihenfolge.                                                   |
| `philosophen/[slug]/page.tsx`      | `/philosophen/platon` usw.: Steckbrief, Leben, zentrale Gedanken, Werke, Zitate, Beiträge, JSON-LD `Person`.   |
| `gedanken/page.tsx`                | `/gedanken`: alle Artikel, Kategorien mit Anzahl, Schlagwörter.                                                 |
| `gedanken/[slug]/page.tsx`         | `/gedanken/sisyphos-gluecklich` usw.: Artikelansicht, Quellen, verwandte Artikel, JSON-LD `Article`.            |
| `zitate/page.tsx`                  | `/zitate`: Zitate nach Philosoph gruppiert, mit Sprungnavigation.                                               |
| `ueber-uns/page.tsx`               | `/ueber-uns`: Idee, Ziele, Grundsätze.                                                                          |
| `not-found.tsx`                    | 404-Seite.                                                                                                      |
| `sitemap.ts`                       | `/sitemap.xml`, wird aus allen Inhalten erzeugt.                                                                |
| `robots.ts`                        | `/robots.txt` mit Verweis auf die Sitemap.                                                                      |
| `opengraph-image.tsx`              | Standard-Vorschaubild (1200 × 630) für soziale Netzwerke.                                                       |
| `icon.svg`                         | Favicon.                                                                                                        |

Dynamische Seiten exportieren:

- `generateStaticParams()`: alle bekannten Slugs. Diese Seiten werden beim Build vorgerendert.
- `generateMetadata()`: Titel, Beschreibung, Canonical und Open Graph über `createPageMetadata()`.

---

## `src/components/`: Darstellung

Die Komponenten sind nach **fachlichem Bereich** gruppiert, nicht nach technischem Typ. Dateinamen in kebab-case, Komponentennamen in PascalCase, ein Hauptexport pro Datei.

### `layout/`: Seitengerüst

| Datei              | Komponente     | Zweck                                                         |
| ------------------ | -------------- | ------------------------------------------------------------- |
| `site-header.tsx`  | `SiteHeader`   | Fixierter Kopfbereich mit Wortmarke, Navigation, Theme-Schalter. |
| `site-footer.tsx`  | `SiteFooter`   | Fußbereich mit Kurzbeschreibung und Navigation.               |
| `page-header.tsx`  | `PageHeader`   | Einleitender Kopf einer Unterseite (Überzeile, Titel, Lead, Breadcrumbs). |
| `skip-link.tsx`    | `SkipLink`     | „Zum Inhalt springen“ für Tastatur und Screenreader.           |

### `navigation/`: Navigation

| Datei             | Komponente  | Zweck                                                              |
| ----------------- | ----------- | ------------------------------------------------------------------ |
| `main-nav.tsx`    | `MainNav`   | Horizontale Navigation ab der Breite `lg`.                         |
| `mobile-nav.tsx`  | `MobileNav` | Ausklappmenü für kleinere Bildschirme (Client, Escape schließt).   |
| `nav-link.tsx`    | `NavLink`   | Link mit `aria-current="page"` für die aktive Seite (Client).       |

Die Navigationspunkte selbst stehen in `src/lib/site.ts`.

### `home/`: Abschnitte der Startseite

`home-hero.tsx`, `featured-articles.tsx`, `category-showcase.tsx`, `featured-philosophers.tsx`, `quote-highlights.tsx`, `latest-articles.tsx`: jeweils ein Abschnitt. Sie sind rein darstellend, die Daten lädt `app/page.tsx`.

### `philosophy/`: Themenbereiche

| Datei                | Komponente     | Zweck                                         |
| -------------------- | -------------- | --------------------------------------------- |
| `category-card.tsx`  | `CategoryCard` | Karte mit Leitfrage und Kurzbeschreibung.     |
| `era-timeline.tsx`   | `EraTimeline`  | Epochen als Zeitleiste (horizontal/vertikal). |

### `philosophers/`: Philosophen

| Datei                       | Komponente           | Zweck                                                 |
| --------------------------- | -------------------- | ----------------------------------------------------- |
| `philosopher-card.tsx`      | `PhilosopherCard`    | Vorschaukarte.                                        |
| `philosopher-grid.tsx`      | `PhilosopherGrid`    | Raster aus Karten.                                    |
| `philosopher-portrait.tsx`  | `PhilosopherPortrait`| Bogennische mit Monogramm (Platzhalter für Porträts). |
| `key-ideas.tsx`             | `KeyIdeas`           | Nummerierte zentrale Gedanken.                        |
| `works-list.tsx`            | `WorksList`          | Werkliste mit Jahresangaben.                          |

### `articles/`: Artikel

| Datei                  | Komponente       | Zweck                                                        |
| ---------------------- | ---------------- | ------------------------------------------------------------ |
| `article-card.tsx`     | `ArticleCard`    | Vorschau in den Varianten `lead`, `default`, `compact`.      |
| `article-body.tsx`     | `ArticleBody`    | Rendert die Inhaltsblöcke (`paragraph`, `heading`, `quote`, `list`). |
| `article-meta.tsx`     | `ArticleMeta`    | Datum und Lesezeit.                                          |
| `article-sources.tsx`  | `ArticleSources` | Quellenliste.                                                |

### `quotes/`: Zitate

| Datei                 | Komponente      | Zweck                                                         |
| --------------------- | --------------- | ------------------------------------------------------------- |
| `quote-card.tsx`      | `QuoteCard`     | Zitat mit Original, Quelle, Hinweis. Trägt `data-philosopher` und `data-categories` für eine spätere Filterung. |
| `featured-quote.tsx`  | `FeaturedQuote` | Großformatiges Zitat.                                         |
| `quote-source.tsx`    | `QuoteSource`   | Quellenangabe und Art der Textfassung.                        |

### `ui/`: allgemeine Bausteine ohne Fachbezug

`container.tsx` (Inhaltsbreite), `section-heading.tsx` (Abschnittskopf mit römischer Ziffer), `arrow-link.tsx`, `tag.tsx`, `ornament.tsx` (Mäander-Trennlinie), `breadcrumbs.tsx`, `json-ld.tsx` (strukturierte Daten), `editorial-note.tsx` (Kennzeichnung redaktioneller Texte), `theme-toggle.tsx` (Hell/Dunkel).

**Faustregel:** Braucht eine Komponente einen Inhaltstyp wie `Article` oder `Quote`, gehört sie in den Fachordner. Sonst gehört sie nach `ui/`.

---

## `src/content/`: redaktionelle Inhalte

Inhalte sind typisierte TypeScript-Objekte. Daraus ergeben sich Typprüfung, Autovervollständigung und keine Laufzeit-Parser. Jeder Unterordner hat eine `index.ts`, die alle Einträge registriert.

| Ordner          | Inhalt                                                                                                   |
| --------------- | -------------------------------------------------------------------------------------------------------- |
| `philosophers/` | Eine Datei pro Philosoph (`sokrates.ts`, `platon.ts`, `aristoteles.ts`, `kant.ts`, `nietzsche.ts`, `camus.ts`). |
| `articles/`     | Eine Datei pro Artikel, Dateiname gleich dem Slug.                                                       |
| `quotes/`       | Zitate gruppiert nach Philosoph oder Epoche (`antike.ts`, `kant.ts`, `nietzsche.ts`, `camus.ts`).        |
| `categories/`   | Alle Themenbereiche in `index.ts`: Epochen (`kind: "era"`) und Disziplinen (`kind: "field"`).            |

Querverweise laufen immer über **Slugs** (z. B. `philosopher: "immanuel-kant"`, `categories: ["ethik"]`). Das entspricht Fremdschlüsseln in einer Datenbank oder Referenzen in einem CMS.

---

## `src/data/`: Datenzugriffsschicht

| Datei              | Wichtige Funktionen                                                                                          |
| ------------------ | ------------------------------------------------------------------------------------------------------------ |
| `articles.ts`      | `getArticles`, `getArticleBySlug`, `getFeaturedArticles`, `getLatestArticles`, `getArticlesByCategory`, `getArticlesByPhilosopher`, `getRelatedArticles`, `getArticleTags` |
| `philosophers.ts`  | `getPhilosophers`, `getPhilosopherBySlug`, `getFeaturedPhilosophers`, `getPhilosophersBySlugs`, `getPhilosophersByCategory`, `getPhilosopherLinkMap` |
| `quotes.ts`        | `getQuotes({ philosopher?, category? })`, `getFeaturedQuotes`, `getQuoteById`                                |
| `categories.ts`    | `getCategories(kind?)`, `getCategoryBySlug`, `getCategoriesBySlugs`, `getCategoryTitleMap`                   |

Alle Funktionen sind `async`, obwohl sie derzeit synchron lokale Daten lesen. So bleibt ihre Signatur gleich, wenn später eine Datenbank oder ein CMS dahintersteht. Sortierung und Filterung finden **hier** statt, nicht in Seiten oder Komponenten.

---

## `src/lib/`: Hilfsfunktionen und Konfiguration

| Datei                 | Zweck                                                                                      |
| --------------------- | ------------------------------------------------------------------------------------------ |
| `site.ts`             | `siteConfig` (Name, URL, Beschreibung, Sprache), `mainNavigation`, `absoluteUrl()`.         |
| `metadata.ts`         | `createPageMetadata()`: einheitliche Metadaten pro Seite.                                  |
| `structured-data.ts`  | JSON-LD-Builder: `websiteJsonLd`, `articleJsonLd`, `philosopherJsonLd`, `breadcrumbJsonLd`. |
| `format.ts`           | `formatDate`, `formatLifespan`, `formatSource`, `readingTime`, `toRoman`, `pluralize`.     |
| `theme.ts`            | Theme-Typ, Speicherschlüssel und Inline-Skript gegen das Aufblitzen des falschen Themes.    |
| `cn.ts`               | Fügt CSS-Klassen zusammen.                                                                 |

## `src/types/`: Datenmodell

`common.ts` (Locale, Slug, Quellenangabe, redaktionelle Kennzeichnung), `category.ts`, `philosopher.ts`, `article.ts`, `quote.ts`. `index.ts` exportiert alles gesammelt: `import type { Article } from "@/types"`.

## `src/hooks/`: React-Hooks

| Datei                | Hook           | Zweck                                                         |
| -------------------- | -------------- | ------------------------------------------------------------- |
| `use-theme.ts`       | `useTheme`     | Liest und setzt das Theme (über `useSyncExternalStore`).      |
| `use-escape-key.ts`  | `useEscapeKey` | Reagiert auf die Escape-Taste (z. B. im mobilen Menü).        |

## `docs/`

| Datei                   | Inhalt                                                              |
| ----------------------- | ------------------------------------------------------------------- |
| `ARCHITECTURE.md`       | Architekturentscheidungen, Rendering, Designsystem, Erweiterungspfade. |
| `PROJECT_STRUCTURE.md`  | Dieses Dokument.                                                    |
| `CONTENT_GUIDELINES.md` | Redaktionelle Richtlinien, Quellen- und Zitierregeln.               |

---

## Namenskonventionen

| Was                     | Konvention                        | Beispiel                              |
| ----------------------- | --------------------------------- | ------------------------------------- |
| Dateien und Ordner      | kebab-case                        | `philosopher-card.tsx`                |
| Komponenten             | PascalCase                        | `PhilosopherCard`                     |
| Funktionen und Variablen| camelCase                         | `getArticleBySlug`                    |
| Typen                   | PascalCase                        | `Philosopher`, `ArticleBlock`         |
| Code-Bezeichner         | Englisch                          | `getQuotes`, `isSample`               |
| Inhalte, UI-Texte, URLs | Deutsch                           | `/gedanken`, „Zentrale Gedanken“      |
| Slugs                   | Kleinbuchstaben, Bindestriche, Umlaute umschrieben | `aufklaerung`, `ueber-uns` |
