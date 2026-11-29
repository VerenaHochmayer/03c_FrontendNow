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

## Bewusst nicht mit AI erzeugt
- **Stelle:** Hallenplan ADR, mein Grund für das Entfernen vom Raumplan im Filter.
- **Begründung:** 
