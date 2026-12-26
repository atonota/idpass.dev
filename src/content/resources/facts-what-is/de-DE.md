---
title: "Was ist {{PRODUCT_NAME}}?"
summary: "Was {{PRODUCT_NAME}} ist, wer es veröffentlicht, wo der Code liegt und was es kostet: ein kurzes Faktenblatt mit einer Quelle zu jeder Aussage."
slug: "was-ist-idp-pass"
status: "published"
---

{{PRODUCT_NAME}} ist ein gemeinsamer Anmeldedienst für Anwendungen. Anwendungen binden ihn über OpenID Connect (OIDC) an, den offenen Standard zur Prüfung einer Anmeldung. Die Anmeldeseite läuft unter `{{LOGIN_HOST}}`.

Diese Fakten wurden am {{date:2026-12-26}} am öffentlichen Produkt-Repository [{{PRODUCT_REPO}}](ext:productRepo) geprüft. Zu jeder Aussage steht die Quelle.

## Kurz gesagt

- **Was es tut:** Es bestätigt, wer eine Person ist. Danach entscheidet jede Anwendung selbst, was diese Person darf. Die Anmeldung allein erlaubt noch keine Aktion. Quelle: [`README.md`](ext:productFile/README.md).
- **Wie Anwendungen sich verbinden:** als OIDC-Clients, mit dem Authorization Code Flow und PKCE. Quelle: [`README.md`](ext:productFile/README.md#L13).
- **Wer es veröffentlicht:** Die AtonotA Arge Teknolojileri A.Ş. veröffentlicht diese Website. AtonotA ist die Holding von {{PRODUCT_NAME}} und corecore. Mehr [über uns](page:company).
- **Code und Lizenz:** Der Produktcode ist öffentlich und steht unter der MIT-Lizenz. Quelle: [`LICENSE`](ext:productFile/LICENSE).
- **Aktuelle Version:** 0.1.0, veröffentlicht am {{date:2026-12-25}}. Quelle: [Version 0.1.0](ext:productRelease).
- **Sprachen der Anmeldeseiten:** Türkisch, Englisch und Arabisch. Quelle: [`README.md`](ext:productFile/README.md#L576).
- **Preis:** Die ersten 10.000 Nutzer pro Monat sind kostenlos. Je weitere 1.000 Nutzer kosten 2 US-Dollar. Quelle: Entscheidung IP-U01, [`ip-u01-satis-kosullari.md`](ext:productFile/docs/kararlar/ip-u01-satis-kosullari.md). Siehe auch die [Preise auf der Produktseite](product:idp-pass#preise).

## Was es nicht ist

- Es ist kein Berechtigungssystem für Ihre Anwendung. Ihre Anwendung behält ihre eigenen Regeln für Aktionen.
- Es nimmt noch keine Zahlungen im Live-Betrieb an. Live-Zahlungen öffnen erst nach einer eigenen Freigabe. Quelle: Entscheidung IP-U01, [`ip-u01-satis-kosullari.md`](ext:productFile/docs/kararlar/ip-u01-satis-kosullari.md).

## Weitere Faktenblätter

<ul class="link-list" role="list">
<li><a href="resource:facts-features">Funktionen von {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-specifications">Technische Daten von {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-architecture">So ist {{PRODUCT_NAME}} aufgebaut</a></li>
<li><a href="resource:facts-security">Sicherheit von {{PRODUCT_NAME}} in Fakten</a></li>
<li><a href="resource:facts-comparison">{{PRODUCT_NAME}}, Auth0 und Okta im Vergleich</a></li>
<li><a href="resource:facts-faq">Fragen und Antworten zu {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-releases">Versionshinweise zu {{PRODUCT_NAME}}</a></li>
</ul>
