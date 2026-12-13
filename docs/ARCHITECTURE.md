# Architektur

Dieses Dokument erklärt, **wie** Denkwelten aufgebaut ist und **warum**. Es zeigt außerdem, wie sich die geplanten Erweiterungen ohne grundlegende Umstrukturierung einfügen lassen.

---

## 1. Überblick

```text
┌───────────────┐     ┌──────────────┐     ┌──────────────────┐
│  src/content  │ ──► │   src/data   │ ──► │     src/app      │
│  Inhalte (TS) │     │ Datenzugriff │     │ Seiten & Routing │
└───────────────┘     └──────────────┘     └────────┬─────────┘
        ▲                    ▲                      │ Props
        │                    │                      ▼
        └──── src/types ─────┘             ┌──────────────────┐
              Datenmodell                  │  src/components  │
                                           │   Darstellung    │
                                           └──────────────────┘
```

1. **Inhalte** (`content/`) sind typisierte Objekte ohne Darstellungslogik.
2. Die **Datenzugriffsschicht** (`data/`) ist die einzige Stelle, die Inhalte liest. Sie sortiert, filtert und verknüpft.
3. **Seiten** (`app/[lang]/`) lesen die Sprache (`getLocale()`), rufen `data/`-Funktionen auf, setzen Metadaten und reichen die Daten an Komponenten weiter.
4. **Komponenten** (`components/`) sind Darstellung. Inhalte erhalten sie über Props; Oberflächentexte holen sich Server Components selbst aus dem Wörterbuch (`getDictionary()`).

Daraus folgt: Neue Inhalte erfordern **keine** Änderung an Komponenten. Und ein Wechsel der Datenquelle betrifft **nur** `data/`.

---

## 2. Rendering-Modell

- **Next.js 16 App Router** mit **Cache Components** und **Partial Prefetching** (`next.config.ts`), wie im aktuellen offiziellen Template vorgesehen.
- Fast alle Komponenten sind **Server Components**. Client Components (`"use client"`) gibt es nur, wo Interaktion nötig ist: `ThemeToggle`, `MobileNav`, `NavLink` (aktiver Link), `LanguageSwitcher` und die Hooks. Sie erhalten ihre Texte als Props, da Wörterbücher nur serverseitig geladen werden.
- Alle Inhaltsseiten werden über `generateStaticParams()` **beim Build vorgerendert**, in allen drei Sprachen (das Root-Layout liefert `de`, `en`, `ru`, die Detailseiten die Slugs). Die Seiten kommen als fertiges HTML an und sind sofort lesbar.
- **Unbekannte Pfade** (z. B. `/de/gibt-es-nicht`) fängt `app/[lang]/[...rest]` ab und zeigt die sprachspezifische 404-Seite mit HTTP 404.
- **Unbekannte Slugs** (z. B. `/de/philosophen/unbekannt`) rendern über `notFound()` die 404-Seite mit `<meta name="robots" content="noindex">`. Unter Cache Components gibt es `dynamicParams = false` nicht. Weil die statische Hülle bereits gestreamt wird, bevor `notFound()` greift, liefert der Server dabei HTTP 200. Suchmaschinen indexieren diese Seiten wegen `noindex` trotzdem nicht. Wird ein echter 404-Statuscode gebraucht, lässt sich das später über `proxy.ts` (Slug-Prüfung vor dem Rendern) nachrüsten.

### Caching bei späterer Datenbank- oder CMS-Anbindung

Heute lesen die `data/`-Funktionen statische Module, deshalb ist kein Caching nötig. Fragen sie später eine Datenbank oder ein CMS ab, werden sie mit der Direktive `"use cache"` und gegebenenfalls `cacheTag()` / `cacheLife()` versehen. Webhooks des CMS lösen dann über `revalidateTag()` eine gezielte Aktualisierung aus. Seiten und Komponenten bleiben dabei unverändert.

---

## 3. Datenmodell

Die Typen in `src/types/` sind der **Vertrag** zwischen Inhalten und Darstellung.

