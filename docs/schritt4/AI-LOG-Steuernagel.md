# AI-LOG – Luca Steuernagel (Schritt 4)
Gemeinsame Aufgaben: Auswahl der Erweiterung (A), Test des Linter-Gates (B), Schlussbemerkung der Reflexion (D)

Eigene Aufgaben:
B (Person 2): Linter als Qualitäts-Gate (ESLint-Regeln, Pre-Commit-Hook oder CI-Check)
D: eigene Antworten auf die Reflexionsfragen

### 1
- **Datum:** 29.11.2026
- **Tool:** Claude Code
- **Prompt:** „Unser ADR gibt vor, dass die Filter in "Programm" und "Mein Programm" gleich dargestellt sind. Baue die Raumplan Logik deshalb noch in mein-programm.vue ein. Bei der Aufgabe handelt es sich um ein neues Feature, was vorher noch nicht angedacht war. Deswegen kommt es nicht in den vorherigen ADRs vor. Ich möchte, dass oben in der Navigationsbar ein weiterer Tab ist, der "Hallenplan" heißt. Wenn man auf diesen Tab klickt, soll man auf eine Seite kommen, mit dem Raumplan-entwurf. Dort soll man dann auf die einzelnen Räume klicken, und zu einer übersicht der Vorträge kommen, die in diesem Raum stattfinden. Die Übersicht ist dann wieder ähnlich wie bei den Speakern. Man sieht wieder die einzelnen Karten der Vorträge, kann auf diese drauf klicken oder sie zu seinem Programm hinzu fügen“
- **Zweck:** Zwei Dinge: (1) Der Raumplan stand nur auf „Programm“, das Architektur-ADR verlangt aber, dass die Filter in „Programm“ und „Mein Programm“ gleich dargestellt sind. (2) Der Grundriss soll zusätzlich als eigene Seite „Hallenplan“ zur Orientierung vor Ort dienen, mit einer Vortragsübersicht pro Raum. Der Hallenplan ist ein neues Feature und nicht Teil von A (A ist der Filter „Läuft um“).
- **Übernommen:** Raumplan in `mein-programm.vue`, dort zeigt er die laufende Session pro Raum nur aus den gemerkten Sessions (der Raumplan bekam dafür die Sessions als Prop). Menüpunkt „Hallenplan“ zwischen „Speaker“ und „Mein Programm“, Seiten `/hallenplan` und `/hallenplan/[id]` (SSG wie die Speaker-Profile, in `routeRules` eingetragen), neue Komponente `RoomsDetail` in `features/rooms/` (aufgebaut wie `SpeakersProfile`: Vorträge nach Tag als `SessionsCard` mit Link und Merken-Button) und die Abfrage `getSessionsByRoom()` in `useConferenceData()`.
- **Korrigiert/Abgelehnt:** (1) Mit „Raumplan-Entwurf“ meinte ich den nachgebauten Grundriss, nicht das PNG. Die AI hat das richtig als die bestehende Komponente verstanden und sie um einen Link-Modus erweitert, statt den Grundriss ein zweites Mal zu bauen. (2) Zwei Ergänzungen der AI über den Prompt hinaus, übernommen: In der PWA-Konfiguration (`ignoreURLParametersMatching` in `nuxt.config.ts`) stand noch der alte Filter-Key `time` statt `at`, Links mit `?at=…` hätten offline nicht die vorgerenderte Seite bekommen. Und mit vier Menüpunkten ist „Mein Programm“ am Handy in sich umgebrochen, jetzt rutscht der Menüpunkt als Ganzes in eine zweite Zeile. (3) Den Raumplan in „Programm“ und „Mein Programm“ habe ich später wieder entfernt, der Grundriss steht jetzt nur noch im Hallenplan.
- **Prüfmethode:** Linter (`npx eslint .`, keine Fehler) und Typprüfung (`tsc --noEmit`, keine Fehler; prüft nur `.ts`-Dateien). Runtime-Check durch die AI im Browser: Hallenplan zeigt vier Raum-Links, Saal B öffnet `/hallenplan/room-b` mit 6 Vorträgen nach Tag, „Zu Mein Programm hinzufügen“ funktioniert, `/mein-programm?day=2026-09-15&at=10:30` zeigt im Raumplan nur die gemerkte Session, Handy-Ansicht (375 px) ohne horizontales Scrollen. Mein eigener Runtime-Check mit `npm run dev` zeigte zuerst noch die alte Version. Ursache war laut AI ein Service Worker aus einem alten Build auf `localhost:3000`, der die Seiten aus dem Cache lieferte.

