# Redaktionelle Richtlinien

Denkwelten lebt von Vertrauen. Leserinnen und Leser müssen sich darauf verlassen können, dass ein Zitat wirklich so gesagt wurde und dass Deutung als Deutung erkennbar ist. Diese Richtlinien gelten für alle Inhalte in `src/content/`, in allen drei Sprachen (Deutsch, Englisch, Russisch).

---

## 1. Grundsätze

1. **Belegt statt behauptet.** Jede Zuschreibung braucht eine überprüfbare Quelle.
2. **Transparenz.** Redaktionelle Texte, Übersetzungen und Kürzungen werden gekennzeichnet.
3. **Verständlich, nicht vereinfacht.** Fachbegriffe werden erklärt, Positionen nicht verfälscht.
4. **Darstellen, nicht verkünden.** Strittige Deutungen werden als solche benannt („umstritten ist …“, „eine verbreitete Lesart …“).

---

## 2. Zitate

### Pflichtangaben

| Feld        | Anforderung                                                                                     |
| ----------- | ----------------------------------------------------------------------------------------------- |
| `original`  | Wortlaut in der Originalsprache mit Sprachcode (`de`, `grc`, `la`, `fr`, `en` …).               |
| `source.work` | Werktitel je Sprache (`{ de, en, ru }`) in der dort üblichen Form; der Originaltitel gehört in `originalTitle`. |
| `source.locator` | **Genaue Stelle** nach der in der Forschung üblichen Zählung (siehe unten). Sprachneutral, außer Bezeichnungen wie „Aph.“ / “Aph.” / «афоризм». |
| `translations` | Fassung je Sprache. In der Originalsprache bleibt `text` leer, dort wird `original.text` gezeigt. |

Ob ein Zitat als „Originalwortlaut“ oder „Redaktionelle Übersetzung“ erscheint, ergibt sich aus `original.language` und der Anzeigesprache. Ein separates Feld dafür gibt es nicht.

### Übliche Stellenangaben

| Autor / Werk            | Zählung                          | Beispiel                     |
| ----------------------- | -------------------------------- | ---------------------------- |
| Platon                  | Stephanus-Paginierung            | `Apologie 38a`               |
| Aristoteles             | Bekker-Paginierung               | `Metaphysik I 1, 980a21`     |
| Kant                    | Akademie-Ausgabe (Band, Seite)   | `AA IV, 421`                 |
| Nietzsche               | Werk und Aphorismus / Abschnitt  | `Die fröhliche Wissenschaft, Aph. 125` |
| Moderne Werke           | Kapitel oder Abschnitt (Seitenzahlen hängen von der Ausgabe ab) | `Kapitel I`        |

### Regeln

- **Keine erfundenen Zitate.** Was sich nicht am Text belegen lässt, wird nicht aufgenommen.
- **Keine „geflügelten Worte“ als Zitate ausgeben.** Ist eine verbreitete Fassung eine spätere Zuspitzung oder Paraphrase, wird der **belegte Wortlaut** zitiert und die verbreitete Form im Feld `note` erklärt.
  - Beispiel: „Ich weiß, dass ich nichts weiß“ steht so nicht bei Platon. Zitiert wird *Apologie 21d*.
  - Beispiel: „Wer ein Warum zum Leben hat, erträgt fast jedes Wie“ ist eine Paraphrase (bekannt durch Viktor E. Frankl). Zitiert wird *Götzen-Dämmerung, Sprüche und Pfeile 12*.
- **Sprecher beachten.** Sagt eine literarische Figur den Satz (z. B. „der tolle Mensch“ bei Nietzsche oder Sokrates in Platons Dialogen), wird das in `note` vermerkt.
- **Kürzungen** werden mit `[…]` markiert und in `note` erwähnt.
- **Rechtschreibung** historischer deutscher Texte darf behutsam modernisiert werden („todt“ → „tot“), Wortlaut und Zeichensetzung bleiben erhalten.
- **Übersetzungen** aus urheberrechtlich geschützten Ausgaben werden nicht übernommen. Alle Fassungen in `translations` sind eigene, redaktionelle Übersetzungen aus dem Original (nicht aus einer anderen Übersetzung, wo es sich vermeiden lässt).
- **Urheberrecht:** Bei Autorinnen und Autoren, die vor weniger als 70 Jahren gestorben sind, sind nur kurze Zitate im Rahmen des Zitatrechts zulässig (§ 51 UrhG): mit Quellenangabe und eingebettet in einen eigenen Zusammenhang.

