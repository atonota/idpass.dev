---
title: "Trust Center"
nav: "Trust Center"
summary: "Wie wir bei {{PRODUCT_NAME}} mit Sicherheit, Datenschutz und Betrieb umgehen, offen dargelegt und nachprüfbar. Hier melden Sie auch eine Sicherheitslücke."
path: "/trust-center"
status: "published"
demo: true
---

Vertrauen lässt sich nicht behaupten. Es wächst aus Regeln, die alle nachprüfen können. Diese Seite legt offen, nach welchen Grundsätzen wir {{PRODUCT_NAME}} bauen und betreiben.

## Unser Ansatz für Informationssicherheit

Die Sicherheitsregeln stammen aus der Produktanalyse in unserem Leitfaden, den wir auf Anfrage weitergeben. Die [Produktseite](product:idp-pass) beschreibt jede Funktion.

- **Der Anmeldelink per E-Mail verrät kein Konto.** Wer einen Link anfordert, liest immer denselben Satz: „Prüfen Sie Ihr E-Mail-Postfach.“ Ob hinter der Adresse ein Konto steht, erfährt so niemand.
- **Administratorinnen und Administratoren melden sich besonders sicher an.** Sie brauchen einen Passkey oder einen Hardwareschlüssel. Vor heiklen Aktionen bestätigen sie ihre Identität erneut.
- **Ein gespeichertes Gerät ist kein Identitätsnachweis.** Wer ein solches Gerät entfernt, beendet damit alle Sitzungen auf diesem Gerät.
- **Ein Kontowechsel führt keine Identitäten zusammen.** Ein offener Tab kann nicht mit den Rechten des vorherigen Kontos weiterarbeiten.
- **Der Support kann keine Pflichtbedingung überspringen.** Fehlt eine Bedingung, kann auch der Support den Status „bereit“ nicht vergeben, ganz gleich, wie dringend die Anfrage klingt.

Darunter liegt ein Fundament aus technischen Grundregeln. Das Sitzungscookie ist für Skripte gesperrt und reist nur über verschlüsselte Verbindungen. Die Anmeldung nutzt PKCE, das den Anmeldecode davor schützt, unterwegs abgefangen zu werden. Und die Rücksprungadresse muss genau mit einer erlaubten Adresse übereinstimmen, statt ihr nur zu ähneln.

<h2 id="report">Sicherheitslücke melden</h2>

Sie sind auf eine Schwachstelle gestoßen? Dann melden Sie sie bitte vertraulich und nicht als öffentliches Issue. So können wir die Lücke schließen, bevor andere davon erfahren. Für jeden Hinweis sind wir dankbar.

<div data-embed="security-report"></div>

## Datenschutz

Die Daten der Plattform liegen in Rechenzentren in Deutschland (EU).

Welche Dienstleister an der Verarbeitung mitwirken, nennt die Liste der [Unterauftragsverarbeiter](page:subprocessors). <!-- demo -->Wie wir Daten im Auftrag unserer Kunden verarbeiten, fasst der [Auftragsverarbeitungsvertrag](page:data_processing) zusammen.<!-- /demo -->

## Betrieb und Support

Jede Änderung wird zuerst in einer getrennten Testumgebung geprüft. Danach geht sie in die Produktion. Für den Betrieb gelten diese Zielwerte:

| Zielwert | Wert |
|---|---|
| Verfügbarkeit pro Monat, heutige Zusage | mindestens 99,5 % |
| Verfügbarkeit pro Monat, künftiges Ziel | 99,99 % |
| Ankündigung geplanter Wartung | 7 Tage vorher |
| Wiederherstellung nach einem Ausfall | höchstens 4 Stunden |
| Höchster Datenverlust | höchstens 24 Stunden an Daten |

Diese Zielwerte beruhen auf Last- und Wiederherstellungsmessungen in der Testumgebung.

Heute sagen wir eine Verfügbarkeit von mindestens 99,5 % zu. 99,99 % ist ein Ziel und noch keine Zusage. Wir verlegen die Anmeldung in zwei getrennte Rechenzentren in Deutschland. Erreicht der neue Aufbau drei Monate lang jeden Monat 99,99 %, wird das Ziel zur Zusage.

Fragen zum Betrieb beantwortet unser [Support](page:support).

<h2 id="licences">Lizenzen</h2>

| Bestandteil | Lizenz |
|---|---|
| Eigener Code von {{PRODUCT_NAME}} | MIT |
| Open-Source-Komponenten, auf denen {{PRODUCT_NAME}} aufbaut | Lizenz der jeweiligen Komponente |
| Forks anderer Projekte | Lizenz des jeweiligen Projekts |
| Schriften Outfit und JetBrains Mono | SIL Open Font License 1.1 |

Der Code dieser Komponenten wird weder kopiert noch verändert. {{PRODUCT_NAME}} dockt an ihren vorgesehenen Erweiterungspunkten an. Die vollständige Liste der Komponenten erhalten Sie auf Anfrage. Ein Fork ist eine eigenständige Weiterentwicklung eines anderen Projekts, und er behält immer seine eigene Lizenz. Diese Website nutzt die Schriften Outfit und JetBrains Mono.