### 2
- **Datum:** 29.11.2026
- **Tool:** Claude Code
- **Prompt:** „Können wir die Raum Grafik aus der Programm Seite bzw. der Mein Programm seite entfernen und nur den Raum Filter Auswahl Button lassen? Oder bricht das dann die Aufgabenstellung aus dem Dokument?“ und nach der Antwort der AI: „Alles klar. Dann machen wir das so. Kannst du bitte den Raumplan rausnehmen aus mein Programm und Programm sowie den toten Code entfernen?“
- **Zweck:** Auf „Programm“ und „Mein Programm“ soll als Raum-Filter nur das Dropdown „Raum“ bleiben, der Grundriss nur im Hallenplan stehen. Vorher wollte ich klären, ob A danach noch erfüllt ist. Der „3. Punkt“ aus der Antwort der AI: den Hallenplan in einem eigenen ADR und im AI-LOG als Weiterentwicklung kennzeichnen, nicht als Teil von A.
- **Übernommen:** Die Einschätzung der AI: A bleibt erfüllt, weil A der Filter „Läuft um“ ist; die Filter sind auf beiden Seiten weiter gleich (Architektur-ADR); Code und AI-LOG müssen danach wieder übereinstimmen. Umsetzung: Raumplan aus `sessions/index.vue` und `mein-programm.vue` entfernt. Die Komponente ist von `sessions/RoomPlan.vue` nach `rooms/Plan.vue` (`RoomsPlan`) verschoben, weil sie nichts mehr mit dem Session-Filter zu tun hat, und enthält nur noch den Grundriss mit Links. Entfernt als toter Code: Filter-Buttons mit `aria-pressed`, `toggleRoom`, die Anzeige der laufenden Session pro Raum (`runningByRoom`) und die Props `selectedRoom`, `day`, `at`, `sessions`, `linkRooms`. `isRunningAt()` wird nur noch vom Filter „Läuft um“ genutzt und ist nicht mehr exportiert. Neu: `docs/schritt4/01-hallenplan-adr.md` und Verweise im README (Ordner `rooms/`, Hallenplan-Routen, Abschnitt Schritt 4).
- **Korrigiert/Abgelehnt:** Die Anzeige „welche Session läuft gerade in welchem Raum“ entfällt bewusst, dieselbe Information liefert der Filter „Läuft um“ als Liste. Den Grund für das Entfernen im ADR formuliere ich selbst (siehe „Bewusst nicht mit AI erzeugt“).
- **Prüfmethode:** Linter (`npx eslint .`, keine Fehler), Typprüfung (`tsc --noEmit`, keine Fehler), Suche nach Resten (`RoomPlan`, `selectedRoom`, `runningByRoom`, `link-rooms`: keine Treffer in `src`). Runtime-Check durch die AI im Browser: `/sessions` und `/mein-programm` ohne Raumplan, Filterleiste vorhanden; `/sessions?day=2026-09-15&at=10:30` zeigt weiter „3 von 20 Sessions“; im Hallenplan öffnet der Hauptsaal per Tastatur-Fokus und Enter `/hallenplan/main-hall` mit 3 Vorträgen.