---

## 3. Philosophenprofile

- **Lebensdaten:** Nur gesicherte Daten. Unsichere Angaben werden markiert („um 469 v. Chr.“, „428/427 v. Chr.“). `isoDate` wird nur bei tagesgenau belegten Daten gesetzt.
- **Biografie:** drei bis fünf Absätze, sachlich. Sie benennt auch die Quellenlage (bei Sokrates etwa die Überlieferung durch Dritte).
- **Zentrale Gedanken:** drei bis fünf, jeweils mit einem prägnanten Titel und zwei bis drei Sätzen.
- **Werke:** die wichtigsten Titel mit Erscheinungsjahr. Bei unsicherer Datierung wird das Jahr weggelassen.
- **Ausrichtung:** zwei oder drei Schlagworte, durch „·“ getrennt.
- **Zuordnungen:** `era` ist die primäre Epoche, `categories` sind weitere Epochen oder Disziplinen.

## 4. Artikel und Essays

- **Umfang:** 600 bis 2.000 Wörter. Die Lesezeit wird automatisch berechnet.
- **Aufbau:** ein einleitender Absatz ohne Überschrift (er erhält eine Initiale), danach Abschnitte mit `heading`.
- **Zitate im Text** als `quote`-Block mit `attribution` und `source`. Der Wortlaut muss mit dem Eintrag in der Zitatsammlung übereinstimmen, falls das Zitat dort ebenfalls geführt wird.
- **Indirekte Wiedergabe** wird als solche formuliert („so Kant sinngemäß“).
- **`excerpt`:** ein bis zwei Sätze, höchstens etwa 160 Zeichen. Er dient auch als Meta-Beschreibung.
- **`sources`:** alle verwendeten Primärquellen, gegebenenfalls wichtige Sekundärliteratur.
- **Schlagwörter:** zwei bis fünf, als Substantive in Großschreibung („Freiheit“, „Das Absurde“).

## 5. Kennzeichnung redaktioneller Inhalte

Jeder Inhalt hat das Feld `editorial`:

```ts
editorial: {
  isSample: true,
  note: "Redaktionell verfasster Beispielessay. Zitate sind mit Quellen belegt.",
}
```

- `isSample: true`: Der Text wurde redaktionell als Beispiel- oder Starterinhalt formuliert. Die Seite zeigt automatisch einen Hinweis an.
- `isSample: false`: regulärer, geprüfter Inhalt.
- `unreviewedTranslation: true`: Die Sprachfassung ist eine Übersetzung, die noch nicht muttersprachlich geprüft ist. Die Seite zeigt einen Hinweis an. Nach der Prüfung wird das Feld entfernt.

Für Philosophen und Kategorien stehen in `src/content/editorial.ts` die Kürzel `sample` und `sampleTranslation` bereit.

Alle mitgelieferten Profile, Artikel und Themeneinführungen sind redaktionell formulierte Beispieltexte und entsprechend gekennzeichnet. Alle englischen und russischen Fassungen tragen zusätzlich `unreviewedTranslation: true`. Die Zitate selbst sind Originaltexte oder gekennzeichnete Übersetzungen mit Stellenangabe.

## 6. Sprache und Stil

**Deutsch**

- Neue Rechtschreibung, typografische Anführungszeichen („…“ und ‚…‘), Gedankenstrich (–)
- Werktitel in Fließtexten in Anführungszeichen, in Listen ohne
- Jahreszahlen vor Christus mit „v. Chr.“; „n. Chr.“ nur, wenn es zur Unterscheidung nötig ist
- Geschlechtergerechte Sprache, wo es den Lesefluss nicht stört („Leserinnen und Leser“)

**Englisch**

