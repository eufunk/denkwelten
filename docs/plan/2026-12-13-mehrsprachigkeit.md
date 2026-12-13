# Plan für den 13. Dezember 2026: Mehrsprachigkeit (DE · EN · RU)

**Ziel:** Denkwelten erscheint künftig in drei Sprachen: **Deutsch, Englisch und Russisch**.

**Umfang heute:**

1. Alle vorhandenen Texte ins Englische und Russische übertragen.
2. Eine Umschaltmöglichkeit zwischen den drei Sprachen einbauen.

**Ausgangslage:** Commit `4961c9d` (Projektgrundgerüst). Die Inhalte sind einsprachig (Deutsch). `Locale` ist als `"de" | "en"` vorbereitet, und jeder Inhalt trägt bereits ein Feld `locale`.

---

## 1. Entscheidungen vorab

Diese drei Punkte bitte vor dem Start bestätigen. Die Empfehlung ist jeweils fett markiert.

| # | Frage | Optionen | Empfehlung |
|---|-------|----------|------------|
| E1 | Bekommt auch Deutsch ein Sprachpräfix in der URL? | a) alle mit Präfix: `/de/…`, `/en/…`, `/ru/…` · b) Deutsch ohne Präfix, nur `/en/…` und `/ru/…` | **a)** Die Seite ist noch nicht öffentlich, es gibt also keine alten URLs zu schützen. Alle drei Sprachen werden gleich behandelt, und die Logik bleibt einfacher. |
| E2 | Werden Pfadsegmente und Slugs übersetzt (z. B. `/en/thinkers/socrates`)? | a) heute gleiche Pfade in allen Sprachen (`/en/philosophen/sokrates`) · b) sofort übersetzte Pfade | **a) heute**, b) als späterer Schritt (siehe Abschnitt 6). Gleiche Pfade machen den Sprachwechsel trivial: Nur das Präfix wird ersetzt. |
| E3 | Wie werden die Übersetzungen geprüft? | a) Entwurf durch Claude, als „redaktionell zu prüfen“ gekennzeichnet · b) Veröffentlichung erst nach Muttersprachler-Prüfung | **a) für heute**, b) vor dem Livegang. Besonders die russischen Texte sollten von einer Muttersprachlerin oder einem Muttersprachler gegengelesen werden. |

---

## 2. Technisches Konzept

### 2.1 Routing

- Alle Seiten wandern von `src/app/…` nach **`src/app/[lang]/…`**. Das Root-Layout liegt dann in `src/app/[lang]/layout.tsx`, damit `<html lang="…">` pro Sprache stimmt.
- `generateStaticParams` liefert `de`, `en` und `ru`. Alle Seiten werden weiterhin statisch vorgerendert (3 × die bisherigen 37 Seiten).
- **`src/proxy.ts`** leitet Adressen ohne Sprachpräfix (z. B. `/` oder `/zitate`) auf die passende Sprache um. Reihenfolge: gespeicherte Wahl (Cookie) → `Accept-Language` des Browsers → Deutsch.
- `sitemap.ts`, `robots.ts` und `opengraph-image.tsx` werden sprachbewusst.

### 2.2 Oberflächentexte (UI)

- Neuer Ordner **`src/i18n/`**:
  - `config.ts`: `locales = ["de", "en", "ru"]`, `defaultLocale = "de"`, Namen der Sprachen
  - `dictionaries/de.ts`, `en.ts`, `ru.ts`: alle festen Texte (Navigation, Überschriften, „Min. Lesezeit“, Seitentexte von „Über uns“ usw.)
  - `get-dictionary.ts`: lädt das Wörterbuch einer Sprache
- `de.ts` ist die Referenz. `en.ts` und `ru.ts` werden mit `satisfies Dictionary` geprüft, sodass ein fehlender Schlüssel den Build abbricht.
- Kein zusätzliches i18n-Paket nötig. Das entspricht dem Ansatz des offiziellen Next.js-Leitfadens.

### 2.3 Inhalte

