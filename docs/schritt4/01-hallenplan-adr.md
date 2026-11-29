# Hallenplan (ADR)

## Kontext

In Schritt 4 haben wir für Aufgabe A eine **zusätzliche Filterfunktion** gewählt: den
Filter „Läuft um“ (Query-Key `at`) mit dem Button „Jetzt“. Er zeigt alle Sessions, die
zu einer gewählten Uhrzeit laufen (`startTime <= X < endTime`).

Im Zuge dessen ist ein Raumplan entstanden: ein vereinfachter Grundriss nach unserem
eigenen Entwurf (`docs/schritt4/raumplan-entwurf.png`, Foyer mit vier Räumen). Zuerst
war er als zweite Bedienung des Raum-Filters auf „Programm“ und „Mein Programm“
gedacht. Dort hat er aber nur das Dropdown „Raum“ wiederholt, das an beiden Stellen
schon vorhanden ist.

Der Grundriss ist trotzdem nützlich: Vor Ort wollen Besucher\*innen wissen, wo ein Raum
liegt und was dort stattfindet. Daraus ist der **Hallenplan** als eigene Seite
entstanden. Er ist ein neues Feature und in den ADRs aus Schritt 1 und 2 nicht
vorgesehen. Deshalb halten wir ihn in diesem eigenen ADR fest.

**Abgrenzung zu Aufgabe A:** Der Hallenplan ist **nicht Teil von A**. A ist der Filter
„Läuft um“. Der Hallenplan ist eine Weiterentwicklung, die aus dem Raumplan entstanden
ist (siehe AI-LOG Steuernagel, Einträge 1 und 2).

## Optionen

### Option 1: Raumplan als Raum-Filter auf „Programm“ und „Mein Programm“

- **Vorteile:** Räume sind direkt im Programm auswählbar. Zusammen mit „Läuft um“
  zeigt jeder Raum die Session, die gerade läuft.
- **Nachteile:** Doppelte Bedienung neben dem Dropdown „Raum“. Mehr Platz über dem
  Timetable, am Handy muss man weiter scrollen, bis die Sessions kommen.
- **Warum abgelehnt:** Widerspricht unserem Grundsatz „Übersichtlichkeit statt
  Dekoration“. Der Filter funktioniert mit dem Dropdown genauso.

### Option 2: Eigene Seite „Hallenplan“ mit einer Übersicht pro Raum (gewählt)

- **Vorteile:** Der Grundriss hat eine eigene, klare Aufgabe (Orientierung vor Ort).
  Die Filterleiste bleibt wie im Architektur-ADR beschrieben. Die Raum-Übersicht
  nutzt dieselben Bausteine wie das Speaker-Profil (`SessionsCard` mit
  `MyProgramToggle`).
- **Nachteile:** Eine Route mehr in der Navigation (vier statt drei Menüpunkte).

### Option 3: Nur den Entwurf als Bild anzeigen

- **Vorteile:** Kein Code.
- **Nachteile:** Räume wären nicht anklickbar und nicht per Tastatur bedienbar,
  Raumnamen kämen nicht aus dem Datensatz.
- **Warum abgelehnt:** Ohne Verknüpfung zu den Vorträgen bringt der Plan keinen Nutzen.

## Entscheidung

Wir wählen **Option 2**.

| Bereich | Umsetzung |
|---|---|
| Navigation | Neuer Menüpunkt „Hallenplan“ in `LayoutNavigation` (zwischen „Speaker“ und „Mein Programm“) |
| Routen | `/hallenplan` (Grundriss), `/hallenplan/[id]` (Vorträge eines Raums, z. B. `/hallenplan/room-b`) |
| Rendering | **SSG** für beide Routen, gleiche Begründung wie bei den Speaker-Profilen im Rendering-ADR: Inhalt für alle gleich, ändert sich nur mit einem Rebuild, muss offline funktionieren. Der Merken-Button rendert wie dort nur im Browser (`<ClientOnly>` in `MyProgramToggle`). |
| Komponenten | Neuer Feature-Ordner `components/features/rooms/` nach den Regeln des Architektur-ADR: `RoomsPlan` (Grundriss, Räume als Links), `RoomsDetail` (Raum mit Vorträgen nach Tag, wie `SpeakersProfile`) |
| Daten | Neue Abfrage `getSessionsByRoom(id)` in `useConferenceData()`, damit Komponenten nicht selbst in Arrays suchen (State-Management-Konzept) |

Die Räume im Grundriss sind `NuxtLink`s. Sie sind dadurch ohne Zusatzcode per Tastatur
erreichbar und werden beim Build vom Crawler gefunden, sodass alle vier
Raum-Übersichten vorgerendert werden. Die Reihenfolge der Räume legt `RoomsPlan` fest,
weil der Datensatz keine Lage der Räume enthält. Die Namen kommen aus den Daten.

## Konsequenzen

### Positiv

- Filterleiste auf „Programm“ und „Mein Programm“ bleibt schlank und an beiden Stellen
  gleich (Architektur-ADR).
- Der Hallenplan funktioniert offline wie die übrigen SSG-Seiten.
- Keine neue Logik: Merken, Karten und Datenzugriff werden wiederverwendet.

### Negativ

- Die Anzeige „welche Session läuft gerade in welchem Raum“ entfällt mit dem Raumplan
  im Programm. Dieselbe Information liefert der Filter „Läuft um“ als Liste.
- Ein Menüpunkt mehr. Am Handy bricht die Navigation in zwei Zeilen um.

### Risiken

- Kommt ein Raum zum Datensatz dazu, erscheint er nicht im Grundriss, bis `ROOM_ORDER`
  in `RoomsPlan` ergänzt wird. Ohne Link im Grundriss wird auch seine Übersicht
  unter `/hallenplan/[id]` nicht vorgerendert. → Beim Ändern der Räume im Datensatz
  `ROOM_ORDER` mitprüfen.