- Britische Rechtschreibung (`modernise`, `judgement`), passend zum Datumsformat `en-GB`
- Anführungszeichen “…” und ‘…’, Gedankenstrich mit Leerzeichen (–)
- Jahreszahlen vor Christus mit „BC“, ungefähre Angaben mit „c.“

**Russisch**

- Anführungszeichen «…», innen „…“; Gedankenstrich (–)
- Jahreszahlen vor Christus mit „до н. э.“, ungefähre Angaben mit „ок.“
- Namen in der üblichen russischen Schreibweise (Сократ, Иммануил Кант, Альбер Камю), Werktitel nach den eingeführten russischen Übersetzungen

Die Anführungszeichen für ganze Zitate setzt die Darstellung automatisch (`quote()` in `src/lib/format.ts`). Im Text der Zitate stehen deshalb keine äußeren Anführungszeichen.

## 7. Slugs

- Kleinbuchstaben, Wörter durch Bindestriche getrennt
- Umlaute umschreiben: ä → ae, ö → oe, ü → ue, ß → ss
- Slugs sind **in allen Sprachen gleich** und werden aus dem deutschen Namen bzw. Titel gebildet
- Philosophen: üblicher Name (`sokrates`, `immanuel-kant`)
- Artikel: aus dem Titel abgeleitet, ohne Füllwörter am Anfang
- **Einmal veröffentlichte Slugs werden nicht mehr geändert**, weil sie Teil der URL sind. Falls es doch nötig ist, wird eine Weiterleitung in `next.config.ts` (`redirects`) eingerichtet.

## 8. Vorhandene Kategorien

| Slug                         | Titel                         | Art     |
| ---------------------------- | ----------------------------- | ------- |
| `antike`                     | Antike Philosophie            | Epoche  |
| `mittelalter`                | Mittelalterliche Philosophie  | Epoche  |
| `aufklaerung`                | Aufklärung                    | Epoche  |
| `existenzphilosophie`        | Existenzphilosophie           | Epoche  |
| `moderne`                    | Moderne Philosophie           | Epoche  |
| `erkenntnistheorie`          | Erkenntnistheorie             | Disziplin |
| `ethik`                      | Ethik und Moral               | Disziplin |
| `metaphysik`                 | Metaphysik                    | Disziplin |
| `bewusstsein-und-identitaet` | Bewusstsein und Identität     | Disziplin |
| `gesellschaft-und-politik`   | Gesellschaft und Politik      | Disziplin |
| `sinn-des-lebens`            | Sinn des Lebens               | Disziplin |

## 9. Übersetzungen

Deutsch ist die Ausgangssprache. Englische und russische Fassungen werden aus dem Deutschen übertragen; Zitate werden aus der Originalsprache übersetzt.

1. **Vollständigkeit:** Jeder Inhalt existiert in allen drei Sprachen. TypeScript und die Prüfungen in `src/data/` verhindern, dass eine Fassung fehlt.
2. **Gleiche Fakten:** Daten, Zuordnungen, Quellen und Stellenangaben sind in allen Sprachen identisch. Nur Formulierungen werden übertragen.
3. **Sinngemäß, nicht wörtlich:** Ein Essay soll in jeder Sprache wie ein eigenständiger Text lesbar sein. Wortspiele und Redewendungen werden sinngemäß ersetzt. Ein Beispiel ist der Artikel „Eine Schwalbe macht noch keinen Frühling“: Im Englischen heißt er “One Swallow Does Not Make a Spring”, im Russischen «Одна ласточка весны не делает».
4. **Fachbegriffe** in der in der jeweiligen Sprache eingeführten Form (z. B. „kategorischer Imperativ“ / “categorical imperative” / «категорический императив»).
5. **Werktitel** in der eingeführten Übersetzung; gibt es keine, wird der Originaltitel genannt.
6. **Kennzeichnung:** Neue Übersetzungen erhalten `unreviewedTranslation: true`. Die Markierung wird erst nach muttersprachlicher Prüfung entfernt.
7. **Prüfung vor Veröffentlichung:** Die muttersprachliche Prüfung achtet besonders auf Fachterminologie, die Übertragung der Zitate und die Werktitel.

