# D. Technologieentscheidung: Projekt-Setup (ADR)

## Kontext

Trotz der kleinen Datenmenge braucht die Anwendung **mehrere Seitentypen**:
die Programmübersicht als Timetable, eine Speaker-Liste, Infokarten pro Event (20)
und Speaker (18) mit eigenen URLs, den personalisierten Timetable „Mein Programm“
und eine Startseite. Programmübersicht und „Mein Programm“ sind nach Raum, Tag,
Track, Level, Uhrzeit und Speaker filterbar.

Kriterien für die Wahl des Setups:

1. **Routing-Bedarf:** ca. 6 Routen, davon 2 dynamische (`/sessions/[id]`, `/speakers/[id]`)
2. **Team-Erfahrung:** Vue-Grundlagen vorhanden, Einarbeitungszeit knapp
3. **Spätere Anforderungen:** Rendering (Schritt 2) und PWA/Offline (Schritt 3) dürfen nicht verbaut werden
4. **Konfigurationsaufwand:** möglichst wenig Zeit für Tooling bei 2 Personen

## Alternativen

### Option A: Nuxt (gewählt)

- **Vorteile:** Dateibasiertes Routing über `pages/`, Auto-Import von Komponenten
  und Composables, eingebaute Layouts. Die Rendering-Entscheidung bleibt für
  Schritt 2 offen. Von der LV empfohlen.
- **Nachteile:** Konventionen und Auto-Imports müssen erst verstanden werden.
  `localStorage` darf nur im Browser angesprochen werden. Für ca. 40 Detailseiten
  eigentlich ein großes Framework.

### Option B: Vue + Vite + vue-router

- **Vorteile:** Schlankes Setup mit wenig Abstraktion, für ~6 Routen ausreichend.
- **Nachteile:** Routen, Imports, Layouts und Meta-Tags müssen von Hand gepflegt
  werden. Weitere Rendering-Strategien erfordern zusätzliche Werkzeuge.

## Entscheidung

Wir verwenden **Nuxt** (Option A) mit folgendem Tooling:

| Bereich       | Wahl                                   | Begründung                                                         |
|---------------|----------------------------------------|--------------------------------------------------------------------|
| Framework     | Nuxt 4 (Vue 3)                         | Routing, Layouts und Auto-Import passen zu unseren Seitentypen     |
| Quellordner   | `src/` statt `app/` (`srcDir: 'src/'`) | Vorgabe der Aufgabe                                                |
| Sprache       | TypeScript                             | Typen zum Datenschema fangen Tippfehler (z. B. `trackId`) ab       |
| Code-Qualität | `@nuxt/eslint`                         | Einheitlicher Stil ohne eigene Konfiguration (in Schritt 4 verschärft, siehe Nachtrag) |
| Styling       | Tailwind CSS v4                        | Semantische Design Tokens werden per `@theme` zu Klassen           |
| State         | Composables + `useState`               | Reicht für „Mein Programm“, Pinia wäre zusätzlicher Aufwand        |
| Paketmanager  | npm                                    | Bei Node.js dabei                                                  |
| PWA           | `@vite-pwa/nuxt` (Schritt 3)           | Erzeugt Manifest und Service Worker aus der `nuxt.config.ts`, kennt alle vorgerenderten Seiten |

Die Lint-Konfiguration wurde in Schritt 4 zum Qualitäts-Gate verschärft (siehe Nachtrag unten).
Das PWA-Modul wurde in Schritt 3 ergänzt (Begründung: [docs/schritt3/01-pwa-setup.md](../schritt3/01-pwa-setup.md)).
Ein Modul für den Dark Mode folgt im entsprechenden Schritt.

## Konsequenzen

**Positiv**

- Neue Seiten entstehen durch Dateien in `pages/`.
- Wenig Konfiguration lässt Zeit für Funktionen und Übersichtlichkeit.
- Schritt 2 und 3 sind ohne Wechsel des Setups umsetzbar.

**Negativ**

- Einarbeitung in die Nuxt-Konventionen.
- Framework größer als für die Datenmenge nötig.

**Risiken**

- `localStorage`-Zugriffe außerhalb des Browsers führen zu Fehlern
  → nur in `useMyProgram()` und `useTheme()` kapseln.
- Auto-Imports verschleiern die Herkunft von Funktionen
  → klare Namenskonventionen (`use…`, Präfix nach Schicht).

## Nachtrag Schritt 4: Linter als Qualitäts-Gate

**Anlass:** Mit Schritt 4 entsteht ein Teil des Codes mit AI-Unterstützung. Die
Standardregeln von `@nuxt/eslint` lassen typische Schwächen solcher Vorschläge durch:
`any`, ungenutzte Reste und unbenannte Zahlen. Außerdem lief ESLint bisher nur, wenn
jemand daran gedacht hat, und `.vue`-Dateien wurden nie typgeprüft (`vue-tsc` fehlte).

**Entscheidung:** Wir bleiben bei `@nuxt/eslint` (kein Wechsel zu Biome, die
Nuxt-Regeln für Vue und Auto-Imports bleiben erhalten) und ergänzen in
`eslint.config.mjs` eigene Regeln, alle als `error`:

| Regel | Zweck |
|---|---|
| `@typescript-eslint/no-explicit-any` | kein `any`, das die Typprüfung abschaltet |
| `@typescript-eslint/no-unused-vars` | keine ungenutzten Variablen, Imports und Parameter (`_` markiert bewusst ungenutzte) |
| `@typescript-eslint/no-magic-numbers` | Zahlen brauchen einen Namen (0, 1, −1 erlaubt) |
| `no-console`, `no-debugger` | keine vergessenen Debug-Ausgaben |

Geprüft wird an zwei Stellen mit demselben Befehl `npm run check`
(`eslint .` und `nuxi typecheck` mit `vue-tsc`):

| Stelle | Werkzeug | Wirkung |
|---|---|---|
| Pre-Commit-Hook | `simple-git-hooks` (Konfiguration in `package.json`) | Bricht `git commit` bei einem Fehler ab, der Commit entsteht nicht |
| CI | GitHub Actions (`.github/workflows/lint.yml`) | Prüft jeden Push auf `main` und jeden Pull Request, auch wenn der Hook lokal übersprungen wurde |

`simple-git-hooks` statt `husky`, weil eine Zeile in der `package.json` reicht und kein
eigener Ordner nötig ist (passend zu Kriterium 4 „möglichst wenig Konfigurationsaufwand“).
Der Hook wird beim `npm install` über `postinstall` eingerichtet.

**Konsequenzen:**
- Positiv: Fehler fallen vor dem Commit auf, für AI-generierten und handgeschriebenen
  Code gleich. `.vue`-Dateien werden jetzt auch typgeprüft.
- Negativ: Ein Commit dauert einige Sekunden länger (Typprüfung). Drei neue
  devDependencies (`simple-git-hooks`, `typescript`, `vue-tsc`).
- Risiko: Der Hook lässt sich mit `git commit --no-verify` umgehen. Dann schlägt die
  CI fehl. Da wir direkt auf `main` pushen, verhindert sie den Commit nicht, macht ihn
  aber auf GitHub sichtbar.
