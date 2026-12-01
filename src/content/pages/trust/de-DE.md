---
title: "Trust Center"
nav: "Trust Center"
summary: "Wie wir bei {{PRODUCT_NAME}} mit Sicherheit, Datenschutz und Betrieb umgehen, offen dargelegt und nachprüfbar. Hier melden Sie auch eine Sicherheitslücke."
path: "/trust-center"
status: "published"
demo: true
---

Vertrauen lässt sich nicht behaupten. Es wächst aus Regeln, die alle nachprüfen können. Diese Seite legt offen, nach welchen Grundsätzen wir {{PRODUCT_NAME}} bauen und betreiben. Noch ist {{PRODUCT_NAME}} nicht in Betrieb. Die Regeln unten sind daher Anforderungen an das Produkt, keine Beschreibung eines laufenden Dienstes.

## Unser Ansatz für Informationssicherheit

Die Sicherheitsregeln stammen aus der Produktanalyse in unserem Leitfaden, den wir auf Anfrage weitergeben. Welchen Stand jede Funktion heute hat, zeigt die [Produktseite](product:idp-pass).

- **Der Anmeldelink per E-Mail verrät kein Konto.** Wer einen Link anfordert, liest immer denselben Satz: „Prüfen Sie Ihr E-Mail-Postfach.“ Ob hinter der Adresse ein Konto steht, erfährt so niemand.
- **Administratorinnen und Administratoren melden sich besonders sicher an.** Sie brauchen einen Passkey oder einen Hardwareschlüssel. Vor heiklen Aktionen bestätigen sie ihre Identität erneut.
- **Die Wiederherstellung ist eine eigene Prüfung.** Der Zugang zum E-Mail-Postfach allein stellt kein Konto wieder her. Auch ein Gesichtsabgleich allein genügt nicht.
- **Ein gespeichertes Gerät ist kein Identitätsnachweis.** Wer ein solches Gerät entfernt, beendet damit alle Sitzungen auf diesem Gerät.
- **Ein Kontowechsel führt keine Identitäten zusammen.** Ein offener Tab kann nicht mit den Rechten des vorherigen Kontos weiterarbeiten.
- **Der Support kann keine Pflichtbedingung überspringen.** Fehlt eine Bedingung, kann auch der Support den Status „bereit“ nicht vergeben, ganz gleich, wie dringend die Anfrage klingt.

Darunter liegt ein Fundament aus technischen Grundregeln. Das Sitzungscookie ist für Skripte gesperrt und reist nur über verschlüsselte Verbindungen. Die Anmeldung nutzt PKCE, das den Anmeldecode davor schützt, unterwegs abgefangen zu werden. Und die Rücksprungadresse muss genau mit einer erlaubten Adresse übereinstimmen, statt ihr nur zu ähneln.

<h2 id="report">Sicherheitslücke melden</h2>

Sie sind auf eine Schwachstelle gestoßen? Dann melden Sie sie bitte vertraulich und nicht als öffentliches Issue. So können wir die Lücke schließen, bevor andere davon erfahren. Für jeden Hinweis sind wir dankbar.

<div data-embed="security-report"></div>

## Datenschutz

Die Daten der Plattform sollen in Rechenzentren in Deutschland (EU) liegen. Rohdaten aus Ausweisdokumenten und Gesichtsaufnahmen gelangen nie in den Entscheidungsdatensatz. Ein externer Prüfanbieter hält seine Daten getrennt. In welcher Region er sie speichert, steht fest, sobald ein Anbieter gewählt ist.

Wie wir Daten im Auftrag unserer Kunden verarbeiten, fasst der [Auftragsverarbeitungsvertrag](page:data_processing) zusammen. Welche Dienstleister daran mitwirken, nennt die Liste der [Unterauftragsverarbeiter](page:subprocessors).

## Betrieb und Support

Jede Änderung durchläuft vier Umgebungen, Stufe für Stufe: alpha, beta, rc und schließlich Produktion. Nach dem Start gelten für den Betrieb diese Zielwerte:

| Zielwert | Business | Enterprise |
|---|---|---|
| Verfügbarkeit pro Monat | 99,9 % | 99,95 % |
| Ankündigung geplanter Wartung | 7 Tage vorher | 14 Tage vorher |
| Wiederherstellung nach einem Ausfall | 4 Stunden | 1 Stunde |
| Höchster Datenverlust | 1 Stunde | 15 Minuten |

Fragen zum Betrieb beantwortet unser [Support](page:support).

## Zertifikate und Prüfungen

Unabhängige Stellen sollen unser Sicherheitsmanagement regelmäßig prüfen.

- **ISO/IEC 27001 (Demo):** Managementsystem für Informationssicherheit
- **ISO/IEC 27701 (Demo):** Managementsystem für Datenschutz
- **Penetrationstest (Demo):** einmal im Jahr durch eine externe Prüfstelle

Kunden erhalten Prüfberichte auf Anfrage, geschützt durch eine Vertraulichkeitsvereinbarung.

<h2 id="licences">Lizenzen</h2>

| Bestandteil | Lizenz |
|---|---|
| Eigener Code von {{PRODUCT_NAME}} | MIT |
| Open-Source-Komponenten, auf denen {{PRODUCT_NAME}} aufbaut | Lizenz der jeweiligen Komponente |
| Forks anderer Projekte | Lizenz des jeweiligen Projekts |
| Schriften Outfit und JetBrains Mono | SIL Open Font License 1.1 |

Der Code dieser Komponenten wird weder kopiert noch verändert. {{PRODUCT_NAME}} dockt an ihren vorgesehenen Erweiterungspunkten an. Die vollständige Liste der Komponenten erhalten Sie auf Anfrage. Ein Fork ist eine eigenständige Weiterentwicklung eines anderen Projekts, und er behält immer seine eigene Lizenz. Diese Website nutzt die Schriften Outfit und JetBrains Mono.
