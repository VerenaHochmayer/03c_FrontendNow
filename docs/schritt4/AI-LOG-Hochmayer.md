# AI-LOG – Verena Hochmayer (Schritt 4)
Gemeinsame Aufgaben: Auswahl der Erweiterung (A), Test des Linter-Gates (B), Schlussbemerkung der Reflexion (D)

Eigene Aufgaben:
A (Person 1): Raumplan als Filter – „läuft um“-Filter nach Tag und Uhrzeit, Raumauswahl über einen Grundriss
D: eigene Antworten auf die Reflexionsfragen

### 1
- **Datum:** 27.11.2026
- **Tool:** Claude Code
- **Prompt:** „Wie kann man die richtige Uhrzeit abprüfen, wenn die Uhrzeit 9:00 ist?“
- **Zweck:** Vorbereitung für den neuen Filter „läuft um“ (A). Die Uhrzeiten stehen im Datensatz als Text (`"10:15"`). Zu klären war, ob ein einfacher Textvergleich wie `startTime <= X` reicht. Ergebnis: Text wird Zeichen für Zeichen verglichen, deshalb gilt `"9:00" > "10:15"` (`'9'` kommt nach `'1'`), 9 Uhr wäre also „später“ als 10:15. Der Textvergleich funktioniert nur, wenn alle Zeiten das Format `HH:MM` mit führender Null haben. Sicherer ist es, die Uhrzeit in Minuten umzurechnen (`9:00` → 540).
- **Übernommen:** Die Bedingung „läuft um X“ als halboffenes Intervall: `startTime <= X < endTime`. Eine Session, die um 10:45 endet, läuft um 10:45 nicht mehr. So läuft pro Raum zu jeder Zeit höchstens eine Session.
- **Korrigiert/Abgelehnt:** Meine erste Idee war, alle Zeiten auf eine führende Null umzubenennen. Im Datensatz ist das schon überall so (`09:00`), eine Änderung der Daten ist also nicht nötig. Abgelehnt: der AI-Vorschlag, Uhrzeiten als robustere Lösung in Minuten umzurechnen (`9:00` → 540). Da die Daten und die gewählte Uhrzeit immer das Format `HH:MM` haben, reicht der direkte Textvergleich, und der Code bleibt kürzer.
- **Prüfmethode:** Manueller Test in der Browser-Konsole: `"9:00" < "10:15"` ergibt `false` (Fehler bestätigt), `"09:00" < "10:15"` ergibt `true`. Zusätzlich manuelles Review des Datensatzes: alle `startTime`/`endTime` haben das Format `HH:MM`.

### 2
- **Datum:** 27.11.2026
- **Tool:** Claude Code
- **Prompt:** „Erweitere in `src/composables/useSessionFilter.ts` den Session-Filter um einen neuen Filter ‚läuft um‘ mit dem Query-Key `at`. Eine Session soll angezeigt werden, wenn sie zur gewählten Uhrzeit X läuft. Die Regel ist ein halboffenes Intervall: `startTime <= X < endTime`. Die Uhrzeiten können direkt als Text verglichen werden, da sie im Datensatz immer das Format `HH:MM` haben. Der Filter soll mit jeder Uhrzeit funktionieren, nicht nur mit Viertelstunden. Halte dich an das bestehende Muster in der Datei (`FILTER_KEYS`, `matchers`, `allowedValues`, URL-Query). Der bestehende Filter `time` (‚startet um‘) bleibt unverändert. Ändere noch keine UI-Komponenten. Zeig mir die Änderung, bevor du sie umsetzt, und erkläre kurz jede neue Zeile“
- **Zweck:** Codegenerierung für die Filterlogik von A. Grundlage für den Raumplan: Für eine gewählte Uhrzeit soll pro Raum sichtbar sein, welche Session gerade läuft. Der bestehende Filter `time` prüft nur, ob eine Session genau zu dieser Uhrzeit beginnt.
- **Übernommen:** Der neue Key `at` in `FILTER_KEYS` (damit funktionieren URL-Query, „Filter zurücksetzen“ und der Zähler automatisch mit), die Format-Prüfung `TIME_PATTERN` für `HH:MM` und der Matcher `at: (session, value) => session.startTime <= value && value < session.endTime` als halboffenes Intervall. Der Filter `time` und die UI-Komponenten blieben wie verlangt unverändert.
- **Korrigiert/Abgelehnt:** Die AI ist bei einem Punkt vom Prompt abgewichen: Statt dem verlangten Muster `allowedValues` (feste Liste erlaubter Werte pro Filter) hat sie daraus `isAllowed` mit einer Prüffunktion pro Filter gemacht, weil es für eine frei wählbare Uhrzeit keine feste Liste gibt. Die Abweichung habe ich übernommen, weil sie begründet war und mir vor der Umsetzung zur Prüfung gezeigt wurde. Für mich gilt aber: Die AI soll nichts machen, was ich nicht verlangt habe. Eine Abweichung ist nur in Ordnung, wenn sie begründet und mir vorher zur Prüfung vorgelegt wird.
- **Prüfmethode:** Linter (`npx eslint src/composables/useSessionFilter.ts`, keine Fehler), Typprüfung (`tsc --noEmit`, keine Fehler), Logik-Test mit den echten Daten aus `conference-data.json` (`09:45` → keine Session, da die Session im Hauptsaal genau dann endet; `10:30` → Saal A, B, C; `9:00` und `25:00` werden von `TIME_PATTERN` abgelehnt) und Runtime-Check im Browser über die URL (`/sessions?at=10:30&day=2026-09-15` zeigt 3 Sessions, `?at=09:45` keine, `?at=25:00` wird ignoriert, „Filter zurücksetzen“ entfernt `at` aus der URL).

## Bewusst nicht mit AI erzeugt
- **Stelle:**
- **Begründung:**