| Inhaltstyp | Ablage | Begründung |
|------------|--------|------------|
| Kategorien, Philosophen | Eine Datei pro Eintrag. Übersetzbare Felder als `Record<Locale, …>`, gemeinsame Felder (Lebensdaten, Zuordnungen) nur einmal. | Wenig Text pro Eintrag, keine doppelten Fakten. TypeScript erzwingt alle drei Sprachen. |
| Artikel | Ein Ordner pro Sprache: `content/articles/de/`, `en/`, `ru/`. Gleicher Slug verbindet die Fassungen. | Essays sind lang. Getrennte Dateien bleiben übersichtlich und entsprechen dem Modell gängiger CMS (ein Dokument pro Sprache). |
| Zitate | Gemeinsames Objekt (ID, Philosoph, Stelle, Originaltext). Übersetzung und Art der Textfassung pro Sprache. | Die Quelle ist sprachunabhängig, die Fassung nicht. |

- Die `data/`-Funktionen erhalten einen Parameter `locale` und geben die Inhalte bereits aufgelöst zurück. **Komponenten ändern sich dadurch kaum.**
- Eine Prüfung im Build stellt sicher, dass jeder Artikel in allen drei Sprachen existiert.

### 2.4 Zitate: Regeln für die Übersetzung

- **Kant und Nietzsche** sind auf Deutsch Originalwortlaut, auf Englisch und Russisch dagegen `editorial` (eigene Übersetzung). Der deutsche Originaltext wird dann zusätzlich angezeigt.
- **Griechische und französische Zitate** werden in allen Sprachen aus dem Original übersetzt, nicht aus der deutschen Fassung.
- **Keine Übernahme urheberrechtlich geschützter Übersetzungen**, z. B. bekannter englischer Nietzsche- oder Camus-Ausgaben. Es werden nur eigene Übersetzungen verwendet.
- Werktitel in Quellenangaben werden lokalisiert („Apology 38a“, „Апология Сократа, 38a“). Die Stellenangaben bleiben identisch.

### 2.5 Sprachumschalter

- Komponente `LanguageSwitcher` (`components/navigation/`) im Header neben dem Theme-Schalter sowie im mobilen Menü.
- Darstellung: `DE · EN · RU`. Die aktive Sprache trägt `aria-current`, jeder Link hat `hreflang` und `lang`, und es gibt eine zugängliche Beschriftung („Sprache wählen“ / „Choose language“ / „Выбор языка“).
- Der Wechsel führt auf **dieselbe Seite** in der anderen Sprache (Präfix ersetzen) und speichert die Wahl in einem Cookie für den Proxy.

### 2.6 Formatierung und Typografie

- `formatDate` mit Locale (`de-DE`, `en-GB`, `ru-RU`).
- Epochenangaben: „v. Chr.“ / „BC“ / „до н. э.“ (statt fest im Text als Datenfeld bzw. Formatierungsfunktion).
- **Pluralformen** mit `Intl.PluralRules`. Russisch hat drei Formen (1 философ, 2 философа, 5 философов), deshalb muss `pluralize` umgebaut werden.
- **Anführungszeichen** pro Sprache: „…“ (DE), “…” (EN), «…» (RU). Derzeit ist „…“ in `QuoteCard` fest eingetragen.
- **Schriften:** Cormorant Garamond und Source Serif 4 unterstützen Kyrillisch (geprüft). Es muss nur `subsets: ["cyrillic", "cyrillic-ext"]` in `layout.tsx` ergänzt werden.
- Russische Texte sind oft länger. Navigation, Überschriften und Karten müssen auf Umbrüche geprüft werden.

### 2.7 SEO

- `alternates.languages` (hreflang `de`, `en`, `ru`, `x-default` → `de`) auf jeder Seite über `createPageMetadata()`.
- Open-Graph-`locale`: `de_DE`, `en_US`, `ru_RU`, jeweils mit `alternateLocale`.
- Sitemap mit Sprachalternativen pro URL.
- JSON-LD `inLanguage` pro Sprache.

---

## 3. Arbeitsschritte für heute

### Phase A: Fundament

