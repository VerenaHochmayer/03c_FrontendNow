# FrontendNow – Team ClubMates

Verena Hochmayer • Luca Steuernagel
<br>Repository: https://github.com/VerenaHochmayer/03c_FrontendNow


Konferenzseite für die fiktive zweitägige Web-Frontend-Konferenz **FrontendNow**.
Im Mittelpunkt stehen Übersichtlichkeit und ein persönlicher Timetable („Mein
Programm“), der auch offline verfügbar ist.

Umgesetzt mit Nuxt 4, TypeScript und Tailwind CSS v4. Die Daten kommen aus der
statischen Datei `data/conference-data.json`, ein Backend gibt es nicht.

## Voraussetzungen

- [Node.js](https://nodejs.org/) 22.22 / 24.15 oder neuer (von Nuxt 4.6 vorausgesetzt)
- npm (wird mit Node.js installiert)

## Setup

Abhängigkeiten installieren:

```bash
npm install
```

Dabei führt `postinstall` automatisch `nuxt prepare` aus und erzeugt die Typen in `.nuxt/`.

## Starten

Entwicklungsserver auf [http://localhost:3000](http://localhost:3000):

```bash
npm run dev
```

## Weitere Befehle

| Befehl | Zweck |
|---|---|
| `npm run generate` | Statische Seite erzeugen (Ausgabe in `.output/public`) |
| `npm run build` | Produktions-Build erstellen |
| `npm run preview` | Produktions-Build lokal ansehen |
| `npm run lint` | Code mit ESLint prüfen |
| `npm run lint:fix` | ESLint-Probleme automatisch beheben, soweit möglich |
| `npm run typecheck` | Typprüfung inkl. `.vue`-Dateien (`vue-tsc`) |
| `npm run check` | ESLint + Typprüfung, läuft auch als Pre-Commit-Hook und in der CI |

## Projektstruktur

```
src/                        # Quellcode 
├── assets/styles/main.css  # Tailwind + Einbindung der Design Tokens
├── components/
│   ├── base/               # generische Bausteine (BaseTag …)
│   ├── layout/             # Seitengerüst (LayoutHeader, LayoutNavigation …)
│   └── features/           # sessions/, speakers/, my-program/, rooms/
├── composables/            # Logik, z. B. useConferenceData()
├── layouts/                # default.vue
├── pages/                  # Routen
├── public/                 # statische Dateien
└── types/                  # TypeScript-Typen zum Datenschema
tokens/tokens.css           # Design Tokens (primitiv + semantisch)
data/conference-data.json   # Konferenzdaten (schreibgeschützt)
docs/                       # Branding, ADRs, State-Management-Konzept, Prozessdoku
```

Komponenten werden von Nuxt automatisch importiert. Der Name ergibt sich aus dem
Ordner, z. B. `components/base/Tag.vue` → `<BaseTag>` und
`components/features/sessions/Card.vue` → `<SessionsCard>`.

## Rendering

Jede Route hat eine eigene Rendering-Strategie, festgelegt in `routeRules` in der
[nuxt.config.ts](nuxt.config.ts). Die Begründung steht im
[Rendering-ADR](docs/schritt2/01-rendering-strategie-adr.md).

| Route | Strategie |
|---|---|
| `/sessions` (Übersicht mit Filtern) | SSG, Filter wirken im Browser |
| `/sessions/[id]` (Infokarte Event) | SSG |
| `/speakers`, `/speakers/[id]` | SSG |
| `/hallenplan`, `/hallenplan/[id]` | SSG ([Hallenplan-ADR](docs/schritt4/01-hallenplan-adr.md)) |
| `/mein-programm` | CSR (Daten nur im `localStorage`) |

**Session-Übersicht:** Die Seite wird beim Build einmal mit allen 20 Sessions als
HTML erzeugt. Die Filter (Tag, Läuft um, Raum, Track, Level, Speaker, UND-verknüpft)
laufen über `useSessionFilter()` im Browser und funktionieren dadurch sofort und
auch offline. Der Filterzustand steht in der URL, z. B.
`/sessions?day=2026-09-16&level=Fortgeschritten`, sodass gefilterte Ansichten
teilbar sind. Weil das vorgerenderte HTML keine Filter kennt, greifen sie bei einem
geteilten Link erst, sobald die Seite im Browser geladen ist.

Mit `npm run generate` entstehen alle Seiten als statische Dateien in `.output/public`.

## Dokumentation

**Schritt 1**
- [A. Branding & Design Tokens](docs/schritt1/01-branding-design-tokens.md)
- [B. Architektur-ADR: Komponenten- & Ordnerstruktur](docs/schritt1/02-architektur-adr.md)
- [C. State-Management-Konzept](docs/schritt1/03-state-management-konzept.md)
- [D. Technologie-ADR: Projekt-Setup](docs/schritt1/04-technologie-adr.md)

**Schritt 2**
- [Rendering-ADR](docs/schritt2/01-rendering-strategie-adr.md)

**Schritt 4**
- [Hallenplan-ADR](docs/schritt4/01-hallenplan-adr.md)
- [AI-LOG Hochmayer](docs/schritt4/AI-LOG-Hochmayer.md)
- [AI-LOG Steuernagel](docs/schritt4/AI-LOG-Steuernagel.md)

## Hinweis zur Commit-Historie

Die folgenden 10 Commits vom 27. und 29.11.2026 stehen in der Historie unter dem
Autor „Your Name“, weil Git auf dem verwendeten Rechner noch nicht mit Namen
eingerichtet war. Sie stammen alle von **Verena Hochmayer** (Aufgabe A und ihr AI-LOG):

| Commit | Nachricht |
|---|---|
| `e2acfc3` | A: Filter 'läuft um' (at) in useSessionFilter |
| `fbbb9cc` | docs: AI-LOG Schritt 4 Hochmayer (Einträge 1-2) |
| `126ffdc` | A: Komponente RoomPlan (Raumplan als Raum-Filter) |
| `e849f40` | docs: Raumplan-Entwurf und AI-LOG Eintrag 3 |
| `cb80909` | A: Uhrzeit-Feld 'Läuft um' in der FilterBar |
| `68b74bd` | docs: AI-LOG Eintrag 4 |
| `569b5b9` | A: alten Uhrzeit-Filter entfernen, isRunningAt zentral |
| `202b43b` | A: Jetzt-Button, laufende Session im Raumplan, Raumplan auf Programm-Seite |
| `ed88f8f` | docs: AI-LOG Eintrag 5, Prüfmethode Eintrag 3 nachgetragen |
| `82bacc1` | docs: AI-Reflexion Hochmayer im README |

## AI-Reflexion

### Verena Hochmayer

**i. Was hat mich beim AI-Einsatz am meisten überrascht?**

Am meisten überrascht hat mich, dass die wichtigsten Fehler nicht der Linter gefunden hat, sondern mein Test im Browser. Der AI-Code für das Feld „Läuft um“ war fehlerfrei laut ESLint und `tsc`, trotzdem war die Uhrzeit neben dem Button „Jetzt“ abgeschnitten, und nach „Jetzt“ sprang die Auswahl in :07, :22, :37 statt in Viertelstunden. Beim Testen ist mir auch aufgefallen, dass die zwei Felder „Uhrzeit“ und „Läuft um“ nebeneinander verwirren. Positiv überrascht hat mich, dass die Entscheidung für den Raumplan aus `<button>`-Elementen statt aus einem SVG nicht aus generiertem Code kam, sondern aus einer Theoriefrage zur Tastaturbedienung, die ich vorher beantworten musste.

**ii. Eine Stelle, an der ich einen AI-Vorschlag abgelehnt oder stark verändert habe**

Für den Filter „Läuft um“ hat die AI vorgeschlagen, Uhrzeiten vor dem Vergleich in Minuten umzurechnen (`9:00` → 540), weil ein Textvergleich bei `"9:00"` falsch rechnet. Das habe ich abgelehnt. Auslöser war mein eigener Test in der Konsole (`"9:00" < "10:15"` ergibt `false`) und der Blick in die Daten: Alle Zeiten haben dort das Format `HH:MM` mit führender Null, und der Wert aus der URL wird über `TIME_PATTERN` nur in diesem Format angenommen. Damit reicht der direkte Textvergleich `startTime <= X < endTime`, und der Code bleibt kürzer. An einer anderen Stelle ist die AI von meinem Prompt abgewichen (`allowedValues` wurde zu `isAllowed`). Das habe ich nur übernommen, weil es begründet war und mir vor der Umsetzung gezeigt wurde.

**iii. Wo würde ich AI künftig bewusst nicht einsetzen?**

Bei Gestaltungsentscheidungen. Den Grundriss für den Raumplan habe ich selbst gezeichnet (`docs/schritt4/raumplan-entwurf.png`). Die Daten enthalten nur Name und Kapazität der Räume, nicht ihre Lage. Eine AI müsste die Anordnung also erfinden. Was weggelassen wird, wie groß der Hauptsaal im Vergleich zu Saal C wirkt und wie der Plan am Handy lesbar bleibt, sind Entscheidungen, die ich aus meinem Design-Wissen treffen will und für die ich gegenüber dem Team geradestehen kann. Die AI hat danach nur die Logik umgesetzt: Auswahl, Tastatur und Filter.

### Luca Steuernagel

**i. Was hat mich beim AI-Einsatz am meisten überrascht?**
Wie viele kleine Fehler AI dann doch wieder macht. Gerade bei der Einrichtung vom Lint Gate gab es einen Fehler, der
erst aufgefallen ist, als ich das Repository noch mal im Browser angeschaut habe. Obwohl Claude Tests gelaufen hat und auch
die Testcases angeblich erfolgreich waren.

**ii. Eine Stelle, an der ich einen AI-Vorschlag abgelehnt oder stark verändert habe**
Ich glaub das gabs hauptsächlich in Design Entscheidungen, weil ich gewisse Gestaltungsoptionen nicht schön fand.
Da ich wenig Erfahrung in Progressive Web Entwicklung habe und wir nicht so wirklich die Zeit haben, und das alles beizubringen, 
bin ich sehr darauf angewiesen zu vertrauen, dass das, was Claude AI macht, 
schon grundlegend richtig ist.

**iii. Wo würde ich AI künftig bewusst nicht einsetzen?**
Theoretisch bei allem, was einen kreativen Schaffungsprozess voraussetzt, insbesondere bei Gestaltung und Design. Ich fine programmieren ohne AI auch so viel cooler.
Kommt halt drauf an wie viel Zeit man hat.

### Gemeinsame Schlussbemerkung

Einig sind wir uns, dass AI bei Gestaltung und Design nicht entscheiden soll. Der Grundriss des Raumplans ist 
deshalb bewusst von Hand entstanden. Ebenso haben wir beide erlebt, dass grüne automatische Prüfungen nicht reichen: 
Bei Verena hat erst der Test im Browser das abgeschnittene Uhrzeit-Feld gezeigt, bei Luca erst der Blick auf GitHub 
die fehlgeschlagene CI, obwohl lokal alle Tests durchliefen. 
Unterschiedlich ist, wie weit wir der AI vertrauen: Verena prüft Vorschläge mit eigenen Tests und lehnt sie auch ab, 
Luca verlässt sich bei Themen ohne eigene Erfahrung wie der PWA stärker darauf, dass der Vorschlag grundsätzlich stimmt.
