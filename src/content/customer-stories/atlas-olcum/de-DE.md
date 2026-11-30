---
title: "Atlas Ölçüm: zusätzliche Prüfung vor sensiblen Freigaben"
summary: "Atlas Ölçüm verlangt im Pilot vor jeder Auszahlung einen frischen zweiten Schritt. Die Nachweise für Prüfer liegen jetzt in zweieinhalb statt neun Tagen vor."
slug: "atlas-olcum"
status: "published"
demo: true
date: "2026-11-19"
---

## Das Unternehmen

Die Atlas Ölçüm A.Ş. aus Istanbul misst Kreditrisiken und finanziert Rechnungen für kleine und mittlere Unternehmen. 180 Beschäftigte betreuen rund 4.000 Firmenkunden. Das Finanzteam gibt jeden Tag Auszahlungen in Millionenhöhe frei.

## Das Problem

Eine Auszahlung hing bisher an einer Anmeldung, die bis zu acht Stunden alt sein konnte. Wer am Morgen angemeldet war, konnte am Nachmittag ohne erneute Prüfung freigeben. Der Prüfer verlangte einen Nachweis, dass vor jeder sensiblen Aktion eine frische Prüfung stattfindet. Die Nachweise zusammenzustellen kostete das Team jedes Mal neun Arbeitstage.

## Das Vorgehen

Vor dem Start prüfte die [Konfigurations- und Sicherheitsprüfung](service:security-review) die geplanten Regeln. Am {{date:2026-09-15}} begann ein Pilotprojekt in einer Testumgebung mit Testdaten.

Atlas Ölçüm benannte vier sensible Aktionen: Auszahlung freigeben, Bankverbindung ändern, Limit erhöhen und Kundendaten exportieren. Vor jeder dieser Aktionen fragt [{{PRODUCT_NAME}} Strong Auth](product:strong-auth) erneut nach dem zweiten Schritt. Das Finanzteam nutzt dafür Hardwareschlüssel. Die Entscheidung über die Aktion prüft Mitgliedschaft, Rolle und Nachweis. Ein Nachweis gilt im Pilot fünf Minuten. [Betrieb und Überwachung](service:managed-operations) betreut die Testumgebung.

Als nächsten Schritt plant Atlas Ölçüm eine Identitätsprüfung für neue Firmenkunden mit [{{PRODUCT_NAME}} Verify](product:verify). Dafür muss zuerst ein Prüfanbieter gewählt werden.

## Die Ergebnisse

Die Zahlen stammen aus dem Pilotprojekt über neun Wochen.

<div data-embed="stats"></div>

## Stimme aus dem Projekt

<div data-embed="testimonials"></div>

Mehr über diesen Ansatz lesen Sie in der Lösung [Finanzdienstleister](solution:financial-services).
