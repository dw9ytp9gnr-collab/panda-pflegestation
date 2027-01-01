# 🐼 Panda-Pflegestation – Living World | Web 1.4

Weiterentwicklung der Web-Wirtschaftssimulation 1.3. Keine Installation oder Server-Software nötig. Die Spielmechanik, alle 27 Bauoptionen, Rettungsmissionen, Panda-Pflege, Forschung, Gäste, Personal und Finanzen sind enthalten.


## Neu in 1.4 – Living World

- Jeder Panda hat einen individuellen, zeitversetzten Tagesablauf: Schlafen, Ruhen, Fressen, Erkunden, Spielen, Genesung und gegebenenfalls Wildnistraining. Die Aktivität beeinflusst Futterbedarf, Stimmung und Reha. Scheue Pandas profitieren besonders von Rückzugsorten. Die Tiere bleiben in ihren geeigneten Gehegen.
- Alle Mitarbeitenden haben einen Namen, eine Schicht, geplante Pausen und einen ortsbezogenen Auftrag. Tierpflege, Klinikbehandlung und Rangertraining werden gezielt zugeordnet. Die Versorgung mit Futter nutzt weiterhin die tägliche Teamkapazität. Aufträge wechseln stundenweise; Flex ist rollenspezifisch (Tierberufe je nach Person 06–18 oder 14–02 Uhr, andere 07–19 Uhr). Früh und Spät bleiben 06–14 bzw. 14–22 Uhr.
- Vier Besuchergruppen (Familien, Schulgruppen, Touristen, Einzelgäste) haben dauerhaft gespeicherte Identitäten, Gruppengrößen, Besuchsdauer, individuelle Stopps und unterschiedliche Kaufbereitschaft. Gäste kaufen im Café oder Laden beim entsprechenden Stopp; Personal am jeweiligen Ziel und Kapazitäten beeinflussen Verkäufe. Führungen wirken sich auf die Bewertungen aus.
- In der Ansicht **Station → Live** lassen sich die aktuellen Tätigkeiten und Routen nach Pandas, Team oder Gästen filtern. Eine Person auf der Karte anklicken/antippen, um den Auftrag bzw. die Gruppe zu sehen. Die Karte zeichnet bis zu 36 Mitarbeitende und 48 repräsentative Gäste. Die Simulationszahlen sind nicht auf die sichtbaren Figuren beschränkt. Der Bereich **Gäste** zeigt aktuelle Gruppen, Bewertungen und die Besuchermischung der letzten sieben Tage.
- Die alte Spielmechanik, Touch-Steuerung, PWA und 27 Bauoptionen bleiben erhalten. Bestehende Spielstände der Web 1.3 sowie der Mac-Version 1.2 lassen sich übernehmen. Schon vorher bezahlte Käufe in vorhandenen Gastgruppen werden bei der Migration nicht erneut gebucht. Historische Gruppenstatistiken beginnen bei 1.4. Beim ersten 1.4-Start wird ein vorhandener lokaler 1.3-Spielstand im Browser zusätzlich gesichert.

**Upgrade:** Vor dem Ersetzen der Dateien in GitHub einen Spielstandexport als JSON machen. Alle Web-App-Tabs und eine gegebenenfalls installierte Home-Bildschirm-App schließen, anschließend die neue Version öffnen. Alte 1.3-Version nicht parallel spielen. Ein Rückwechsel erfolgt am sichersten mit deiner vorher exportierten Sicherung.

Die aktualisierte `Beispielstation.json` enthält am dritten Spieltag mittags über 60 Besucher, Personal und konkrete Besuchsrouten. Sie steht auf Pause und erlaubt dir, die neue Ansicht in Ruhe zu erkunden. Import nur über Spielstandmenü mit Bestätigung.

## Auf GitHub Pages veröffentlichen

1. ZIP entpacken. In GitHub ein **neues Repository** namens z. B. `panda-pflegestation` anlegen. Mit GitHub Free muss es öffentlich sein. Ein README kann für den ersten Commit erzeugt werden.
2. Unter **Code → Add file → Upload files** den **Inhalt des entpackten Ordners** hochladen (nicht die ZIP und nicht einen zusätzlichen umschließenden Ordner). `index.html` muss direkt auf der obersten Repository-Ebene liegen. Den Ordner `icons` mit seinen beiden PNGs beibehalten, ebenso die leere Datei `.nojekyll`. Falls diese auf dem Mac verborgen ist: Cmd+Shift+. im Finder oder die leere Datei direkt in GitHub erstellen. Dateien committen.
3. **Settings → Pages → Build and deployment → Source: Deploy from a branch** auswählen. Bei Branch `main` (bzw. deinem Hauptbranch), beim Ordner `/(root)` auswählen und speichern.
4. Nach erfolgreicher Bereitstellung zeigt GitHub Pages die Spieladresse an. Bei Repository `panda-pflegestation` lautet sie typischerweise `https://DEIN-BENUTZERNAME.github.io/panda-pflegestation/`. Warte, bis GitHub den erfolgreichen Deploy anzeigt.

Offizielle Anleitung: https://docs.github.com/de/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