Die meisten Inhalte gibt es in zwei Formen (siehe [Abschnitt 9](#9-mehrsprachigkeit)):

- **Gespeicherte Form** (`CategoryEntry`, `PhilosopherEntry`, `QuoteEntry`): sprachneutrale Felder einmal, Texte je Sprache in `Localized<T>` (`Record<Locale, T>`). TypeScript erzwingt alle drei Sprachen.
- **Aufgelöste Form** (`Category`, `Philosopher`, `Quote`): eine Sprache, so wie Seiten und Komponenten sie brauchen. `data/` wandelt um.

Artikel sind lange Texte und werden deshalb als vollständige Datei pro Sprache gespeichert (`content/articles/{de,en,ru}/<slug>.ts`).

| Typ           | Wesentliche Felder (aufgelöste Form)                                                 |
| ------------- | ------------------------------------------------------------------------------------ |
| `Category`    | `slug`, `kind` (`era` / `field`), `title`, `period`, `guidingQuestion`, `summary`, `introduction[]` |
| `Philosopher` | `slug`, `name`, `born` / `died` (`HistoricalDate`), `orientation`, `biography[]`, `keyIdeas[]`, `works[]`, `era`, `categories[]` |
| `Article`     | `slug`, `title`, `excerpt`, `publishedAt`, `categories[]`, `tags[]`, `philosophers[]`, `body: ArticleBlock[]`, `sources[]` |
| `Quote`       | `id`, `text`, `rendering` (`original` / `editorial`), `original?`, `philosopher`, `source`, `categories[]` |

Gemeinsame Felder aller redaktionellen Inhalte (`ContentBase`):

- `slug`: stabile, URL-taugliche Kennung, gleichzeitig der Primärschlüssel
- `locale`: Sprache der aufgelösten Fassung (`"de"`, `"en"`, `"ru"`)
- `editorial`: Kennzeichnung redaktioneller Beispieltexte (`isSample`, `note`) und ungeprüfter Übersetzungen (`unreviewedTranslation`)

**Artikelinhalte als Blöcke statt HTML:** `ArticleBlock` ist eine diskriminierte Union (`paragraph`, `heading`, `quote`, `list`). Sie entspricht strukturierten Rich-Text-Formaten, wie sie gängige Headless-CMS liefern (z. B. Portable Text bei Sanity, Rich Text bei Contentful oder Storyblok). Damit lässt sich ein CMS anbinden, ohne HTML zu parsen, und XSS-Risiken durch eingebettetes HTML entfallen.

**Querverweise über Slugs:** Artikel verweisen auf Philosophen und Kategorien, Zitate auf Philosophen. In einer relationalen Datenbank werden daraus Fremdschlüssel bzw. n:m-Tabellen.

---

## 4. Designsystem

### Gestaltungsidee

Ein hochwertiges Philosophie-Magazin: klassische Buchtypografie, warme Papier- und Tintentöne und Motive antiker Architektur (Bogennische, Mäander-Ornament, römische Kapitelziffern). Alles bewusst zurückhaltend, ohne Bildflut, Verläufe oder Effekte.

### Tokens (`src/app/globals.css`)

| Token          | Hell       | Dunkel     | Verwendung                         |
| -------------- | ---------- | ---------- | ---------------------------------- |
| `paper`        | `#f6f1e7`  | `#14120f`  | Seitenhintergrund                  |
| `paper-deep`   | `#eee6d6`  | `#1d1a16`  | Abgesetzte Flächen                 |
| `ink`          | `#1e1a15`  | `#ebe3d3`  | Fließtext, Überschriften           |
| `ink-soft`     | `#463e35`  | `#cbc1af`  | Lead-Texte, Sekundärtext           |
| `muted`        | `#6b6054`  | `#9b907e`  | Metadaten, Überzeilen              |
| `line`         | `#d8ccb8`  | `#36312a`  | Haarlinien, Rahmen                 |
| `accent`       | `#8a3d20`  | `#d89469`  | Links, Hervorhebungen (Terrakotta) |
| `gold`         | `#9a7b3f`  | `#c2a368`  | Nur Ornamente, nie für Text        |

Alle Textfarben erreichen auf `paper` mindestens WCAG AA (4,5 : 1). Komponenten verwenden ausschließlich diese Tokens (`bg-paper`, `text-muted` …), nie feste Farbwerte.

### Typografie

- **Cormorant Garamond** (`font-display`): Überschriften, große Zitate, Initialen
- **Source Serif 4** (`font-serif`, Standard): Fließtext und Oberfläche. Gut lesbar auch in kleinen Größen, mit Mediävalziffern im Fließtext.
- Utilities: `eyebrow` (gesperrte Überzeile), `measure` (Lesespalte ≈ 65 Zeichen), `dropcap` (Initiale), `link-quiet` (einlaufende Unterstreichung)

### Hell / Dunkel

Das Theme steht als `data-theme` am `<html>`-Element. Ein Inline-Skript im `<head>` (`lib/theme.ts`) setzt es **vor dem ersten Rendern**: entweder die gespeicherte Wahl oder die Systemeinstellung. So gibt es kein Aufblitzen. `useTheme` synchronisiert per `useSyncExternalStore`. Das Symbol des Schalters wird per CSS gewählt, damit Server- und Client-HTML übereinstimmen.

### Bewegung

Es gibt nur zwei dezente Animationen: `animate-rise` für Seitentitel und `animate-fade` für den Leitsatz, dazu sanfte Hover-Übergänge. Alle Animationen stehen unter `motion-safe` und werden bei `prefers-reduced-motion: reduce` abgeschaltet.

---

## 5. SEO

| Maßnahme                    | Umsetzung                                                                             |
| --------------------------- | ------------------------------------------------------------------------------------- |
| Titel und Beschreibungen    | Titel-Template im Root-Layout (`%s · Denkwelten`), pro Seite und Sprache über `createPageMetadata()` |
| Kanonische URLs             | `alternates.canonical` pro Seite und Sprache (`/en/zitate`), Basis über `metadataBase` / `NEXT_PUBLIC_SITE_URL` |
| Sprachalternativen          | `<link rel="alternate" hreflang>` für `de`, `en`, `ru` und `x-default` (→ `de`) auf jeder Seite und in der Sitemap |
| Open Graph und Twitter      | Pro Seite, mit `og:locale` und `og:locale:alternate`; bei Artikeln mit `publishedTime`, `authors` und `tags`. Vorschaubild je Sprache über `app/[lang]/opengraph-image.tsx` |
| Strukturierte Daten         | JSON-LD: `WebSite` (Start), `Article`, `Person`, `BreadcrumbList`, jeweils mit sprachpräfixierten URLs und `inLanguage` |
| Sitemap und robots.txt      | `app/sitemap.ts` (alle Seiten in allen Sprachen), `app/robots.ts`                     |
| Saubere URLs                | Sprachpräfix plus deutsche, sprechende Slugs ohne Umlaute: `/en/gedanken/mut-zum-eigenen-verstand` |
| Semantisches HTML           | `article`, `section` mit `aria-labelledby`, `nav`, `figure` / `blockquote` / `cite`, `time`, `dl` |
| Ladezeit                    | Statisches Vorrendern, selbst gehostete Schriften, kaum Client-JavaScript             |

## 6. Barrierefreiheit

- „Zum Inhalt springen“-Link, sichtbarer Fokusrahmen (`:focus-visible`)
- Landmarks (`header`, `nav` mit Bezeichnung, `main`, `footer`) und eine logische Überschriftenhierarchie
- `aria-current="page"` in Navigation und Brotkrumen
- Mobiles Menü mit `aria-expanded` und `aria-controls`, Escape schließt es
- Rein dekorative Elemente (Ornamente, Monogramme) mit `aria-hidden`
- `<html lang>` je Sprache; Sprachauszeichnung fremdsprachiger Originaltexte (`lang="grc"`, `lang="fr"`) und der Einträge im Sprachumschalter
- Farbkontraste nach WCAG AA, reduzierte Bewegung wird respektiert

---

## 7. Erweiterungspfade

Keine dieser Funktionen ist umgesetzt. Die Struktur ist aber so angelegt, dass sie sich ergänzen lassen, ohne Bestehendes umzubauen.

| Funktion                         | Ansatzpunkt                                                                                                   |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| **Datenbank**                    | Implementierung der Funktionen in `src/data/*.ts` austauschen (z. B. Prisma oder Drizzle mit PostgreSQL). Rückgabetypen bleiben die Typen aus `src/types`. Danach `"use cache"` ergänzen. |
| **Headless CMS**                 | Wie bei der Datenbank. Das Block-Modell (`ArticleBlock`) entspricht CMS-Rich-Text, ein Mapper übersetzt das CMS-Format in die Typen. Revalidierung per Webhook und `revalidateTag()`. |
| **Volltextsuche**                | Neue Route `app/suche/` und eine Funktion `searchContent()` in `data/`. Zunächst lokal (Index beim Build), später über einen Suchdienst. |
| **Filterung**                    | `getQuotes({ philosopher, category })` existiert bereits. Eine Filter-UI (Client Component) liest `searchParams`. `QuoteCard` trägt schon `data-philosopher` und `data-categories`. |
| **Benutzerkonten**               | Auth-Bibliothek anbinden, eine neue Route-Gruppe `app/(konto)/`. Inhaltsseiten bleiben statisch, nutzerspezifische Teile kommen in `<Suspense>`-Grenzen. |
| **Favoriten und Lesezeichen**    | Verknüpfung Nutzer ↔ Slug (Artikel, Zitat oder Philosoph). Weil alle Inhalte stabile Slugs bzw. IDs haben, ist kein Migrationsaufwand nötig. |
| **Kommentare**                   | Eigene Komponente unter `components/articles/`, Daten über Server Actions. Sie wird in `gedanken/[slug]` unterhalb der Quellen eingehängt. |
| **Newsletter**                   | Komponente in `components/ui/` oder `components/layout/` (Footer), Anmeldung per Server Action. Der API-Schlüssel ist in `.env.example` vorgesehen. |
| **Weitere Sprache**              | Code in `src/i18n/config.ts` ergänzen, Wörterbuch anlegen, Inhalte übersetzen. TypeScript und die Prüfungen in `data/` zeigen jede fehlende Stelle. |
| **Übersetzte URL-Segmente**      | Z. B. `/en/quotes` statt `/en/zitate`: Zuordnungstabelle in `i18n/paths.ts` und Rewrites in `proxy.ts`. Bewusst zurückgestellt (siehe Abschnitt 8). |
| **Bilder**                       | Optionales Feld `image` in den Typen ergänzen, Dateien in `public/images/…`, Darstellung mit `next/image`. `PhilosopherPortrait` zeigt bei vorhandenem Bild das Foto statt des Monogramms. |
| **Literaturempfehlungen**        | Neuer Typ `Book` in `types/`, Inhalte in `content/books/`, Datenzugriff in `data/books.ts`. Sie folgen demselben Muster wie die übrigen Inhaltstypen. |

---

## 8. Getroffene Entscheidungen

| Entscheidung                                           | Begründung                                                                     |
| ------------------------------------------------------ | ------------------------------------------------------------------------------ |
| Inhalte als TypeScript statt Markdown oder MDX         | Typprüfung bei jedem Build, keine zusätzlichen Abhängigkeiten, struktureller Aufbau wie in einem CMS. |
| `@tailwindcss/turbopack` statt PostCSS                 | Offizielle Empfehlung von Next.js 16. Eine `postcss.config.mjs` entfällt.      |
| TypeScript 5 statt 7                                   | `eslint-config-next` 16.5 unterstützt TypeScript nur bis Version 6.0.          |
| Kein UI- oder Icon-Paket                               | Die wenigen Icons sind Inline-SVG, die Bausteine selbst geschrieben. Das hält das Bundle klein und den Stil eigenständig. |
| Typografische Monogramme statt Porträts                | Keine ungeklärten Bildrechte. Das passt zur buchartigen Gestaltung und lässt sich später durch Bilder ersetzen. |
| Englische Code-Bezeichner, deutsche Inhalte und URLs   | Üblich in der Entwicklung, und die URLs sind für das deutschsprachige Publikum lesbar. |
| Sprachpräfix für alle Sprachen, auch Deutsch           | Einheitliche Routen, klare hreflang-Zuordnung, keine Sonderfälle für die Standardsprache. |
| Gleiche (deutsche) Pfadsegmente und Slugs in allen Sprachen | Sprachwechsel ist eine reine Präfix-Ersetzung; Slugs bleiben stabile IDs. Übersetzte Segmente lassen sich später ergänzen. |
| `next/root-params` statt `params`-Weitergabe           | Jede Server Component kann die Sprache lesen (`getLocale()`), ohne dass sie durch alle Ebenen gereicht wird. In Bildrouten (Route Handler) nicht verfügbar, dort wird `params` gelesen. |
| Kein i18n-Paket                                        | Wörterbücher als typisierte TS-Objekte genügen; Pluralformen über `Intl.PluralRules`, Datumsformate über `Intl.DateTimeFormat`. |

---

## 9. Mehrsprachigkeit

Denkwelten erscheint auf Deutsch (Ausgangssprache), Englisch und Russisch.

### Routing

```text
/                → 307 → /de | /en | /ru      (src/proxy.ts)
/zitate          → 307 → /<sprache>/zitate
/en/zitate       → app/[lang]/zitate/page.tsx mit lang = "en"
/en/xyz          → app/[lang]/[...rest] → englische 404-Seite
```

- `app/[lang]/layout.tsx` ist das **Root-Layout**. Es setzt `<html lang>`, lädt die Schriften inklusive kyrillischer Zeichensätze und rendert Header und Footer in der jeweiligen Sprache. `generateStaticParams()` liefert die drei Sprachen.
- **`src/proxy.ts`** leitet jeden Pfad ohne gültiges Sprachpräfix um. Die Sprache ergibt sich in dieser Reihenfolge: Cookie `denkwelten-locale` (gesetzt vom Sprachumschalter), `Accept-Language` des Browsers, Deutsch. Ausgenommen sind `_next`, `api` und Dateien mit Endung (`sitemap.xml`, `robots.txt`, `icon.svg`).
- Alle internen Links entstehen über **`localizePath(locale, path)`**. Der **Sprachumschalter** ersetzt nur das Präfix des aktuellen Pfads (`switchLocalePath`).

### Sprache lesen

Server Components rufen `getLocale()` aus `src/i18n/server.ts` auf. Die Funktion nutzt `lang()` aus `next/root-params` und braucht deshalb keine Props. Wörterbücher lädt `getDictionary()`. Inhaltsobjekte tragen ihre Sprache selbst (`article.locale`), Karten und Listen bilden Links und Formate daraus.

### Texte

| Art                     | Ort                                         | Absicherung                                         |
| ----------------------- | ------------------------------------------- | --------------------------------------------------- |
| Oberflächentexte        | `src/i18n/dictionaries/{de,en,ru}.ts`       | Typ `Dictionary = typeof de`: fehlende Schlüssel sind Typfehler |
| Kategorien, Philosophen | `text: Localized<…>` im jeweiligen Eintrag  | `Record<Locale, …>`: fehlende Sprache ist ein Typfehler |
| Zitate                  | `original` + `translations: Localized<…>`   | Typfehler; zusätzlich Laufzeitprüfung in `data/quotes.ts` |
| Artikel                 | eine Datei pro Sprache                      | Laufzeitprüfung in `data/articles.ts`: gleiche Slugs, Daten, Kategorien und Philosophen in allen Sprachen; sonst bricht der Build ab |

### Formate

- Datumsangaben über `Intl.DateTimeFormat` (`de-DE`, `en-GB`, `ru-RU`); historische Jahre mit sprachspezifischen Kürzeln (`v. Chr.`, `BC`, `до н. э.`).
- Pluralformen über `Intl.PluralRules`; Russisch unterscheidet `one`, `few` und `many`.
- Anführungszeichen je Sprache: „…“ (de), “…” (en), «…» (ru).

### Zitate

Ein Zitat speichert den **Originalwortlaut** mit Sprachcode und je Anzeigesprache eine Fassung. Ist die Anzeigesprache die Originalsprache (Kant und Nietzsche auf Deutsch), erscheint der Originalwortlaut. Sonst erscheint eine redaktionelle Übersetzung, gekennzeichnet und mit dem Original darunter.

