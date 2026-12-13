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
3. **Seiten** (`app/`) rufen `data/`-Funktionen auf, setzen Metadaten und reichen die Daten an Komponenten weiter.
4. **Komponenten** (`components/`) sind reine Darstellung. Sie kennen nur ihre Props.

Daraus folgt: Neue Inhalte erfordern **keine** Änderung an Komponenten. Und ein Wechsel der Datenquelle betrifft **nur** `data/`.

---

## 2. Rendering-Modell

- **Next.js 16 App Router** mit **Cache Components** und **Partial Prefetching** (`next.config.ts`), wie im aktuellen offiziellen Template vorgesehen.
- Fast alle Komponenten sind **Server Components**. Client Components (`"use client"`) gibt es nur, wo Interaktion nötig ist: `ThemeToggle`, `MobileNav`, `NavLink` (aktiver Link) und die Hooks.
- Alle Inhaltsseiten werden über `generateStaticParams()` **beim Build vorgerendert**. Der Build meldet sämtliche Routen als statisch (`○`). Die Seiten kommen als fertiges HTML an und sind sofort lesbar.
- **Unbekannte Slugs** (z. B. `/philosophen/unbekannt`) rendern über `notFound()` die 404-Seite mit `<meta name="robots" content="noindex">`. Unter Cache Components gibt es `dynamicParams = false` nicht. Weil die statische Hülle bereits gestreamt wird, bevor `notFound()` greift, liefert der Server dabei HTTP 200. Suchmaschinen indexieren diese Seiten wegen `noindex` trotzdem nicht. Wird ein echter 404-Statuscode gebraucht, lässt sich das später über `proxy.ts` (Slug-Prüfung vor dem Rendern) nachrüsten.

### Caching bei späterer Datenbank- oder CMS-Anbindung

Heute lesen die `data/`-Funktionen statische Module, deshalb ist kein Caching nötig. Fragen sie später eine Datenbank oder ein CMS ab, werden sie mit der Direktive `"use cache"` und gegebenenfalls `cacheTag()` / `cacheLife()` versehen. Webhooks des CMS lösen dann über `revalidateTag()` eine gezielte Aktualisierung aus. Seiten und Komponenten bleiben dabei unverändert.

---

## 3. Datenmodell

Die Typen in `src/types/` sind der **Vertrag** zwischen Inhalten und Darstellung.

| Typ           | Wesentliche Felder                                                                   |
| ------------- | ------------------------------------------------------------------------------------ |
| `Category`    | `slug`, `kind` (`era` / `field`), `title`, `period`, `guidingQuestion`, `summary`, `introduction[]` |
| `Philosopher` | `slug`, `name`, `born` / `died` (`HistoricalDate`), `orientation`, `biography[]`, `keyIdeas[]`, `works[]`, `era`, `categories[]` |
| `Article`     | `slug`, `title`, `excerpt`, `publishedAt`, `categories[]`, `tags[]`, `philosophers[]`, `body: ArticleBlock[]`, `sources[]` |
| `Quote`       | `id`, `text`, `rendering` (`original` / `editorial`), `original?`, `philosopher`, `source`, `categories[]` |

Gemeinsame Felder aller redaktionellen Inhalte (`ContentBase`):

- `slug`: stabile, URL-taugliche Kennung, gleichzeitig der Primärschlüssel
- `locale`: Sprache (`"de"`, vorbereitet für `"en"`)
- `editorial`: Kennzeichnung redaktioneller Beispieltexte (`isSample`, `note`)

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
| Titel und Beschreibungen    | Titel-Template im Root-Layout (`%s · Denkwelten`), pro Seite über `createPageMetadata()` |
| Kanonische URLs             | `alternates.canonical` pro Seite, Basis über `metadataBase` / `NEXT_PUBLIC_SITE_URL`   |
| Open Graph und Twitter      | Pro Seite, bei Artikeln mit `publishedTime`, `authors` und `tags`. Vorschaubild über `app/opengraph-image.tsx` |
| Strukturierte Daten         | JSON-LD: `WebSite` (Start), `Article`, `Person`, `BreadcrumbList`                       |
| Sitemap und robots.txt      | `app/sitemap.ts`, `app/robots.ts`, beide aus den Inhalten erzeugt                     |
| Saubere URLs                | Deutsche, sprechende Slugs ohne Umlaute: `/gedanken/mut-zum-eigenen-verstand`          |
| Semantisches HTML           | `article`, `section` mit `aria-labelledby`, `nav`, `figure` / `blockquote` / `cite`, `time`, `dl` |
| Ladezeit                    | Statisches Vorrendern, selbst gehostete Schriften, kaum Client-JavaScript             |

## 6. Barrierefreiheit

- „Zum Inhalt springen“-Link, sichtbarer Fokusrahmen (`:focus-visible`)
- Landmarks (`header`, `nav` mit Bezeichnung, `main`, `footer`) und eine logische Überschriftenhierarchie
- `aria-current="page"` in Navigation und Brotkrumen
- Mobiles Menü mit `aria-expanded` und `aria-controls`, Escape schließt es
- Rein dekorative Elemente (Ornamente, Monogramme) mit `aria-hidden`
- Sprachauszeichnung fremdsprachiger Originaltexte (`lang="grc"`, `lang="fr"`)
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
| **Mehrsprachigkeit (de/en)**     | Inhalte tragen bereits `locale`, der Typ `Locale` ist definiert. Umstieg auf `app/[lang]/…` mit `generateStaticParams` pro Sprache. `data/`-Funktionen erhalten einen `locale`-Parameter, UI-Texte wandern in Wörterbücher. Dazu `alternates.languages` in `createPageMetadata()`. |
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