Es sind keine Schlüssel, externen Bibliotheken, Datenbanken, API-Konten, npm oder Build-Befehle nötig. Die Website und Repo-Dateien können öffentlich sichtbar sein. Lade keine persönlichen Spielstanddateien in das Repository hoch. Die mitgelieferte `Beispielstation.json` ist ein fiktiver Testspielstand.

## Auf iPhone / Android spielen

- Die GitHub-Pages-Adresse im Browser öffnen.
- iPhone: In Safari über **Teilen → Zum Home-Bildschirm** ablegen. Android: im Browsermenü die Installation bzw. Verknüpfung zum Startbildschirm wählen, soweit angeboten.
- Die Web-App nutzt App-Icon, Manifest und Service Worker. Beim ersten Online-Aufruf werden alle zum Spiel nötigen Dateien lokal vorgeladen (Hinweis „Offline-Dateien gespeichert“ im Spielstandmenü, wenn der Worker bereit ist). Danach kann der Browser auch offline starten, sofern der Browser seinen Cache nicht gelöscht hat. Die Installation und Offline-Nutzung hängen vom Gerät und Browser ab.
- Die neue Version bleibt vollständig statisch; keine automatische Cloud-Synchronisation. Browser können Speicher löschen. Exportiere regelmäßig eine Sicherung.

## Smartphone-Steuerung

- **Karte** zeigt das isometrische Naturschutzgebiet. Mit einem Finger verschieben, mit zwei Fingern zoomen. +/− funktionieren alternativ; ⌂ zeigt die gesamte Karte. Aa schaltet die Gebäudeschilder um.
- **Bauen** öffnet alle Kategorien und Gebäude. Ein Bauobjekt wählen, ein freies geeignetes Feld auf der Karte antippen, anschließend mit **Hier bauen** bestätigen. Ein Wisch soll nicht versehentlich ein Gebäude kaufen.
- Das × in der Kartenleiste beendet das Bauwerkzeug. Über Bauen → Entfernen kannst du ein Gebäude wählen und nach Bestätigung abreißen.
- Im Auswahlmodus ein Gebäude oder einen Panda antippen: Die Verwaltung öffnet sich.
- **Station** enthält alle neun Bereiche, darunter Personal, Finanzen, Gäste, Natur und Forschung. Innerhalb des Bereichs scrollen.
- **Journal** zeigt alle Ereignisse. Tempo Ⅱ, 1×, 2×, 4× oben. Im Hintergrund läuft die Web-Version nicht weiter; beim Wechsel in einen anderen Tab wird der Stand gespeichert.

Auf breiten Displays bleiben Baukatalog, Karte und Stationsverwaltung nebeneinander sichtbar. Rechte/Mittlere Maustaste verschiebt die Karte; Mausrad zoomt. Linksklick baut auf Desktop direkt wie bei v1.2. Im kleinen Layout oder bei Touch-Eingabe gibt es eine Bau-Bestätigung.

## Spielstand vom Mac übertragen

1. In der Mac-App im Menü ☰ **Spielstand exportieren (JSON)**.
2. In der neuen Web-App ☰ → **Spielstand importieren**, die JSON-Datei wählen und bestätigen. Der bestehende Browserstand wird zuvor lokal gesichert.
3. Für einen Wechsel auf ein anderes Gerät genauso exportieren/importieren, etwa über die Dateien-App oder AirDrop. Bestehende Spielstände auf Version 1.2 sind kompatibel; frühere Spielstände werden wie bisher migriert. Mac und Browser haben getrennte Speicher. Kein automatischer Abgleich.

Optional: `Beispielstation.json` über das Spielstandmenü laden, um die ausgebaute Station direkt zu erkunden. Dies ersetzt den aktuellen Stand nach Bestätigung; davor sicherheitshalber einen Export anlegen.

## Aktualisierungen

Die Dateien im Repository durch eine neuere Release-Version ersetzen, committen und die Bereitstellung abwarten. Die alte Service-Worker-Version kann noch laufen, bis alle offenen Spieltabs bzw. die installierte Web-App geschlossen wurden. Danach erneut öffnen. Der Browser-Spielstand bleibt bei gleichem Ursprung erhalten. Die Spielfortschritte nie mit der Beispielstation überschreiben, wenn du sie behalten möchtest.

## Lokal ausprobieren

`index.html` direkt im Browser öffnen (Spiel offline ohne PWA-Installation; manche Browser schränken lokale Spielstände ein) oder auf dem Mac in diesem Ordner `python3 -m http.server 8080` ausführen und `http://localhost:8080/` öffnen. HTTPS auf GitHub Pages unterstützt Service Worker.

## Prüfung

Chromium: iPhone-SE-Größe 375×667, Bau-Bestätigung, Personal, Live-Ansicht mit den Routen echter Gastgruppen, Gästereviews, Finanzen, Zeitablauf und gespeicherte Gruppen nach Reload geprüft. Simulations- und Regressionstests über mehr als 32 Spieltage, Altstandmigration, verzögerte Verkäufe, Schichten, Touch-Gesten, Buchhaltung und deterministische Wiederaufnahme bestanden. Native iPhone-Safari-/Android-Gerätetests und Veröffentlichung im GitHub-Konto stehen noch aus.
