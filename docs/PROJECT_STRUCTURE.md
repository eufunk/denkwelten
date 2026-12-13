# Projektstruktur

Dieses Dokument beschreibt jeden Ordner und jede wichtige Datei von Denkwelten. Es legt außerdem fest, **was wohin gehört**, damit keine doppelten Zuständigkeiten entstehen.

> Die Architektur dahinter (Datenfluss, Rendering, Erweiterbarkeit) beschreibt [ARCHITECTURE.md](ARCHITECTURE.md).

---

## Grundprinzip: vier Schichten

| Schicht           | Ordner                   | Frage, die sie beantwortet               | Darf importieren aus            |
| ----------------- | ------------------------ | ---------------------------------------- | ------------------------------- |
| Inhalt            | `src/content/`           | *Was* wird veröffentlicht?               | `types/`                        |
| Datenzugriff      | `src/data/`              | *Wie* kommen Inhalte zur Seite?          | `content/`, `types/`            |
| Seiten            | `src/app/`               | *Welche* Inhalte erscheinen *wo*?        | `data/`, `components/`, `lib/`, `i18n/` |
| Darstellung       | `src/components/`        | *Wie* sieht ein Inhalt aus?              | `components/`, `lib/`, `hooks/`, `types/`, `i18n/` |

Querschnitt: `src/types/` (Datenmodell), `src/i18n/` (Sprachen und Wörterbücher), `src/lib/` (reine Hilfsfunktionen und Konfiguration), `src/hooks/` (Client-Logik).

**Regeln:**

- Komponenten importieren **nie** aus `content/` oder `data/`. Inhalte erhalten sie ausschließlich über Props. Oberflächentexte holen Server Components aus dem Wörterbuch (`getDictionary()`), Client Components bekommen sie als Props.
- Nur `data/` liest aus `content/`.
- `lib/` enthält keine React-Komponenten. `components/` enthält keine allgemeinen Hilfsfunktionen.
- Texte für Inhalte (Biografien, Essays, Zitate) stehen nur in `content/`. Alle übrigen Texte (Navigation, Überschriften, Seiteneinleitungen, „Über uns“) stehen in den Wörterbüchern unter `src/i18n/dictionaries/`. In `app/` und `components/` steht kein sichtbarer Text.
- Interne Links entstehen immer über `localizePath(locale, path)`.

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

## `src/proxy.ts`: Sprachweiterleitung

