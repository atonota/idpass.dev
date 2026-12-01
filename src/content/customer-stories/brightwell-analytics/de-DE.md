---
title: "Brightwell Analytics: ein Link statt vergessener Passwörter"
summary: "Wer sich nur zum Monatsabschluss anmeldet, hat sein Passwort längst vergessen. Brightwell Analytics hat im Pilot den Anmeldelink per E-Mail eingeführt, und die Passwort-Anfragen im Support sanken um mehr als die Hälfte."
slug: "brightwell-analytics"
status: "published"
demo: true
date: "2026-11-05"
---

## Das Unternehmen

Die Brightwell Analytics Ltd. aus Leeds entwickelt eine SaaS-Plattform für Verkaufsberichte. 340 unabhängige Händler arbeiten damit, zusammen rund 18.000 Personen. Die meisten schauen nur zwei- bis dreimal im Monat vorbei, in der Regel dann, wenn der Monatsabschluss drängt.

## Das Problem

Wer sich so selten anmeldet, steht jedes Mal vor demselben leeren Passwortfeld. Fast ein Viertel aller Supportanfragen bei Brightwell drehte sich um Passwörter. Dazu kam eine Last im Hintergrund: Das hauseigene Anmeldesystem speicherte die Passwörter selbst, und das Team musste sie absichern und pflegen. Und eine Bedingung stand von Anfang an fest: Brightwell wollte nicht verraten, welche E-Mail-Adressen überhaupt ein Konto haben.

## Das Vorgehen

Am {{date:2026-09-01}} startete Brightwell ein Pilotprojekt in einer Testumgebung. Zuerst zog die [Migration vom bisherigen Anmeldesystem](service:migration) 9.200 Konten der Pilotgruppe in zwei Wellen um. Kein einziges davon wurde allein über die E-Mail-Adresse verknüpft: Wer ein Google-Konto nutzte, bestätigte die Verknüpfung selbst.

Dann kam der Wendepunkt: der Anmeldelink per E-Mail. Statt nach einem Passwort zu suchen, öffnen die Händler eine Nachricht und klicken. Der Link gilt nur einmal. Für die Administratorinnen und Administratoren der Händler kam mit [{{PRODUCT_NAME}} Strong Auth](product:strong-auth) ein Passkey als zweiter Schritt hinzu.

Zwei Bausteine fehlen noch: die gleiche Antwort für alle, die nicht verrät, ob ein Konto besteht, und die eigene Bestätigungsseite, die nach dem Öffnen des Links erscheint. Beide sind noch nicht erprobt. Brightwell hat sie als Bedingung für den Livegang festgehalten.

## Die Ergebnisse

Die Zahlen stammen aus neun Wochen Pilotbetrieb.

<div data-embed="stats"></div>

## Stimme aus dem Projekt

<div data-embed="testimonials"></div>

Mehr über diesen Anwendungsfall lesen Sie in der Lösung [Anmeldung ohne Passwort](solution:passwordless-access).
