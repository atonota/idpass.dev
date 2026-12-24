---
title: "Anmeldung ohne Passwort"
summary: "Ihre Nutzerinnen und Nutzer melden sich mit einem Link per E-Mail an, der nur einmal gilt. Und das System soll dabei nie verraten, ob zu einer Adresse ein Konto besteht."
slug: "anmeldung-ohne-passwort"
status: "published"
demo: true
---

## Wenn das Passwort zur Hürde wird

Einmal im Quartal öffnet jemand das Kundenportal, um eine Rechnung herunterzuladen. Das Passwort? Längst vergessen. Es folgen drei Fehlversuche, ein gesperrtes Konto und eine Anfrage beim Support, die niemandem Freude macht.

Passwörter werden vergessen, wiederverwendet und gestohlen. Bei Anwendungen, die Menschen nur gelegentlich nutzen, ist das Passwort oft die größte Hürde. Jedes vergessene Passwort erzeugt eine Anfrage beim Support.

Gleichzeitig darf eine Anmeldung ohne Passwort keine neue Lücke öffnen. Sie darf nicht verraten, welche E-Mail-Adressen ein Konto haben. Und sie darf keine Konten heimlich verknüpfen.

## Unser empfohlener Ansatz

1. **Link statt Passwort:** Die Person gibt ihre E-Mail-Adresse ein und erhält einen Anmeldelink. Der Link gilt nur einmal.
2. **Gleiche Antwort für alle:** Das System antwortet immer: „Prüfen Sie Ihr E-Mail-Postfach.“ So erfährt niemand, ob zu einer Adresse ein Konto besteht.
3. **Zusätzliche Bestätigung:** Nach dem Öffnen des Links bestätigt die Person die Anmeldung noch einmal auf dem Bildschirm. Das bloße Öffnen des Links meldet also niemanden an.
4. **Keine Verknüpfung über E-Mail:** Ein Link per E-Mail verknüpft nie zwei Konten.
5. **Mehr Schutz bei Bedarf:** Mit [{{PRODUCT_NAME}} Strong Auth](product:strong-auth) fügen Sie einen Passkey als zweiten Schritt hinzu.

## Welche Funktionen diese Lösung nutzt

<div data-embed="capabilities"></div>

## Ehrlicher Stand und nächster Schritt

Das Ziel: ein Zugang ohne Passwort, das man vergessen könnte, und ohne neue Lücke. Der Link gilt nur einmal. Die zusätzliche Bestätigung auf dem Bildschirm hat ihre Tests bestanden. An der gleichen Antwort für alle arbeiten wir. Der Weg geht in Betrieb, sobald er auf dem Server eingeschaltet ist. Melden sich Ihre Nutzerinnen und Nutzer bisher mit Passwort an, plant die [Migration](service:migration) den Umstieg. Für eine neue Anwendung beginnen Sie mit dem [Integrations-Onboarding](service:onboarding).
