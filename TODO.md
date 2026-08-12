# TODO

## 1. Projektgrundlage

- [x] React, TypeScript und Vite einrichten
- [x] Linting und Tests konfigurieren
- [x] GitHub-Pages-Deployment vorbereiten

## 2. Feste Konfiguration

- [ ] Festen Standort definieren
- [ ] Feste Koordinaten definieren
- [ ] Grundriss als statische Konfiguration modellieren
- [ ] Nordrichtung festlegen
- [ ] Innenräume und Balkonbereiche definieren
- [ ] Keine Bearbeitungsoberfläche für Standort oder Grundriss erstellen

## 3. Authentifizierung

- [ ] Echten serverseitig geprüften Passwortschutz entwerfen
- [ ] Genau einen Benutzer vorsehen
- [ ] Passwort niemals im Frontend oder Repository speichern
- [ ] Sitzungsverwaltung und Abmeldung implementieren

## 4. Pflanzendaten

- [ ] Datenmodell für allgemeine Pflanzenarten entwerfen
- [ ] Kuratierte Pflanzendatei vorbereiten
- [ ] Bedürfnisse wie Licht, Feuchtigkeit und Temperatur abbilden

## 5. Pflanzenverwaltung

- [ ] Maximal 30 Pflanzen unterstützen
- [ ] Pflanze hinzufügen
- [ ] Pflanze bearbeiten
- [ ] Pflanze entfernen
- [ ] Pflanze im festen Grundriss positionieren
- [ ] Zwischen Innenraum und Balkon unterscheiden

## 6. Wetter

- [ ] Wetterdienst anbinden
- [ ] Temperatur, Luftfeuchtigkeit, Regen, Wind und Bewölkung laden
- [ ] Fehler- und Offline-Verhalten definieren

## 7. Bewässerungslogik

- [ ] Getrennte Regeln für Innen- und Balkonpflanzen entwickeln
- [ ] Topf, Substrat, Licht und Standort berücksichtigen
- [ ] Nächsten Kontrolltermin berechnen
- [ ] Keine scheinbar exakten Gießangaben ohne Erdprüfung machen

## 8. Gießhistorie

- [ ] Gießvorgänge erfassen
- [ ] Wassermenge optional speichern
- [ ] Zustand der Erde speichern
- [ ] Letzten Gießzeitpunkt anzeigen

## 9. Benutzeroberfläche

- [ ] Login
- [ ] Dashboard
- [ ] Pflanzenliste
- [ ] Grundrissansicht
- [ ] Pflanzendetail
- [ ] Formular zum Hinzufügen und Bearbeiten

## 10. Qualitätssicherung

- [ ] Tests für Bewässerungsregeln
- [ ] Tests für Innen- und Balkonpflanzen
- [ ] Prüfung des Produktions-Builds
- [ ] Sicherheitsprüfung
- [ ] Manuelle Abnahme
