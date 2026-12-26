---
title: "So ist {{PRODUCT_NAME}} aufgebaut"
summary: "Die Teile von {{PRODUCT_NAME}}: Identitätsschicht, Anmeldeseiten, Anwendungsschicht, Kontrollzentrum und SDK, dazu der Weg einer einzelnen Anmeldung."
slug: "aufbau"
status: "published"
---

{{PRODUCT_NAME}} hat fünf Teile. Jeder Teil hat eine Aufgabe.

Diese Fakten wurden am {{date:2026-12-26}} am öffentlichen Produkt-Repository [{{PRODUCT_REPO}}](ext:productRepo) geprüft. Zu jeder Aussage steht die Quelle.

## Die Teile

1. **Identitätsschicht.** Quelloffene Software für Identitäts- und Zugriffsverwaltung prüft, wer eine Person ist. Ihr Code bleibt unverändert. Das Produkt ergänzt zwei kleine Servererweiterungen über die Erweiterungspunkte der Software selbst. Quelle: [`spi`](ext:productFile/spi), [`Dockerfile`](ext:productFile/Dockerfile).
2. **Anmelde- und E-Mail-Seiten.** Die eigenen Seiten des Produkts in drei Sprachen. Quelle: [`theme`](ext:productFile/theme).
3. **Anwendungsschicht.** Sie verwaltet Mitgliedschaften und entscheidet über Aktionen. Sie ist mit dem corecore SDK gebaut. Mehr auf der [Produktseite](product:idp-pass).
4. **Kontrollzentrum.** Es verwaltet Angebote, Rechnungen, Anwendungen und Zahlungen. Quelle: [`control`](ext:productFile/control), Entscheidung IP-U01, [`ip-u01-satis-kosullari.md`](ext:productFile/docs/kararlar/ip-u01-satis-kosullari.md).
5. **SDK.** Das Paket {{SDK_PACKAGE}} bindet eine Anwendung an. Quelle: [`docs/surum/0.1.0.md`](ext:productFile/docs/surum/0.1.0.md).

## Der Weg einer Anmeldung

1. Die Person drückt in Ihrer Anwendung auf die Anmeldeschaltfläche.
2. Der Browser öffnet die Anmeldeseite unter `{{LOGIN_HOST}}`.
3. Die Identitätsschicht prüft Passwort, Passkey oder das fremde Konto.
4. Der Browser kehrt mit einem einmaligen Code zu Ihrer Anwendung zurück. PKCE schützt diesen Code.
5. Ihre Anwendung tauscht den Code gegen Tokens und prüft deren Signatur.
6. Die Anwendungsschicht entscheidet, ob die Person die Aktion ausführen darf.

Die Anleitung [Eine Anwendung über OIDC anbinden](resource:connect-oidc) zeigt diese Schritte für Ihre eigene Anwendung.

## Wo es läuft

- Der Live-Anmeldeserver ist eine einzelne Instanz. Seine Datenbank läuft auf derselben Maschine. Quelle: Entscheidung IP-S01, [`ip-s01-yuk-ve-kurtarma-hedefi.md`](ext:productFile/docs/kararlar/ip-s01-yuk-ve-kurtarma-hedefi.md).
- Die Server stehen in Rechenzentren in Deutschland (EU). Siehe die [Unterauftragsverarbeiter](page:subprocessors).

## Weitere Faktenblätter

<ul class="link-list" role="list">
<li><a href="resource:facts-what-is">Was ist {{PRODUCT_NAME}}?</a></li>
<li><a href="resource:facts-features">Funktionen von {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-specifications">Technische Daten von {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-security">Sicherheit von {{PRODUCT_NAME}} in Fakten</a></li>
<li><a href="resource:facts-comparison">{{PRODUCT_NAME}}, Auth0 und Okta im Vergleich</a></li>
<li><a href="resource:facts-faq">Fragen und Antworten zu {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-releases">Versionshinweise zu {{PRODUCT_NAME}}</a></li>
</ul>