- [x] A1 · `Locale` auf `"de" | "en" | "ru"` erweitern, `src/i18n/config.ts` anlegen
- [x] A2 · Routen nach `src/app/[lang]/` verschieben, Root-Layout mit `lang`, `generateStaticParams` für Sprachen
- [x] A3 · `src/proxy.ts`: Umleitung ohne Präfix (Cookie → Accept-Language → `de`)
- [x] A4 · Wörterbuch-Struktur mit `de.ts` als Referenz, alle festen Texte aus den Komponenten und Seiten dorthin verschieben
- [x] A5 · `lib/format.ts` locale-fähig: Datum, Epochen, Pluralregeln, Anführungszeichen
- [x] A6 · Interne Links sprachbewusst: Helfer `localizedHref(locale, path)`, alle `href` umstellen (umgesetzt als `localizePath()` in `src/i18n/paths.ts`)
- [x] A7 · Zwischenstand prüfen: `npm run check` und `npm run build`, die deutsche Seite muss unverändert aussehen

### Phase B: Sprachumschalter

- [x] B1 · `LanguageSwitcher` für Desktop und Mobil
- [x] B2 · Cookie setzen und im Proxy auswerten
- [x] B3 · Tastaturbedienung und Screenreader-Beschriftung prüfen (im Markup geprüft: echte Links, `aria-label`, `aria-current`, `lang`/`hrefLang`, ausgeschriebene Sprachnamen für Screenreader; ein Test mit echtem Screenreader steht noch aus)

### Phase C: Inhalte übersetzen (EN und RU)

| Bereich | Umfang | EN | RU |
|---------|--------|----|----|
| UI-Wörterbuch und Seitentexte (Start, Übersichten, Über uns, 404) | ca. 120 Textbausteine | [ ] | [ ] |
| Kategorien | 11 (Leitfrage, Kurztext, Einführung) | [ ] | [ ] |
| Philosophenprofile | 6 (Biografie, zentrale Gedanken, Werke) | [ ] | [ ] |
| Zitate | 20 (Übersetzung, Hinweise, Werktitel) | [ ] | [ ] |
| Essays | 5 (je ca. 500 Wörter) | [ ] | [ ] |

- [x] C1 · Inhaltsmodell umbauen (siehe 2.3), deutsche Texte unverändert übernehmen
- [x] C2 · Englische Fassungen einpflegen
- [x] C3 · Russische Fassungen einpflegen
- [x] C4 · Redaktionelle Kennzeichnung pro Sprache ergänzen („Übersetzung, redaktionell zu prüfen“), siehe E3

### Phase D: SEO, Qualität und Abschluss

- [x] D1 · hreflang, Open-Graph-Locale, Sitemap-Alternativen, JSON-LD `inLanguage`
- [x] D2 · `npm run check` und `npm run build` fehlerfrei, alle Routen in drei Sprachen erreichbar (HTTP-Prüfung)
- [x] D3 · Sichtprüfung pro Sprache: Desktop und Mobil, hell und dunkel, besonders Kyrillisch und Textlängen
- [x] D4 · Dokumentation aktualisieren: README (neue Inhalte in drei Sprachen anlegen), ARCHITECTURE (i18n-Konzept), PROJECT_STRUCTURE (`[lang]`, `i18n/`), CONTENT_GUIDELINES (Übersetzungsregeln, Anführungszeichen, russische Transliteration von Namen)
- [x] D5 · Commit und Push

---

## 4. Abnahmekriterien für heute

- Jede Seite ist unter `/de/…`, `/en/…` und `/ru/…` vollständig in der jeweiligen Sprache erreichbar, ohne deutsche Textreste in EN oder RU.
- Der Sprachumschalter führt auf die gleiche Seite in der anderen Sprache und funktioniert auf Desktop, Mobil und per Tastatur.
- `/` leitet in die bevorzugte Sprache weiter, eine einmal gewählte Sprache bleibt erhalten.
- Alle Zitate tragen in jeder Sprache die korrekte Quellenangabe und die richtige Kennzeichnung (Original oder Übersetzung).
- TypeScript, ESLint und Build laufen fehlerfrei. Alle Seiten sind statisch vorgerendert.
- Jede Seite hat korrekte hreflang-Angaben, und `<html lang>` stimmt.

