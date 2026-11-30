---
title: "Brightwell Analytics: Anmeldung ohne Passwort für eine SaaS-Plattform"
summary: "Brightwell Analytics hat in einem Pilotprojekt die Anmeldung per Link eingeführt. Die Supportanfragen zu Passwörtern sanken dabei um mehr als die Hälfte."
slug: "brightwell-analytics"
status: "published"
demo: true
date: "2026-11-05"
---

## Das Unternehmen

Die Brightwell Analytics Ltd. aus Leeds entwickelt eine SaaS-Plattform für Verkaufsberichte. 340 unabhängige Händler nutzen die Plattform mit rund 18.000 Personen. Die meisten Personen melden sich nur zwei- bis dreimal im Monat an, meist zum Monatsabschluss.

## Das Problem

Wer sich selten anmeldet, vergisst sein Passwort. Fast ein Viertel aller Supportanfragen bei Brightwell betraf Passwörter. Die eigene Anmeldung speicherte außerdem selbst Passwörter, und das Team musste sie absichern und pflegen. Gleichzeitig wollte Brightwell nicht verraten, welche E-Mail-Adressen ein Konto haben.

## Das Vorgehen

Brightwell startete am {{date:2026-09-01}} ein Pilotprojekt in einer Testumgebung. Die [Migration vom bisherigen Anmeldesystem](service:migration) zog 9.200 Konten der Pilotgruppe in zwei Wellen um. Keines davon wurde allein über die E-Mail-Adresse verknüpft. Personen mit Google-Konto bestätigten die Verknüpfung selbst.

Danach führte Brightwell den Anmeldelink per E-Mail ein. Der Link gilt nur einmal. Für Administratoren der Händler kam mit [{{PRODUCT_NAME}} Strong Auth](product:strong-auth) ein Passkey als zweiter Schritt hinzu. Die gleiche Antwort für alle und die eigene Bestätigung auf dem Bildschirm sind noch nicht erprobt. Brightwell hat beide als Bedingung für den Livegang festgehalten.

## Die Ergebnisse

Die Zahlen stammen aus dem Pilotprojekt über neun Wochen.

<div data-embed="stats"></div>

## Stimme aus dem Projekt

<div data-embed="testimonials"></div>

Mehr über diesen Anwendungsfall lesen Sie in der Lösung [Anmeldung ohne Passwort](solution:passwordless-access).