Leitet Aufrufe ohne Sprachpräfix um (`/zitate` → `/ru/zitate`): zuerst nach dem Cookie `denkwelten-locale`, dann nach `Accept-Language`, sonst auf Deutsch. Siehe [ARCHITECTURE.md, Abschnitt 9](ARCHITECTURE.md#9-mehrsprachigkeit).

---

## `src/app/`: Routing, Seiten, Metadaten

Jeder Ordner mit einer `page.tsx` ist eine Route. Dynamische Segmente stehen in eckigen Klammern. Alle Seiten liegen unter `[lang]/`; die Tabelle zeigt die Routen ohne Präfix, tatsächlich lauten sie `/de/…`, `/en/…` und `/ru/…`.

| Datei / Ordner                        | Route / Zweck                                                                                                   |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `[lang]/layout.tsx`                   | Root-Layout: `<html lang>`, Schriften (inkl. Kyrillisch), Theme-Skript, Skip-Link, Header, `<main>` und Footer. `generateStaticParams()` liefert die Sprachen; `generateMetadata()` setzt Titel-Template, `metadataBase` und Open Graph je Sprache. |
| `[lang]/page.tsx`                     | Startseite: Leitsatz, ausgewählte Artikel, Themenwelten, Porträts, Zitate, aktuelle Beiträge, JSON-LD `WebSite`. |
| `[lang]/philosophie/page.tsx`         | `/philosophie`: Epochen und Disziplinen mit der Anzahl zugeordneter Inhalte.                                    |
| `[lang]/philosophie/[slug]/page.tsx`  | `/philosophie/antike` usw.: Einführung, zugeordnete Philosophen, Beiträge und Zitate, verwandte Bereiche.       |
| `[lang]/philosophen/page.tsx`         | `/philosophen`: alle Porträts in chronologischer Reihenfolge.                                                   |
| `[lang]/philosophen/[slug]/page.tsx`  | `/philosophen/platon` usw.: Steckbrief, Leben, zentrale Gedanken, Werke, Zitate, Beiträge, JSON-LD `Person`.   |
| `[lang]/gedanken/page.tsx`            | `/gedanken`: alle Artikel, Kategorien mit Anzahl, Schlagwörter.                                                 |
| `[lang]/gedanken/[slug]/page.tsx`     | `/gedanken/sisyphos-gluecklich` usw.: Artikelansicht, Quellen, verwandte Artikel, JSON-LD `Article`.            |
| `[lang]/zitate/page.tsx`              | `/zitate`: Zitate nach Philosoph gruppiert, mit Sprungnavigation.                                               |
| `[lang]/ueber-uns/page.tsx`           | `/ueber-uns`: Idee, Ziele, Grundsätze.                                                                          |
| `[lang]/[...rest]/page.tsx`           | Fängt unbekannte Pfade ab und löst die sprachspezifische 404-Seite aus.                                         |
| `[lang]/not-found.tsx`                | 404-Seite in der jeweiligen Sprache.                                                                            |
| `[lang]/opengraph-image.tsx`          | Vorschaubild (1200 × 630) je Sprache. Liest die Sprache aus `params`, da `next/root-params` in Bildrouten nicht verfügbar ist. |
| `globals.css`                         | Designsystem: Farb-Tokens (hell/dunkel), Schriftzuordnung, Animationen, Basisstile und typografische Utilities (`eyebrow`, `measure`, `dropcap`, `link-quiet`). |
| `sitemap.ts`                          | `/sitemap.xml`: jede Seite in jeder Sprache, mit hreflang-Alternativen.                                         |
| `robots.ts`                           | `/robots.txt` mit Verweis auf die Sitemap.                                                                      |
| `icon.svg`                            | Favicon.                                                                                                        |

Seiten lesen die Sprache mit `getLocale()` und exportieren:

- `generateStaticParams()` (dynamische Seiten): alle bekannten Slugs über `get*Slugs()`. Zusammen mit den Sprachen aus dem Layout werden alle Kombinationen beim Build vorgerendert.
- `generateMetadata()`: Titel, Beschreibung, Canonical, hreflang und Open Graph über `createPageMetadata({ locale, … })`.

---

## `src/components/`: Darstellung

Die Komponenten sind nach **fachlichem Bereich** gruppiert, nicht nach technischem Typ. Dateinamen in kebab-case, Komponentennamen in PascalCase, ein Hauptexport pro Datei.

### `layout/`: Seitengerüst

| Datei              | Komponente     | Zweck                                                         |
| ------------------ | -------------- | ------------------------------------------------------------- |
| `site-header.tsx`  | `SiteHeader`   | Fixierter Kopfbereich mit Wortmarke, Navigation, Sprachumschalter, Theme-Schalter. |
| `site-footer.tsx`  | `SiteFooter`   | Fußbereich mit Kurzbeschreibung und Navigation.               |
| `page-header.tsx`  | `PageHeader`   | Einleitender Kopf einer Unterseite (Überzeile, Titel, Lead, Breadcrumbs). |
| `skip-link.tsx`    | `SkipLink`     | „Zum Inhalt springen“ für Tastatur und Screenreader.           |

### `navigation/`: Navigation

| Datei             | Komponente  | Zweck                                                              |
| ----------------- | ----------- | ------------------------------------------------------------------ |
| `main-nav.tsx`    | `MainNav`   | Horizontale Navigation ab der Breite `lg`.                         |
| `mobile-nav.tsx`  | `MobileNav` | Ausklappmenü für kleinere Bildschirme (Client, Escape schließt).   |
| `nav-link.tsx`    | `NavLink`   | Link mit `aria-current="page"` für die aktive Seite (Client).       |
| `language-switcher.tsx` | `LanguageSwitcher` | `DE · EN · RU`: wechselt zur selben Seite in einer anderen Sprache und speichert die Wahl im Cookie (Client). |

Die Navigationspunkte stehen in `src/lib/site.ts` (Schlüssel und Pfad), ihre Bezeichnungen im Wörterbuch; `src/lib/navigation.ts` fügt beides zusammen.

### `home/`: Abschnitte der Startseite

`home-hero.tsx`, `featured-articles.tsx`, `category-showcase.tsx`, `featured-philosophers.tsx`, `quote-highlights.tsx`, `latest-articles.tsx`: jeweils ein Abschnitt. Die Inhalte lädt `app/[lang]/page.tsx`, die Überschriften kommen aus dem Wörterbuch (`home`).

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

## `src/i18n/`: Sprachen

| Datei                    | Zweck                                                                                           |
| ------------------------ | ----------------------------------------------------------------------------------------------- |
| `config.ts`              | `locales` (`de`, `en`, `ru`), `defaultLocale`, Cookie-Name, Sprachnamen, `Intl`- und Open-Graph-Locales, Anführungszeichen, `translate()` für sprachneutrale oder übersetzte Werte. |
| `server.ts`              | `getLocale()` (über `next/root-params`) und `getDictionary()`. Nur serverseitig nutzbar.         |
| `paths.ts`               | `localizePath(locale, path)` und `switchLocalePath(pathname, locale)`.                           |
| `plural.ts`              | `plural()` mit `Intl.PluralRules` (Russisch: `one` / `few` / `many`).                            |
| `dictionaries/de.ts`     | Deutsches Wörterbuch, die Referenz. Definiert den Typ `Dictionary`.                              |
| `dictionaries/en.ts`, `ru.ts` | Englisch und Russisch, typisiert als `Dictionary`.                                          |

---

## `src/content/`: redaktionelle Inhalte

Inhalte sind typisierte TypeScript-Objekte. Daraus ergeben sich Typprüfung, Autovervollständigung und keine Laufzeit-Parser. Jeder Unterordner hat eine `index.ts`, die alle Einträge registriert.

| Ordner / Datei  | Inhalt                                                                                                   |
| --------------- | -------------------------------------------------------------------------------------------------------- |
| `philosophers/` | Eine Datei pro Philosoph (`sokrates.ts`, `platon.ts`, `aristoteles.ts`, `kant.ts`, `nietzsche.ts`, `camus.ts`); Texte je Sprache unter `text`. |
| `articles/`     | Je Sprache ein Ordner (`de/`, `en/`, `ru/`) mit einer Datei pro Artikel; Dateiname gleich dem Slug, in allen Sprachen gleich. |
| `quotes/`       | Zitate gruppiert nach Philosoph oder Epoche (`antike.ts`, `kant.ts`, `nietzsche.ts`, `camus.ts`): Originalwortlaut plus Fassung je Sprache. |
| `categories/`   | `eras.ts` (Epochen, `kind: "era"`) und `fields.ts` (Disziplinen, `kind: "field"`), zusammengeführt in `index.ts`. |
| `editorial.ts`  | Wiederkehrende Kennzeichnungen: `sample` (Beispieltext) und `sampleTranslation` (ungeprüfte Übersetzung). |

Querverweise laufen immer über **Slugs** (z. B. `philosopher: "immanuel-kant"`, `categories: ["ethik"]`). Das entspricht Fremdschlüsseln in einer Datenbank oder Referenzen in einem CMS. Slugs sind sprachunabhängig.

---

## `src/data/`: Datenzugriffsschicht

| Datei              | Wichtige Funktionen                                                                                          |
| ------------------ | ------------------------------------------------------------------------------------------------------------ |
| `articles.ts`      | `getArticles`, `getArticleBySlug`, `getFeaturedArticles`, `getLatestArticles`, `getArticlesByCategory`, `getArticlesByPhilosopher`, `getRelatedArticles`, `getArticleTags`, `getArticleSlugs` |
| `philosophers.ts`  | `getPhilosophers`, `getPhilosopherBySlug`, `getFeaturedPhilosophers`, `getPhilosophersBySlugs`, `getPhilosophersByCategory`, `getPhilosopherLinkMap`, `getPhilosopherSlugs` |
| `quotes.ts`        | `getQuotes(locale, { philosopher?, category? })`, `getFeaturedQuotes`, `getQuoteById`                        |
| `categories.ts`    | `getCategories(locale, kind?)`, `getCategoryBySlug`, `getCategoriesBySlugs`, `getCategoryTitleMap`, `getCategorySlugs` |

Bis auf die `get*Slugs()`-Funktionen und `getRelatedArticles(article)` erwarten alle als ersten Parameter die Sprache, z. B. `getPhilosopherBySlug("en", "platon")`. Sie wandeln die gespeicherte, mehrsprachige Form in die aufgelöste Form der gewünschten Sprache um. Beim Laden prüfen `articles.ts` und `quotes.ts`, ob alle Sprachfassungen vollständig und konsistent sind; ein Fehler bricht den Build ab.

Alle Funktionen sind `async`, obwohl sie derzeit synchron lokale Daten lesen. So bleibt ihre Signatur gleich, wenn später eine Datenbank oder ein CMS dahintersteht. Sortierung und Filterung finden **hier** statt, nicht in Seiten oder Komponenten.

---

## `src/lib/`: Hilfsfunktionen und Konfiguration

| Datei                 | Zweck                                                                                      |
| --------------------- | ------------------------------------------------------------------------------------------ |
| `site.ts`             | `siteConfig` (Name, URL, Gründungsjahr), `mainNavigation` (Schlüssel und Pfad), `absoluteUrl()`. |
| `navigation.ts`       | `getNavigation(locale, dict)`: Navigationspunkte mit übersetzten Bezeichnungen und Sprachpräfix. |
| `metadata.ts`         | `createPageMetadata({ locale, … })`: einheitliche Metadaten pro Seite inkl. hreflang; `languageAlternates()`. |
| `structured-data.ts`  | JSON-LD-Builder: `websiteJsonLd`, `articleJsonLd`, `philosopherJsonLd`, `breadcrumbJsonLd`. |
| `format.ts`           | `formatDate`, `formatHistoricalDate`, `formatLifespan` (je mit Sprache), `quote` (Anführungszeichen je Sprache), `formatSource`, `readingTime`, `toRoman`. |
| `theme.ts`            | Theme-Typ, Speicherschlüssel und Inline-Skript gegen das Aufblitzen des falschen Themes.    |
| `cn.ts`               | Fügt CSS-Klassen zusammen.                                                                 |

## `src/types/`: Datenmodell

`common.ts` (Locale, `Localized<T>`, Slug, Quellenangabe, redaktionelle Kennzeichnung), `category.ts`, `philosopher.ts`, `article.ts`, `quote.ts`. Kategorien, Philosophen und Zitate haben je eine gespeicherte Form (`*Entry`, alle Sprachen) und eine aufgelöste Form (eine Sprache). `index.ts` exportiert alles gesammelt: `import type { Article } from "@/types"`.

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
| `CONTENT_GUIDELINES.md` | Redaktionelle Richtlinien, Quellen-, Zitier- und Übersetzungsregeln. |
| `plan/`                 | Arbeitspläne mit Datum, z. B. `2026-12-13-mehrsprachigkeit.md`.     |

---

## Namenskonventionen

| Was                     | Konvention                        | Beispiel                              |
| ----------------------- | --------------------------------- | ------------------------------------- |
| Dateien und Ordner      | kebab-case                        | `philosopher-card.tsx`                |
| Komponenten             | PascalCase                        | `PhilosopherCard`                     |
| Funktionen und Variablen| camelCase                         | `getArticleBySlug`                    |
| Typen                   | PascalCase                        | `Philosopher`, `ArticleBlock`         |
| Code-Bezeichner         | Englisch                          | `getQuotes`, `isSample`               |
| URL-Segmente und Slugs  | Deutsch, in allen Sprachen gleich | `/en/gedanken`, `/ru/philosophen/platon` |
| Inhalte, UI-Texte       | je Sprache                        | „Zentrale Gedanken“ / “Central ideas” |
| Slugs                   | Kleinbuchstaben, Bindestriche, Umlaute umschrieben | `aufklaerung`, `ueber-uns` |
