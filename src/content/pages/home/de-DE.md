---
title: "Eine Anmeldung für alle Ihre Anwendungen"
nav: "Startseite"
summary: "{{PRODUCT_NAME}} ist die gemeinsame Anmeldung auf Basis von Keycloak. Wer sich anmeldet und was diese Person tun darf, entscheidet {{PRODUCT_NAME}} getrennt."
path: ""
status: "published"
demo: true
---

<h2 id="permission">Anmeldung ist keine Berechtigung</h2>

Eine Person kann angemeldet sein. Das heißt noch nicht, dass sie jede Aktion ausführen darf. Ohne Mitgliedschaft in einer Organisation kann sie dort zum Beispiel keine Bestellung aufgeben.

{{PRODUCT_NAME}} beantwortet deshalb zwei Fragen getrennt. Keycloak klärt, wer eine Person ist. Der Frappe-Teil klärt, ob diese Person eine bestimmte Aktion ausführen darf. Mehr dazu lesen Sie im Leitfaden [Anmeldung ist keine Berechtigung](resource:signing-in-not-permission).

<h2 id="steps">In vier Schritten angemeldet</h2>

1. **Sie klicken auf die Schaltfläche.** In Ihrer Anwendung wählen Sie „Mit {{PRODUCT_NAME}} anmelden“.
2. **Die Anmeldeseite öffnet sich.** In der Adresszeile steht `{{LOGIN_HOST}}`.
3. **Sie bestätigen, wer Sie sind.** Dafür nutzen Sie Ihr Passwort, einen Link per E-Mail oder ein bekanntes Konto.
4. **Sie kehren zur Anwendung zurück.** Die Anwendung fragt danach gesondert, ob Sie eine Aktion ausführen dürfen.

<div data-embed="stats"></div>

<div data-embed="logos"></div>

<div data-embed="testimonials"></div>
