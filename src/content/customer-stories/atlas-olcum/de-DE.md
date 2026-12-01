---
title: "Atlas Ölçüm: ein frischer Schlüssel vor jeder Auszahlung"
summary: "Bei Atlas Ölçüm genügte eine Anmeldung vom Morgen, um am Nachmittag Geld freizugeben. Im Pilot verlangt jede Auszahlung einen frischen zweiten Schritt, und die Prüfnachweise liegen nach zweieinhalb statt nach neun Tagen vor."
slug: "atlas-olcum"
status: "published"
demo: true
date: "2026-11-19"
---

## Das Unternehmen

Die Atlas Ölçüm A.Ş. aus Istanbul misst Kreditrisiken und finanziert Rechnungen für kleine und mittlere Unternehmen. 180 Beschäftigte betreuen rund 4.000 Firmenkunden. Über die Tische des Finanzteams gehen jeden Tag Auszahlungen in Millionenhöhe, und jede davon braucht eine Freigabe.

## Das Problem

Eine Freigabe hing bisher an einer Anmeldung, die bis zu acht Stunden alt sein konnte. Wer sich um acht Uhr morgens angemeldet hatte, konnte um vier Uhr nachmittags eine Auszahlung freigeben, ohne dass das System noch einmal nachfragte. Ein offener Laptop in der Mittagspause genügte.

Die Prüfstelle wollte schwarz auf weiß sehen, dass vor jeder sensiblen Aktion eine frische Prüfung stattfindet. Diese Nachweise zusammenzutragen kostete das Team jedes Mal neun Arbeitstage.

## Das Vorgehen

Bevor der Pilot begann, nahm die [Konfigurations- und Sicherheitsprüfung](service:security-review) die geplanten Regeln unter die Lupe. Am {{date:2026-09-15}} startete das Pilotprojekt in einer Testumgebung mit Testdaten.

Atlas Ölçüm benannte vier Aktionen, bei denen ein Fehler richtig teuer würde: Auszahlung freigeben, Bankverbindung ändern, Limit erhöhen und Kundendaten exportieren. Vor jeder davon fragt [{{PRODUCT_NAME}} Strong Auth](product:strong-auth) erneut nach dem zweiten Schritt. Das Finanzteam nutzt dafür Hardwareschlüssel. Bevor das System über die Aktion entscheidet, prüft es drei Dinge: Mitgliedschaft, Rolle und Nachweis. Ein Nachweis gilt im Pilot fünf Minuten, danach fragt das System wieder. [Betrieb und Überwachung](service:managed-operations) betreut die Testumgebung.

Als Nächstes will Atlas Ölçüm die Identität neuer Firmenkunden mit [{{PRODUCT_NAME}} Verify](product:verify) prüfen. Vorher muss das Unternehmen einen Prüfanbieter wählen.

## Die Ergebnisse

Die Zahlen stammen aus neun Wochen Pilotbetrieb.

<div data-embed="stats"></div>

## Stimme aus dem Projekt

<div data-embed="testimonials"></div>

Mehr über diesen Ansatz lesen Sie in der Lösung [Finanzdienstleister](solution:financial-services).