## 5. Risiken

| Risiko | Gegenmaßnahme |
|--------|---------------|
| Übersetzungsqualität, besonders philosophische Fachbegriffe im Russischen | Etablierte Fachterminologie verwenden (z. B. «категорический императив», «вечное возвращение»), Kennzeichnung nach E3, Prüfung vor dem Livegang |
| Urheberrecht bei Zitatübersetzungen | Nur eigene Übersetzungen, siehe 2.4 |
| Großer Umbau (Verschieben aller Routen) | In Phase A erst die Struktur umbauen und prüfen, dann übersetzen |
| Längere Texte sprengen das Layout | Sichtprüfung in Phase D, gegebenenfalls `hyphens: auto` mit `lang` |
| Zeitbedarf für die Übersetzung (ca. 15.000 Wörter insgesamt) | Reihenfolge C2 vor C3. Wenn die Zeit knapp wird, sind UI, Kategorien und Profile wichtiger als die Essays. |

## 6. Später (nicht heute)

- Übersetzte Pfadsegmente und Slugs (`/en/thinkers/socrates`, `/ru/filosofy/sokrat`) mit Weiterleitungen
- Sprachspezifische Open-Graph-Bilder
- Prüfung aller Übersetzungen durch Muttersprachler und anschließend Entfernen der Prüf-Kennzeichnung
- Übersetzungs-Workflow mit CMS (ein Dokument pro Sprache, Status „übersetzt / geprüft“)
- Teilweise übersetzte Inhalte mit Fallback auf Deutsch (für künftige Artikel, die nicht sofort in allen Sprachen vorliegen)

---

## 7. Stand am Ende des Tages

Alle Phasen A bis D sind umgesetzt.

- **Build:** 111 Seiten statisch vorgerendert (alle Seiten × 3 Sprachen); `npm run check` fehlerfrei.
- **HTTP-Prüfung:** alle Übersichts- und Detailseiten in `de`, `en`, `ru` mit 200. `/` und Pfade ohne Präfix werden per 307 weitergeleitet (Cookie → `Accept-Language` → `de`). Unbekannte Pfade liefern die sprachspezifische 404-Seite mit Status 404.
- **Textreste:** automatischer Scan aller EN- und RU-Seiten ohne deutsche Oberflächen- oder Inhaltstexte (deutsche Originalzitate mit `lang="de"` und Ortsnamen ausgenommen).
- **SEO:** hreflang (inkl. `x-default`), `og:locale` / `og:locale:alternate`, Sitemap mit Alternativen, JSON-LD mit `inLanguage`.
- **Sichtprüfung:** Desktop (1024 und 1280 px) und Mobil (390 px), hell und dunkel, alle drei Sprachen. Dabei fiel ein Umbruch der russischen Navigation auf; behoben (`whitespace-nowrap`, Untertitel der Wortmarke erst ab `2xl`).

**Abweichungen vom Plan**

- Open-Graph-Bilder gibt es bereits je Sprache (`/de/opengraph-image` usw.). Weil die eingebaute Schrift keine kyrillischen Zeichen enthält, zeigt das russische Bild die englischen Texte. Eine eigene Schriftdatei für das Bild bleibt offen.
- Unbekannte **Slugs** bekannter Bereiche (z. B. `/en/philosophen/unbekannt`) liefern weiterhin Status 200 mit `noindex` (Verhalten unter Cache Components, siehe ARCHITECTURE.md).

**Offen für die Prüfung vor dem Livegang**

- Muttersprachliche Prüfung aller EN- und RU-Texte; danach `unreviewedTranslation` entfernen.
- Russische Typografie: Die Texte verwenden derzeit den Halbgeviertstrich (–); im Russischen üblich ist der Geviertstrich (—). Bei der Prüfung vereinheitlichen.
- Griechische und französische Originalzitate sowie Stellenangaben gegen eine Textausgabe prüfen.

