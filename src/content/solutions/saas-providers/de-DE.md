---
title: "SaaS-Anbieter"
summary: "Anmeldung für B2B-SaaS: jede Kundenorganisation getrennt, Anbindung per OIDC und eine Berechtigung, die unabhängig von der Anmeldung geprüft wird."
slug: "saas-anbieter"
status: "published"
demo: true
---

## Für wen und welches Problem

Sie betreiben eine SaaS-Anwendung für Geschäftskunden. Jeder Kunde bringt eine eigene Organisation mit eigenen Rollen mit. Manche Kunden möchten ihre eigene Firmenanmeldung nutzen. Andere melden sich mit Google, Apple oder LinkedIn an.

Viele Teams bauen dafür eine eigene Anmeldung. Sie speichern Passwörter, pflegen Rollen im Anmeldetoken und hoffen, dass jede Rolle aktuell bleibt. Jede neue Anforderung eines Kunden kostet dann Wochen.

## Unser empfohlener Ansatz

1. **Anbindung per OIDC:** Ihre Anwendung bindet {{PRODUCT_NAME}} als gewöhnlichen OIDC-Client an. Keycloak übernimmt Anmeldung, Anmeldeverfahren und Sitzungen.
2. **Organisationen getrennt halten:** Mit [{{PRODUCT_NAME}} Organisations](product:organisations) hat jede Person pro Organisation eine eigene Mitgliedschaft und Rolle.
3. **Berechtigung getrennt prüfen:** Jede Aktion wird einzeln entschieden. Eine Anmeldung allein öffnet keine Aktion.
4. **Firmenanmeldung anbieten:** Kunden mit eigenem Identitätsanbieter können ihn für ihre Organisation vorschreiben.
5. **Eine feste Adresse:** Die Anmeldeseite wird unter der eigenen Adresse des Produkts laufen, `{{LOGIN_HOST}}`. Die Adresse kommt aus der Konfiguration.

Warum die Trennung so wichtig ist, erklärt der Beitrag [Anmeldung ist keine Berechtigung](resource:signing-in-not-permission).

## Welche Funktionen diese Lösung nutzt

<div data-embed="capabilities"></div>

## Ihr nächster Schritt

Für den Einstieg empfehlen wir das [Integrations-Onboarding](service:onboarding). Betreiben Sie heute schon eine eigene Anmeldung, plant die [Migration](service:migration) den Umzug Ihrer Konten. Die technischen Einzelheiten stehen im Leitfaden [Anwendung per OIDC anbinden](resource:connect-oidc).
