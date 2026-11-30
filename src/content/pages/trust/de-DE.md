---
title: "Trust Center"
nav: "Trust Center"
summary: "So gehen wir bei {{PRODUCT_NAME}} mit Sicherheit, Datenschutz und Betrieb um. Hier melden Sie auch eine Sicherheitslücke."
path: "/trust-center"
status: "published"
demo: true
---

Vertrauen entsteht durch Regeln, die man nachprüfen kann. Diese Seite zeigt, nach welchen Grundsätzen wir {{PRODUCT_NAME}} bauen und betreiben. {{PRODUCT_NAME}} ist noch nicht in Betrieb. Die Regeln unten sind daher Anforderungen an das Produkt. Sie beschreiben noch keinen laufenden Dienst.

## Unser Ansatz für Informationssicherheit

Die Sicherheitsregeln stammen aus der Produktanalyse im [Leitfaden](ext:guidelineProduct). Den aktuellen Stand jeder Funktion zeigt die [Produktseite](product:idp-pass).

- **Der Link per E-Mail verrät kein Konto.** Das System gibt allen dieselbe Antwort: „Prüfen Sie Ihr E-Mail-Postfach.“ So erfährt niemand, ob ein Konto besteht.
- **Administratoren melden sich stark an.** Sie brauchen einen Passkey oder einen Hardware-Schlüssel. Heikle Aktionen verlangen eine erneute Bestätigung der Identität.
- **Die Wiederherstellung ist eine eigene Prüfung.** Der Zugang zum E-Mail-Postfach allein stellt kein Konto wieder her. Auch ein Gesichtsabgleich allein reicht nicht aus.
- **Ein registriertes Gerät ist kein Identitätsnachweis.** Wer ein Gerät vergisst, beendet alle Sitzungen auf diesem Gerät.
- **Ein Kontowechsel führt keine Identitäten zusammen.** Ein offener Tab kann nicht mit den Rechten des vorherigen Kontos handeln.
- **Der Support kann keine Pflichtbedingung überspringen.** Fehlt eine Bedingung, kann auch der Support den Status „bereit“ nicht vergeben.

Dazu kommen technische Grundregeln. Das Sitzungscookie ist für Skripte gesperrt und wird nur über verschlüsselte Verbindungen gesendet. Die Anmeldung nutzt PKCE. PKCE schützt den Anmeldecode davor, unterwegs abgefangen zu werden. Die Rücksprungadresse muss genau mit einer erlaubten Adresse übereinstimmen.

<h2 id="report">Sicherheitslücke melden</h2>

Sie haben eine Schwachstelle gefunden? Bitte melden Sie sie vertraulich und nicht als öffentliches Issue. So können wir die Lücke schließen, bevor andere davon erfahren.

<div data-embed="security-report"></div>

## Datenschutz

Die Daten der Plattform liegen auf Servern von Hetzner. Rohdaten aus Ausweisdokumenten und Gesichtsaufnahmen werden nie in den Entscheidungsdatensatz kopiert. Ein externer Prüfanbieter hält seine Daten getrennt. Ihre Region steht fest, sobald ein Anbieter gewählt ist.

Wie wir Daten im Auftrag unserer Kunden verarbeiten, fasst der [Auftragsverarbeitungsvertrag](page:data_processing) zusammen. Welche Dienstleister daran mitwirken, zeigt die Liste der [Unterauftragsverarbeiter](page:subprocessors).

## Betrieb und Support

Änderungen durchlaufen vier Umgebungen: alpha, beta, rc und Produktion. Nach dem Start gelten für den Betrieb diese Zielwerte:

| Zielwert | Business | Enterprise |
|---|---|---|
| Verfügbarkeit pro Monat | 99,9 % | 99,95 % |
| Ankündigung geplanter Wartung | 7 Tage vorher | 14 Tage vorher |
| Wiederherstellung nach einem Ausfall | 4 Stunden | 1 Stunde |
| Höchster Datenverlust | 1 Stunde | 15 Minuten |

Fragen zum Betrieb beantwortet unser [Support](page:support).

## Zertifikate und Prüfungen

Unabhängige Stellen prüfen unser Sicherheitsmanagement regelmäßig.

- **ISO/IEC 27001 (Demo):** Managementsystem für Informationssicherheit
- **ISO/IEC 27701 (Demo):** Managementsystem für Datenschutz
- **Penetrationstest (Demo):** einmal im Jahr durch einen externen Prüfer

Kunden erhalten Prüfberichte auf Anfrage unter einer Vertraulichkeitsvereinbarung.

<h2 id="licences">Lizenzen</h2>

| Bestandteil | Lizenz |
|---|---|
| Eigener Code von {{PRODUCT_NAME}} | MIT |
| Keycloak | Apache-2.0 |
| Forks anderer Projekte | Lizenz des jeweiligen Projekts |
| Schriften Outfit und JetBrains Mono | SIL Open Font License 1.1 |

Der Code von Keycloak wird weder kopiert noch verändert. {{PRODUCT_NAME}} nutzt die Erweiterungspunkte von Keycloak. Ein Fork ist eine eigenständige Weiterentwicklung eines anderen Projekts. Er behält immer seine eigene Lizenz. Ein Beispiel ist eine Erweiterung für Ereignisse, die als Fork unter Apache-2.0 steht. Diese Website nutzt die Schriften Outfit und JetBrains Mono.
