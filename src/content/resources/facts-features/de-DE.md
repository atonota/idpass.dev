---
title: "Funktionen von {{PRODUCT_NAME}}"
summary: "Alle Funktionen von {{PRODUCT_NAME}} für Anmeldung, zweiten Schritt, Sitzungen und Organisationen, wie der Code sie heute hat, jeweils mit Quelldatei."
slug: "funktionen"
status: "published"
---

Diese Liste nennt, was der Produktcode heute kann. Die [technischen Daten](resource:facts-specifications) nennen die Standards.

Diese Fakten wurden am {{date:2026-12-26}} am öffentlichen Produkt-Repository [{{PRODUCT_REPO}}](ext:productRepo) geprüft. Zu jeder Aussage steht die Quelle.

## Anmelden

- **Anmeldung mit Passwort, Registrierung und Zurücksetzen des Passworts.** Quelle: [`README.md`](ext:productFile/README.md#L282).
- **Passkeys.** Ein Passkey ersetzt das Passwort durch einen Schlüssel auf dem Gerät. Ein verlorener Passkey lässt sich nach einer frischen Anmeldung entfernen. Quelle: [`README.md`](ext:productFile/README.md#L1164), [`tests/id-p298.test.mjs`](ext:productFile/tests/id-p298.test.mjs).
- **Vorhandene Konten.** Google, Apple und Microsoft sind in den Servereinstellungen eingeschaltet. Facebook, LinkedIn und X lassen sich einschalten. Quelle: [`README.md`](ext:productFile/README.md#L702), [`tests/id-104.test.mjs`](ext:productFile/tests/id-104.test.mjs), [`providers/facebook.mjs`](ext:productFile/providers/facebook.mjs).
- **Firmenanmeldung über SAML.** Der eigene Identitätsanbieter einer Firma kann deren Beschäftigte anmelden. Quelle: [`tests/id-111.test.mjs`](ext:productFile/tests/id-111.test.mjs).
- **Firmenverzeichnis.** Eine nur lesende Verbindung zu einem Firmenverzeichnis über LDAPS. Sie ist standardmäßig aus. Quelle: [`tests/id-110.test.mjs`](ext:productFile/tests/id-110.test.mjs).

## Zweiter Schritt

- **Authenticator-App.** Die App zeigt alle 30 Sekunden einen neuen 6-stelligen Code. Administratoren müssen sie nutzen. Auch eine Organisation kann sie verlangen. Quelle: [`README.md`](ext:productFile/README.md#L934), [`tests/id-09.test.mjs`](ext:productFile/tests/id-09.test.mjs).
- **Wiederherstellungscodes.** Sie öffnen das Konto, wenn das Telefon verloren ist. Quelle: [`README.md`](ext:productFile/README.md#L1027).
- **Frische Anmeldung vor heiklen Aktionen.** Die Anwendung kann zuerst eine aktuelle Anmeldung verlangen. Quelle: [`README.md`](ext:productFile/README.md#L395).
- **Prüfung der Telefonnummer.** Ein 6-stelliger Code gilt 5 Minuten. SMS gehen bisher nur über einen Testversand. Quelle: [`README.md`](ext:productFile/README.md#L860), [`tests/id-83.test.mjs`](ext:productFile/tests/id-83.test.mjs).

## Sitzungen

- **Fehlgeschlagene Anmeldungen.** Nach 5 falschen Passwörtern wartet das Konto 5 Minuten. Die Wartezeit wächst auf höchstens 15 Minuten. Das Konto wird nie dauerhaft gesperrt. Quelle: [`README.md`](ext:productFile/README.md#L319), [`tests/id-11.test.mjs`](ext:productFile/tests/id-11.test.mjs).
- **Geräte und Sitzungen.** Eine Person sieht ihre Sitzungen, meldet ein anderes Gerät ab und vergisst ein Gerät. Quelle: [`README.md`](ext:productFile/README.md#L291).
- **Überall abmelden.** Die Abmeldung erreicht jede verbundene Anwendung und jeden Browser-Tab. Quelle: [`README.md`](ext:productFile/README.md#L679), [`tests/id-13.test.mjs`](ext:productFile/tests/id-13.test.mjs).

## Organisationen

- **Organisationen mit bestätigten Domains.** Eine E-Mail-Domain kann die Firmenanmeldung vorschlagen. Der Vorschlag startet nie selbst eine Anmeldung. Quelle: [`README.md`](ext:productFile/README.md#L88), [`tests/id-p230.test.mjs`](ext:productFile/tests/id-p230.test.mjs).
- **Eine Identität schließen.** Eine Firma kann die Identität einer Person mit einer signierten Nachricht schließen. Quelle: [`README.md`](ext:productFile/README.md#L146), [`tests/id-23.test.mjs`](ext:productFile/tests/id-23.test.mjs).

## Für Entwickler

- **SDK-Paket {{SDK_PACKAGE}} 0.1.0.** Es wird aus der Versionsdatei installiert. Quelle: [`docs/surum/0.1.0.md`](ext:productFile/docs/surum/0.1.0.md).
- **Beispiele für viele Sprachen und Frameworks.** Quelle: [`sdk`](ext:productFile/sdk).
- **Anmeldung in Desktop-Apps.** Desktop-Apps melden sich über den Systembrowser an. Ein Test am Live-Server steht aus. Quelle: [`README.md`](ext:productFile/README.md#L585).

## Weitere Faktenblätter

<ul class="link-list" role="list">
<li><a href="resource:facts-what-is">Was ist {{PRODUCT_NAME}}?</a></li>
<li><a href="resource:facts-specifications">Technische Daten von {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-architecture">So ist {{PRODUCT_NAME}} aufgebaut</a></li>
<li><a href="resource:facts-security">Sicherheit von {{PRODUCT_NAME}} in Fakten</a></li>
<li><a href="resource:facts-comparison">{{PRODUCT_NAME}}, Auth0 und Okta im Vergleich</a></li>
<li><a href="resource:facts-faq">Fragen und Antworten zu {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-releases">Versionshinweise zu {{PRODUCT_NAME}}</a></li>
</ul>
