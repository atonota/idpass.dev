---
title: "SaaS-Anbieter"
summary: "Anmeldung für B2B-SaaS: jede Kundenorganisation sauber getrennt, Anbindung per OIDC und eine Berechtigung, die unabhängig von der Anmeldung geprüft wird."
slug: "saas-anbieter"
status: "published"
demo: true
---

## Jeder Kunde bringt eigene Regeln mit

Der neue Großkunde unterschreibt am Donnerstag. Am Freitag kommt die erste Bitte: Die eigene Firmenanmeldung soll Pflicht sein, und das Lager braucht andere Rollen als der Einkauf. Ihr Team blickt auf das selbst gebaute Anmeldesystem und rechnet in Wochen.

Sie betreiben eine SaaS-Anwendung für Geschäftskunden. Jeder Kunde bringt eine eigene Organisation mit eigenen Rollen mit. Manche Kunden möchten ihre eigene Firmenanmeldung nutzen, andere melden sich mit Google, Apple oder LinkedIn an.

Viele Teams bauen dafür eine eigene Anmeldung. Sie speichern Passwörter, pflegen Rollen im Anmeldetoken und hoffen, dass jede Rolle aktuell bleibt. Jede neue Anforderung eines Kunden kostet dann Wochen.

## Unser empfohlener Ansatz

1. **Anbindung per OIDC:** Ihre Anwendung bindet {{PRODUCT_NAME}} als gewöhnlicher OIDC-Client an. Die Identitätsschicht übernimmt Anmeldung, Anmeldeverfahren und Sitzungen.
2. **Organisationen getrennt halten:** Mit [{{PRODUCT_NAME}} Organisations](product:organisations) hat jede Person in jeder Organisation eine eigene Mitgliedschaft und Rolle.
3. **Berechtigung getrennt prüfen:** Jede Aktion wird einzeln entschieden. Eine Anmeldung allein öffnet keine Aktion.
4. **Firmenanmeldung anbieten:** Kunden mit eigenem Identitätsanbieter können ihn für ihre Organisation vorschreiben.
5. **Eine feste Adresse:** Die Anmeldeseite läuft unter der eigenen Adresse des Produkts, `{{LOGIN_HOST}}`. Die Adresse kommt aus der Konfiguration.

Warum die Trennung so viel ausmacht, erklärt der Beitrag [Anmeldung ist keine Berechtigung](resource:signing-in-not-permission).

## Rechte in einer Organisation übergeben

Eine Beraterin arbeitet für zwei Kundenorganisationen. In der ersten gibt sie Einkaufsanträge frei. In der zweiten darf sie die Anträge nur lesen.

Weisen Sie bei der Übergabe die Freigaberolle in der ersten Organisation der neuen Ansprechperson zu. Entziehen Sie der Beraterin diese Rolle. Testen Sie zwei Aktionen in Ihrer Anwendung. Die Anwendung sollte die Freigabe durch die Beraterin in der ersten Organisation ablehnen. In der zweiten sollte sie die Anträge weiterhin lesen können.

## Welche Funktionen diese Lösung nutzt

<div data-embed="capabilities"></div>

## Ihr nächster Schritt

Ein neuer Kunde mit eigenen Regeln ist eine Frage der Einrichtung, kein neues Projekt. <!-- demo -->Für den Einstieg empfehlen wir das [Integrations-Onboarding](service:onboarding).<!-- /demo --> <!-- demo -->Betreiben Sie heute schon eine eigene Anmeldung, plant die [Migration](service:migration) den Umzug Ihrer Konten.<!-- /demo --> Die technischen Einzelheiten stehen im Leitfaden [Anwendung per OIDC anbinden](resource:connect-oidc).
