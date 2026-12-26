---
title: "Fragen und Antworten zu {{PRODUCT_NAME}}"
summary: "Kurze Antworten zu {{PRODUCT_NAME}}: Standards, SAML, offener Code, Standort der Daten, Preise, Online-Zahlung, Zertifikate, Schwachstellen und Version."
slug: "fragen-und-antworten"
status: "published"
---

Kurze Antworten auf häufige Fragen. Jede Antwort gilt für das Datum unten.

Diese Fakten wurden am {{date:2026-12-26}} am öffentlichen Produkt-Repository [{{PRODUCT_REPO}}](ext:productRepo) geprüft. Zu jeder Aussage steht die Quelle.

<details>
<summary>Was ist {{PRODUCT_NAME}}?</summary>

{{PRODUCT_NAME}} ist ein gemeinsamer Anmeldedienst für Anwendungen. Anwendungen binden ihn über OpenID Connect an.

</details>

<details>
<summary>Welche Standards unterstützt {{PRODUCT_NAME}}?</summary>

OpenID Connect mit PKCE, Passkeys (WebAuthn), Codes einer Authenticator-App (TOTP), OIDC Back-Channel Logout, SAML zum Identitätsanbieter einer Firma und LDAPS. Die [technischen Daten](resource:facts-specifications) nennen jeden Standard mit Quelle.

</details>

<details>
<summary>Können sich Anwendungen über SAML anmelden?</summary>

Nein. SAML funktioniert nur zum Identitätsanbieter einer Firma, der deren Beschäftigte anmeldet. Anwendungen verbinden sich über OpenID Connect.

</details>

<details>
<summary>Ist der Code quelloffen?</summary>

Ja. Der Produktcode ist öffentlich und steht unter der MIT-Lizenz. Quelle: [`LICENSE`](ext:productFile/LICENSE).

</details>

<details>
<summary>Wo läuft {{PRODUCT_NAME}}?</summary>

In Rechenzentren in Deutschland (EU). Die Seite [Unterauftragsverarbeiter](page:subprocessors) nennt die Anbieter.

</details>

<details>
<summary>Was kostet {{PRODUCT_NAME}}?</summary>

Die ersten 10.000 Nutzer pro Monat sind kostenlos. Je weitere 1.000 Nutzer kosten 2 US-Dollar. Eigenes Branding kostet 19 US-Dollar im Monat. Jede Unternehmensverbindung kostet 49 US-Dollar im Monat. Die Preise verstehen sich ohne Mehrwertsteuer. Quelle: Entscheidung IP-U01, [`ip-u01-satis-kosullari.md`](ext:productFile/docs/kararlar/ip-u01-satis-kosullari.md).

</details>

<details>
<summary>Kann ich heute online bezahlen?</summary>

Noch nicht. Live-Zahlungen öffnen erst nach einer eigenen Freigabe. Quelle: Entscheidung IP-U01, [`ip-u01-satis-kosullari.md`](ext:productFile/docs/kararlar/ip-u01-satis-kosullari.md).

</details>

<details>
<summary>Hat {{PRODUCT_NAME}} Sicherheitszertifikate?</summary>

Nein. Es gibt kein Zertifikat, keinen externen Prüfbericht und keinen externen Penetrationstest. Quelle: Entscheidung IP-E11, [`ip-e11-kurumsal-hizmet-taahhudu.md`](ext:productFile/docs/kararlar/ip-e11-kurumsal-hizmet-taahhudu.md).

</details>

<details>
<summary>Wie melde ich eine Schwachstelle?</summary>

Nutzen Sie das vertrauliche Formular im [Trust Center](page:trust#report). Melden Sie eine Schwachstelle bitte nie als öffentliches Issue.

</details>

<details>
<summary>Welche Version ist aktuell?</summary>

Version 0.1.0, veröffentlicht am 25. Dezember 2026. Die [Versionshinweise](resource:facts-releases) nennen die Änderungen.

</details>

## Weitere Faktenblätter

<ul class="link-list" role="list">
<li><a href="resource:facts-what-is">Was ist {{PRODUCT_NAME}}?</a></li>
<li><a href="resource:facts-features">Funktionen von {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-specifications">Technische Daten von {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-architecture">So ist {{PRODUCT_NAME}} aufgebaut</a></li>
<li><a href="resource:facts-security">Sicherheit von {{PRODUCT_NAME}} in Fakten</a></li>
<li><a href="resource:facts-comparison">{{PRODUCT_NAME}}, Auth0 und Okta im Vergleich</a></li>
<li><a href="resource:facts-releases">Versionshinweise zu {{PRODUCT_NAME}}</a></li>
</ul>