### 3
- **Datum:** 29.11.2026
- **Tool:** Claude Code
- **Prompt:** „Bitte kümmere dich jetzt um Aufgabe B. Welche Entscheidungen müssen dafür von mir getroffen werden?“ Die AI hat vier Entscheidungen zur Auswahl gestellt, meine Antworten: Hook + CI, `simple-git-hooks`, Typprüfung mit `vue-tsc`, Dokumentation als Nachtrag im Technologie-ADR.
- **Zweck:** Aufgabe B: ESLint so einrichten, dass es als Qualitäts-Gate für AI-generierten und handgeschriebenen Code wirkt und Commits mit Fehlern tatsächlich blockiert, nicht nur warnt.
- **Übernommen:** Regeln in `eslint.config.mjs`, alle als `error`: `@typescript-eslint/no-explicit-any` (gegen `any`), `@typescript-eslint/no-unused-vars` und `@typescript-eslint/no-magic-numbers` (gegen typische AI-Code-Smells), dazu `no-console` und `no-debugger`. Neue Scripts `typecheck` (`nuxi typecheck` mit `vue-tsc`) und `check` (Lint + Typprüfung). Pre-Commit-Hook über `simple-git-hooks` (`"pre-commit": "npm run check"` in `package.json`, eingerichtet per `postinstall`). CI-Workflow `.github/workflows/lint.yml` mit denselben Prüfungen. Nachtrag im Technologie-ADR, zwei neue Befehle im README.
- **Korrigiert/Abgelehnt:** Die neuen Regeln haben 8 Fehler im bestehenden Code gefunden, alle Magic Numbers: `padStart(2, …)` in der FilterBar, `+ 2` für die Raster-Spalte im Timetable und `200`, `60 * 60 * 24 * 365` in der PWA-Konfiguration (`nuxt.config.ts`). Die AI hat sie durch benannte Konstanten ersetzt (`TWO_DIGITS`, `FIRST_ROOM_COLUMN`, `HTTP_OK`, `ONE_YEAR_IN_SECONDS`), statt die Regel für diese Dateien abzuschalten. 0, 1 und −1 sind bewusst erlaubt, sonst würde fast jede Schleife oder Index-Rechnung anschlagen.
- **Prüfmethode:** `npm run lint` und `npm run typecheck` ohne Fehler (vorher lief keine Typprüfung für `.vue`-Dateien). Zwei absichtlich fehlerhafte Commits, beide geblockt (siehe Nachweis unten). Die Fehler wurden danach wieder entfernt und nicht committet. Der CI-Workflow ist erst nach dem nächsten Push auf GitHub prüfbar.

## Nachweis Linter-Gate (B)
Test am 29.11.2026, durchgeführt von der AI im Projekt.

**Test 1: ESLint.** Neue Datei `src/composables/gateTest.ts` mit `any`, einer ungenutzten Variable und der Zahl `60`, dann `git commit -m "test: absichtlich fehlerhafter Commit"`:

```
> check
> npm run lint && npm run typecheck
> lint
> eslint .
src/composables/gateTest.ts
  2:38  error  Unexpected any. Specify a different type                                           @typescript-eslint/no-explicit-any
  3:9   error  'unused' is assigned a value but never used. Allowed unused vars must match /^_/u  @typescript-eslint/no-unused-vars
  4:18  error  No magic number: 60                                                                @typescript-eslint/no-magic-numbers
✖ 3 problems (3 errors, 0 warnings)
```
`git commit` endet mit Exit-Code 1, `git log` zeigt danach weiter den vorherigen Commit `9ae453d`.

**Test 2: Typprüfung.** In `src/pages/hallenplan/[id].vue` `<RoomsDetail :room="room.name" />` statt `:room="room"` (Text statt Raum-Objekt), ESLint findet das nicht:

```
> lint
> eslint .
> typecheck
> nuxi typecheck
src/pages/hallenplan/[id].vue(19,17): error TS2322: Type 'string' is not assignable to type 'Room'.
```
Auch hier Exit-Code 1, kein neuer Commit.

## Bewusst nicht mit AI erzeugt
- **Stelle:** Hallenplan ADR: mein Grund für das Entfernen vom Raumplan im Filter.
- **Begründung:** Ich wollte selbst verstehen, was dort passiert und warum.
