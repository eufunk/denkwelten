# Denkwelten

Ein digitaler Raum für Philosophie, Gedanken und Erkenntnisse. Entdecke tiefgründige Fragen über das Leben, die menschliche Existenz, Bewusstsein, Wahrheit und den Sinn unseres Daseins. Zum Nachdenken, Hinterfragen und Weiterdenken.

Denkwelten ist als digitales Philosophie-Magazin auf Deutsch, Englisch und Russisch angelegt: mit Essays, Philosophenporträts, Themenwelten (Epochen und Disziplinen) und einer Sammlung belegter Zitate. Die Seite ist ruhig und editorial gestaltet, hat eine helle und eine dunkle Darstellung und funktioniert auf Desktop, Tablet und Smartphone.

---

## Inhalt

- [Technologie-Stack](#technologie-stack)
- [Voraussetzungen](#voraussetzungen)
- [Installation](#installation)
- [Entwicklung](#entwicklung)
- [Mehrsprachigkeit](#mehrsprachigkeit)
- [Projektstruktur](#projektstruktur)
- [Die Ordner im Überblick](#die-ordner-im-überblick)
- [Neuen Philosophen hinzufügen](#neuen-philosophen-hinzufügen)
- [Neuen Artikel hinzufügen](#neuen-artikel-hinzufügen)
- [Neues Zitat hinzufügen](#neues-zitat-hinzufügen)
- [Neuen Oberflächentext hinzufügen](#neuen-oberflächentext-hinzufügen)
- [Weitere Dokumentation](#weitere-dokumentation)

---

## Technologie-Stack

| Bereich         | Technologie                                                       |
| --------------- | ----------------------------------------------------------------- |
| Framework       | [Next.js 16](https://nextjs.org) mit App Router, Turbopack und Cache Components |
| UI              | React 19                                                          |
| Sprache         | TypeScript 5 (strict)                                             |
| Styling         | Tailwind CSS 4 (über den offiziellen Turbopack-Loader)            |
| Schriften       | Cormorant Garamond und Source Serif 4 über `next/font` (selbst gehostet) |
| Code-Qualität   | ESLint 10 mit `eslint-config-next` (Core Web Vitals und TypeScript) |
| Inhalte         | Lokale, typisierte TypeScript-Module, ohne Datenbank               |

Außer Next.js und React gibt es keine Laufzeitabhängigkeiten.

> **Hinweis zu TypeScript:** `eslint-config-next` unterstützt derzeit TypeScript bis Version 6.0. Deshalb ist TypeScript 5 gesetzt, wie im offiziellen Next.js-Template.

## Voraussetzungen

- **Node.js** ≥ 20.9 (empfohlen: aktuelle LTS-Version)
- **npm** ≥ 10
- Beim ersten Build ein Internetzugang, weil `next/font` die Schriften einmalig von Google Fonts lädt und danach selbst ausliefert

## Installation

```bash
git clone <repository-url> denkwelten
cd denkwelten
npm install
cp .env.example .env.local   # optional, siehe unten
```

In `.env.local` lässt sich die öffentliche Basis-URL setzen. Sie wird für kanonische URLs, Open Graph, die Sitemap und strukturierte Daten verwendet:

```dotenv
NEXT_PUBLIC_SITE_URL=https://www.denkwelten.de
```

Ohne diese Angabe gilt `http://localhost:3000`.

## Entwicklung

```bash
npm run dev        # Entwicklungsserver auf http://localhost:3000
```

| Skript              | Zweck                                                                |
| ------------------- | -------------------------------------------------------------------- |
| `npm run dev`       | Entwicklungsserver mit Hot Reload                                    |
| `npm run build`     | Produktions-Build; alle Seiten werden statisch vorgerendert          |
| `npm run start`     | Startet den Produktions-Build (vorher `build` ausführen)             |
| `npm run lint`      | Prüft den Code mit ESLint                                            |
| `npm run typecheck` | Erzeugt die Routen-Typen (`next typegen`) und prüft mit `tsc`        |
| `npm run check`     | `typecheck` und `lint` zusammen, die empfohlene Prüfung vor jedem Commit |

## Mehrsprachigkeit

Denkwelten erscheint auf **Deutsch, Englisch und Russisch**. Jede Seite gibt es in allen drei Sprachen.

- **URLs:** Jede Sprache hat ein Präfix: `/de/zitate`, `/en/zitate`, `/ru/zitate`. Pfadsegmente und Slugs sind in allen Sprachen gleich (deutsch).
- **Aufruf ohne Präfix:** `src/proxy.ts` leitet `/` oder `/zitate` weiter, und zwar in die zuletzt gewählte Sprache (Cookie), sonst in die Browsersprache, sonst auf Deutsch.
- **Sprachumschalter:** steht im Header (`DE · EN · RU`) und auf dem Smartphone im Menü. Er wechselt zur selben Seite in der anderen Sprache.
- **Oberflächentexte** stehen in `src/i18n/dictionaries/{de,en,ru}.ts`. `de.ts` ist die Referenz; TypeScript meldet in `en.ts` und `ru.ts` jeden fehlenden Schlüssel.
- **Inhalte** werden pro Sprache gepflegt (siehe unten). Fehlt eine Sprachfassung, schlagen `npm run check` bzw. der Build fehl.
- **Übersetzungsstatus:** Englische und russische Texte sind redaktionelle Übersetzungen und mit `unreviewedTranslation: true` gekennzeichnet. Auf der Seite erscheint dazu ein Hinweis. Nach der muttersprachlichen Prüfung wird die Markierung entfernt.

Details: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md#9-mehrsprachigkeit) und [docs/CONTENT_GUIDELINES.md](docs/CONTENT_GUIDELINES.md#9-übersetzungen).

## Projektstruktur

```text
denkwelten/
├── public/                  Statische Dateien (Bilder, Icons, Schriften)
├── src/
│   ├── proxy.ts             Weiterleitung von Aufrufen ohne Sprachpräfix
│   ├── app/                 Routen, Layouts, Metadaten (Next.js App Router)
│   │   ├── [lang]/          Alle Seiten, je Sprache: /de/…, /en/…, /ru/…
│   │   │   ├── layout.tsx   Root-Layout: <html lang>, Schriften, Theme, Header, Footer
│   │   │   ├── page.tsx     Startseite
│   │   │   ├── philosophie/ philosophen/ gedanken/ zitate/ ueber-uns/
│   │   │   ├── [...rest]/   Fängt unbekannte Pfade ab (sprachspezifische 404)
│   │   │   └── not-found.tsx, opengraph-image.tsx
│   │   ├── globals.css      Designsystem (Farben, Typografie, Utilities)
│   │   └── sitemap.ts, robots.ts, icon.svg
│   ├── i18n/                Sprachen, Wörterbücher, Sprachhilfen
│   ├── components/          Wiederverwendbare React-Komponenten nach Bereich
│   ├── content/             Redaktionelle Inhalte in drei Sprachen
│   ├── data/                Datenzugriffsschicht: die einzige Schnittstelle zu den Inhalten
│   ├── lib/                 Hilfsfunktionen, Seitenkonfiguration, SEO
│   ├── types/               TypeScript-Typen der Inhalte
│   └── hooks/               Wiederverwendbare React-Hooks
├── docs/                    Architektur, Struktur, Inhaltsrichtlinien, Pläne (docs/plan/)
└── README.md
```

Jede Datei ist in [docs/PROJECT_STRUCTURE.md](docs/PROJECT_STRUCTURE.md) einzeln beschrieben.

## Die Ordner im Überblick

| Ordner            | Zuständigkeit                                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------------------------------- |
| `src/app/`        | **Routing und Seiten.** Jede Seite liest die Sprache mit `getLocale()`, lädt ihre Daten über `src/data`, setzt Metadaten und fügt die Komponenten zusammen. Hier steht keine Geschäftslogik. |
| `src/i18n/`       | **Sprachen.** Liste der Sprachen (`config.ts`), Wörterbücher, `getLocale()`/`getDictionary()` (`server.ts`) und `localizePath()` für alle internen Links (`paths.ts`). |
| `src/components/` | **Darstellung.** Wiederverwendbare Komponenten, nach fachlichem Bereich gruppiert. Sie erhalten Inhalte über Props und importieren nie direkt aus `content/`. |
| `src/content/`    | **Redaktionelle Inhalte.** Philosophen, Artikel, Zitate und Kategorien als typisierte Objekte, in drei Sprachen. Sie enthalten keine Darstellungslogik. |
| `src/data/`       | **Datenzugriff.** Asynchrone Funktionen wie `getArticles(locale)` oder `getPhilosopherBySlug(locale, slug)`. Das ist die einzige Stelle, die `content/` liest; sie prüft beim Laden die Vollständigkeit aller Sprachfassungen. Hier werden später Datenbank oder CMS angebunden. |
| `src/lib/`        | **Gemeinsame Logik.** Seitenkonfiguration (`site.ts`), Navigation, Metadaten mit hreflang (`metadata.ts`), JSON-LD (`structured-data.ts`), Formatierung, Theme. |
| `src/types/`      | **Typdefinitionen.** Das Datenmodell aller Inhalte: gespeicherte Form (`*Entry`, mehrsprachig) und aufgelöste Form (eine Sprache). |
| `src/hooks/`      | **React-Hooks.** Client-seitige Logik wie `useTheme` und `useEscapeKey`.                                         |
| `public/`         | **Statische Dateien.** Sie werden unverändert unter `/` ausgeliefert (z. B. `public/images/general/x.jpg` unter `/images/general/x.jpg`). |
| `docs/`           | **Dokumentation** zu Architektur, Projektstruktur und Inhaltsrichtlinien; Arbeitspläne unter `docs/plan/`.        |

Die Abhängigkeiten zeigen nur in eine Richtung:

```text
app/ ──► data/ ──► content/
 │                   │
 └──► components/ ◄──┴── types/      (i18n/, lib/ und hooks/ sind überall nutzbar)
```

## Neuen Philosophen hinzufügen

1. **Datei anlegen:** `src/content/philosophers/<name>.ts`, z. B. `hannah-arendt.ts`. Eine vorhandene Datei wie `kant.ts` eignet sich als Vorlage. Sprachneutrale Angaben stehen oben, alle Texte unter `text` je Sprache.

   ```ts
   import type { PhilosopherEntry } from "@/types";

   import { sample, sampleTranslation } from "../editorial";

   export const arendt: PhilosopherEntry = {
     slug: "hannah-arendt",                        // URL: /de/philosophen/hannah-arendt
     born: { year: 1906, isoDate: "1906-10-14" },  // Anzeige wird je Sprache formatiert
     died: { year: 1975, isoDate: "1975-12-04" },
     era: "moderne",                               // Slug einer Kategorie der Art „era“
     categories: ["gesellschaft-und-politik"],
     featured: false,                              // true: erscheint auf der Startseite
     text: {
       de: {
         editorial: sample,                        // { isSample: false } bei geprüften Texten
         name: "Hannah Arendt",
         birthPlace: "Linden (Hannover)",
         deathPlace: "New York",
         orientation: "Politische Philosophie · Phänomenologie",
         summary: "Ein Satz für Karten und die Meta-Beschreibung.",
         biography: ["Absatz 1", "Absatz 2"],
         keyIdeas: [{ title: "…", text: "…" }],
         works: [{ title: "Vita activa", originalTitle: "The Human Condition", year: "1958" }],
       },
       en: { editorial: sampleTranslation, name: "Hannah Arendt", /* … */ },
       ru: { editorial: sampleTranslation, name: "Ханна Арендт", /* … */ },
     },
   };
   ```

2. **Registrieren:** in `src/content/philosophers/index.ts` importieren und in das Array aufnehmen.
3. **Prüfen:** `npm run check`. Die Profilseiten in allen drei Sprachen, die Übersicht, die Sitemap und die Zuordnung zu den Themenbereichen entstehen automatisch.

**Wichtig:** Bei Jahren vor Christus ist `year` negativ (z. B. `-469`), dazu ggf. `circa: true`; `isoDate` bleibt leer. `isoDate` wird nur gesetzt, wenn der genaue Tag belegt ist.

## Neuen Artikel hinzufügen

Ein Artikel besteht aus **drei Dateien mit demselben Slug**, eine pro Sprache.

1. **Dateien anlegen:** `src/content/articles/de/<slug>.ts`, `…/en/<slug>.ts` und `…/ru/<slug>.ts`.

   ```ts
   import type { Article } from "@/types";

   export const wasIstFreiheit: Article = {
     slug: "was-ist-freiheit",               // in allen Sprachen gleich; URL: /en/gedanken/was-ist-freiheit
     locale: "en",                           // Sprache dieser Datei
     editorial: { isSample: false, unreviewedTranslation: true }, // Übersetzung noch ungeprüft
     title: "What Is Freedom?",
     subtitle: "Optional subtitle",
     excerpt: "Teaser, at most about 160 characters. Also used as the meta description.",
     publishedAt: "2027-01-15",              // in allen Sprachen gleich
     author: { name: "Denkwelten editorial team" },
     categories: ["ethik", "metaphysik"],     // in allen Sprachen gleich; die erste erscheint als Überzeile
     tags: ["Freedom", "Will"],               // übersetzt
     philosophers: ["immanuel-kant"],         // in allen Sprachen gleich
     body: [
       { type: "paragraph", text: "The first paragraph automatically gets a drop cap." },
       { type: "heading", text: "Subheading" },
       { type: "quote", text: "…", attribution: "Immanuel Kant", source: { work: "…", locator: "AA IV, 421" } },
       { type: "list", items: ["Point 1", "Point 2"] },
     ],
     sources: [{ author: "Immanuel Kant", work: "Groundwork of the Metaphysics of Morals", year: "1785" }],
   };
   ```

2. **Registrieren:** alle drei Fassungen in `src/content/articles/index.ts` in die Listen `de`, `en` und `ru` aufnehmen.
3. **Prüfen:** `npm run check` und `npm run build`. Weichen Slug, Datum, Kategorien oder Philosophen zwischen den Sprachen ab oder fehlt eine Fassung, bricht der Build mit einer Meldung ab.

Verfügbare Blocktypen: `paragraph`, `heading`, `quote` und `list`. Ein neuer Blocktyp wird in `src/types/article.ts` ergänzt und in `src/components/articles/article-body.tsx` dargestellt.

## Neues Zitat hinzufügen

1. Das Zitat in die passende Datei unter `src/content/quotes/` eintragen, z. B. `kant.ts`. Für einen neuen Philosophen eine neue Datei anlegen und in `src/content/quotes/index.ts` registrieren.

   ```ts
   {
     id: "kant-gms-zweck-an-sich",            // eindeutig, sprechend
     philosopher: "immanuel-kant",            // Slug des Philosophenprofils
     original: { text: "Wortlaut im Original", language: "de" }, // BCP 47: "de", "grc", "fr" …
     source: {
       author: { de: "Immanuel Kant", en: "Immanuel Kant", ru: "Иммануил Кант" },
       work: { de: "Grundlegung zur Metaphysik der Sitten", en: "Groundwork of the Metaphysics of Morals", ru: "Основоположение к метафизике нравов" },
       year: "1785",
       locator: "AA IV, 429",                 // sprachneutral oder je Sprache
     },
     categories: ["ethik", "aufklaerung"],
     translations: {
       de: {},                                // Originalsprache: kein text, es gilt original.text
       en: { text: "Redaktionelle Übersetzung", note: "Optionaler Hinweis" },
       ru: { text: "Редакционный перевод" },
     },
     featured: false,
   }
   ```

2. `npm run check` ausführen.

Ob eine Fassung als „Originalwortlaut“ oder „Redaktionelle Übersetzung“ erscheint, ergibt sich automatisch aus `original.language`. Bei Übersetzungen wird der Originalwortlaut mit angezeigt.

**Ohne überprüfbare Quelle (Werk und Stelle) wird kein Zitat aufgenommen.** Weitere Regeln, etwa zu Übersetzungen, Kürzungen und Fehlzuschreibungen, stehen in [docs/CONTENT_GUIDELINES.md](docs/CONTENT_GUIDELINES.md).

## Neuen Oberflächentext hinzufügen

1. Den Schlüssel in `src/i18n/dictionaries/de.ts` ergänzen.
2. Denselben Schlüssel in `en.ts` und `ru.ts` übersetzen. TypeScript meldet ihn sonst als fehlend.
3. In Server Components über `const dict = await getDictionary()` verwenden. Client Components erhalten den Text als Prop.

## Weitere Dokumentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): Architektur, Rendering, Designsystem, SEO, Barrierefreiheit und geplante Erweiterungen
- [docs/PROJECT_STRUCTURE.md](docs/PROJECT_STRUCTURE.md): jede Datei und jeder Ordner im Detail
- [docs/CONTENT_GUIDELINES.md](docs/CONTENT_GUIDELINES.md): redaktionelle Richtlinien, Quellen- und Übersetzungsregeln
- [docs/plan/](docs/plan/): Arbeitspläne
