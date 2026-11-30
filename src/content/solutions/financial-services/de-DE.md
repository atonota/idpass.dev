---
title: "Finanzdienstleister"
summary: "Eine zusätzliche Prüfung vor sensiblen Aktionen: ein zweiter Schritt vor jeder Freigabe, eine Entscheidung über jede einzelne Aktion und später eine Identitätsprüfung für neue Kunden."
slug: "finanzdienstleister"
status: "published"
demo: true
---

## Für wen und welches Problem

Banken, Zahlungsdienste und Finanzierer arbeiten mit Aktionen, die Geld bewegen. Eine Auszahlung, eine neue Bankverbindung oder ein höheres Limit dürfen nicht an einer Anmeldung von heute Morgen hängen. Prüfer verlangen außerdem einen Nachweis, wer welche Aktion wann freigegeben hat.

Eine einmalige Anmeldung am Morgen reicht dafür nicht. Gefragt ist eine erneute Prüfung genau in dem Moment, in dem es zählt.

## Unser empfohlener Ansatz

1. **Sensible Aktionen benennen:** Sie legen fest, welche Aktionen eine zusätzliche Prüfung brauchen.
2. **Zweiten Schritt verlangen:** Vor einer sensiblen Aktion fragt das System erneut nach dem zweiten Schritt. Administratoren nutzen einen Passkey oder einen Hardwareschlüssel. Das bietet [{{PRODUCT_NAME}} Strong Auth](product:strong-auth).
3. **Jede Aktion einzeln entscheiden:** Die Entscheidung prüft Mitgliedschaft, Rolle und aktuellen Nachweis. Ein Nachweis ohne Ablaufzeit gilt nicht.
4. **Identität bei Bedarf prüfen:** Für neue Kunden kommt später [{{PRODUCT_NAME}} Verify](product:verify) hinzu. Ein externer Anbieter prüft dann Ausweis und Gesicht.
5. **Wiederherstellung absichern:** Ein verlorenes Gerät führt zu einer eigenen Prüfung. Der Zugriff auf das E-Mail-Postfach allein reicht nicht.

## Welche Funktionen diese Lösung nutzt

<div data-embed="capabilities"></div>

## Ihr nächster Schritt

Identitätsprüfung und Wiederherstellung sind noch geplant. Wir empfehlen deshalb, mit dem zweiten Schritt und der Entscheidung über Aktionen zu beginnen. Die [Konfigurations- und Sicherheitsprüfung](service:security-review) prüft Ihre Regeln, bevor Sie live gehen. Danach übernimmt [Betrieb und Überwachung](service:managed-operations) die laufende Kontrolle.
