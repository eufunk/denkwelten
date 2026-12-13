# Denkwelten

Ein digitaler Raum für Philosophie, Gedanken und Erkenntnisse. Entdecke tiefgründige Fragen über das Leben, die menschliche Existenz, Bewusstsein, Wahrheit und den Sinn unseres Daseins. Zum Nachdenken, Hinterfragen und Weiterdenken.

Denkwelten ist als digitales Philosophie-Magazin angelegt: mit Essays, Philosophenporträts, Themenwelten (Epochen und Disziplinen) und einer Sammlung belegter Zitate. Die Seite ist ruhig und editorial gestaltet, hat eine helle und eine dunkle Darstellung und funktioniert auf Desktop, Tablet und Smartphone.

---

## Inhalt

- [Technologie-Stack](#technologie-stack)
- [Voraussetzungen](#voraussetzungen)
- [Installation](#installation)
- [Entwicklung](#entwicklung)
- [Projektstruktur](#projektstruktur)
- [Die Ordner im Überblick](#die-ordner-im-überblick)
- [Neuen Philosophen hinzufügen](#neuen-philosophen-hinzufügen)
- [Neuen Artikel hinzufügen](#neuen-artikel-hinzufügen)
- [Neues Zitat hinzufügen](#neues-zitat-hinzufügen)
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

## Projektstruktur

```text
denkwelten/
├── public/                  Statische Dateien (Bilder, Icons, Schriften)
│   ├── images/{philosophers,articles,general}/
│   ├── icons/
│   └── fonts/
├── src/
│   ├── app/                 Routen, Layouts, Metadaten (Next.js App Router)
│   │   ├── layout.tsx       Root-Layout: Schriften, Theme, Header, Footer
│   │   ├── page.tsx         Startseite
│   │   ├── globals.css      Designsystem (Farben, Typografie, Utilities)
│   │   ├── philosophie/     /philosophie und /philosophie/[slug]
│   │   ├── philosophen/     /philosophen und /philosophen/[slug]
│   │   ├── gedanken/        /gedanken und /gedanken/[slug]
│   │   ├── zitate/          /zitate
│   │   ├── ueber-uns/       /ueber-uns
│   │   ├── not-found.tsx, sitemap.ts, robots.ts, opengraph-image.tsx, icon.svg
│   ├── components/          Wiederverwendbare React-Komponenten nach Bereich
│   │   ├── layout/  navigation/  home/  philosophy/
│   │   ├── philosophers/  articles/  quotes/  ui/
│   ├── content/             Redaktionelle Inhalte (Philosophen, Artikel, Zitate, Kategorien)
│   ├── data/                Datenzugriffsschicht: die einzige Schnittstelle zu den Inhalten
│   ├── lib/                 Hilfsfunktionen, Seitenkonfiguration, SEO
│   ├── types/               TypeScript-Typen der Inhalte
│   └── hooks/               Wiederverwendbare React-Hooks
├── docs/                    Architektur-, Struktur- und Inhaltsdokumentation
├── .env.example  eslint.config.mjs  next.config.ts  tsconfig.json  package.json
└── README.md
```

Jede Datei ist in [docs/PROJECT_STRUCTURE.md](docs/PROJECT_STRUCTURE.md) einzeln beschrieben.

## Die Ordner im Überblick

| Ordner            | Zuständigkeit                                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------------------------------- |
| `src/app/`        | **Routing und Seiten.** Jede Seite lädt ihre Daten über `src/data`, setzt Metadaten und fügt die Komponenten zusammen. Hier steht keine Geschäftslogik. |
| `src/components/` | **Darstellung.** Wiederverwendbare Komponenten, nach fachlichem Bereich gruppiert. Sie erhalten Daten nur über Props und importieren nie direkt aus `content/`. |
| `src/content/`    | **Redaktionelle Inhalte.** Philosophen, Artikel, Zitate und Kategorien als typisierte Objekte. Sie enthalten keine Darstellungslogik. |
| `src/data/`       | **Datenzugriff.** Asynchrone Funktionen wie `getArticles()` oder `getPhilosopherBySlug()`. Das ist die einzige Stelle, die `content/` liest, und genau hier werden später Datenbank oder CMS angebunden. |
| `src/lib/`        | **Gemeinsame Logik.** Seitenkonfiguration und Navigation (`site.ts`), Metadaten (`metadata.ts`), JSON-LD (`structured-data.ts`), Formatierung, Theme. |
| `src/types/`      | **Typdefinitionen.** Das Datenmodell aller Inhalte. Auch eine spätere Datenbank oder ein CMS muss diese Typen liefern. |
| `src/hooks/`      | **React-Hooks.** Client-seitige Logik wie `useTheme` und `useEscapeKey`.                                         |
| `public/`         | **Statische Dateien.** Sie werden unverändert unter `/` ausgeliefert (z. B. `public/images/general/x.jpg` unter `/images/general/x.jpg`). |
| `docs/`           | **Dokumentation** zu Architektur, Projektstruktur und Inhaltsrichtlinien.                                         |

Die Abhängigkeiten zeigen nur in eine Richtung:

```text
app/ ──► data/ ──► content/
 │                   │
 └──► components/ ◄──┴── types/      (lib/ und hooks/ sind überall nutzbar)
```

## Neuen Philosophen hinzufügen

1. **Datei anlegen:** `src/content/philosophers/<name>.ts`, z. B. `hannah-arendt.ts`. Eine vorhandene Datei wie `kant.ts` eignet sich als Vorlage.

   ```ts
   import type { Philosopher } from "@/types";

   export const arendt: Philosopher = {
     slug: "hannah-arendt",                // URL: /philosophen/hannah-arendt
     locale: "de",
     editorial: { isSample: false },       // true bei redaktionellen Beispieltexten
     name: "Hannah Arendt",
     born: { year: 1906, label: "14. Oktober 1906", isoDate: "1906-10-14", place: "Linden (Hannover)" },
     died: { year: 1975, label: "4. Dezember 1975", isoDate: "1975-12-04", place: "New York" },
     orientation: "Politische Philosophie · Phänomenologie",
     summary: "Ein Satz für Karten und die Meta-Beschreibung.",
     biography: ["Absatz 1", "Absatz 2"],
     keyIdeas: [{ title: "…", text: "…" }],
     works: [{ title: "Vita activa", originalTitle: "The Human Condition", year: "1958" }],
     era: "moderne",                        // Slug einer Kategorie der Art „era“
     categories: ["gesellschaft-und-politik"],
     featured: false,                       // true: erscheint auf der Startseite
   };
   ```

2. **Registrieren:** in `src/content/philosophers/index.ts` importieren und in das Array `philosophers` aufnehmen.
3. **Prüfen:** `npm run check`. Die Profilseite, der Eintrag in der Übersicht, die Sitemap und die Zuordnung zu den Themenbereichen entstehen automatisch.

**Wichtig:** Bei Jahren vor Christus ist `year` negativ (z. B. `-469`) und `isoDate` bleibt leer. `isoDate` wird nur gesetzt, wenn der genaue Tag belegt ist.

## Neuen Artikel hinzufügen

1. **Datei anlegen:** `src/content/articles/<slug>.ts`. Der Dateiname entspricht dem Slug.

   ```ts
   import type { Article } from "@/types";

   export const meinArtikel: Article = {
     slug: "was-ist-freiheit",               // URL: /gedanken/was-ist-freiheit
     locale: "de",
     editorial: { isSample: false },
     title: "Was ist Freiheit?",
     subtitle: "Optionaler Untertitel",
     excerpt: "Anreißer, höchstens etwa 160 Zeichen. Er dient auch als Meta-Beschreibung.",
     publishedAt: "2027-01-15",              // ISO-Datum
     author: { name: "Redaktion Denkwelten" },
     categories: ["ethik", "metaphysik"],     // die erste Kategorie erscheint als Überzeile
     tags: ["Freiheit", "Wille"],
     philosophers: ["immanuel-kant"],         // verknüpft den Artikel mit Profilen
     body: [
       { type: "paragraph", text: "Der erste Absatz erhält automatisch eine Initiale." },
       { type: "heading", text: "Zwischenüberschrift" },
       { type: "quote", text: "…", attribution: "Immanuel Kant", source: { work: "…", locator: "AA IV, 421" } },
       { type: "list", items: ["Punkt 1", "Punkt 2"] },
     ],
     sources: [{ author: "Immanuel Kant", work: "Grundlegung zur Metaphysik der Sitten", year: "1785" }],
     featured: false,                         // true: Kandidat für die Startseite
   };
   ```

2. **Registrieren:** in `src/content/articles/index.ts` aufnehmen. Die Reihenfolge spielt keine Rolle, sortiert wird nach Datum.
3. **Prüfen:** `npm run check`.

Verfügbare Blocktypen: `paragraph`, `heading`, `quote` und `list`. Ein neuer Blocktyp wird in `src/types/article.ts` ergänzt und in `src/components/articles/article-body.tsx` dargestellt.

## Neues Zitat hinzufügen

1. Das Zitat in die passende Datei unter `src/content/quotes/` eintragen, z. B. `kant.ts`. Für einen neuen Philosophen eine neue Datei anlegen und in `src/content/quotes/index.ts` registrieren.

   ```ts
   {
     id: "kant-gms-zweck-an-sich",            // eindeutig, sprechend
     locale: "de",
     philosopher: "immanuel-kant",            // Slug des Philosophenprofils
     text: "Deutscher Wortlaut",
     rendering: "original",                  // "original" oder "editorial" (eigene Übersetzung)
     original: { text: "…", language: "grc" }, // nur bei Übersetzungen
     source: { author: "Immanuel Kant", work: "Grundlegung zur Metaphysik der Sitten", year: "1785", locator: "AA IV, 429" },
     categories: ["ethik", "aufklaerung"],
     note: "Optionaler Hinweis zur Überlieferung.",
     featured: false,
   }
   ```

2. `npm run check` ausführen.

**Ohne überprüfbare Quelle (Werk und Stelle) wird kein Zitat aufgenommen.** Weitere Regeln, etwa zu Übersetzungen, Kürzungen und Fehlzuschreibungen, stehen in [docs/CONTENT_GUIDELINES.md](docs/CONTENT_GUIDELINES.md).

## Weitere Dokumentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): Architektur, Rendering, Designsystem, SEO, Barrierefreiheit und geplante Erweiterungen
- [docs/PROJECT_STRUCTURE.md](docs/PROJECT_STRUCTURE.md): jede Datei und jeder Ordner im Detail
- [docs/CONTENT_GUIDELINES.md](docs/CONTENT_GUIDELINES.md): redaktionelle Richtlinien und Quellenregeln
