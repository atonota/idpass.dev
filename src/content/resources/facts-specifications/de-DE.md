---
title: "Technische Daten von {{PRODUCT_NAME}}"
summary: "Welche Standards {{PRODUCT_NAME}} unterstützt und welche nicht: OIDC, PKCE, Passkeys, TOTP, SAML, LDAPS, SCIM und mehr, jeweils mit Quelldatei."
slug: "technische-daten"
status: "published"
---

Diese Tabelle nennt die Standards und ihren Stand im Code. „Nein“ heißt: Der Code hat es heute nicht.

Diese Fakten wurden am {{date:2026-12-26}} am öffentlichen Produkt-Repository [{{PRODUCT_REPO}}](ext:productRepo) geprüft. Zu jeder Aussage steht die Quelle.

| Standard oder Thema | Stand in {{PRODUCT_NAME}} | Quelle |
| --- | --- | --- |
| OpenID Connect (OIDC) | Ja. Authorization Code Flow. | [`README.md`](ext:productFile/README.md#L13) |
| PKCE (RFC 7636) | Pflicht, Verfahren S256. | [`tests/id-06.test.mjs`](ext:productFile/tests/id-06.test.mjs) |
| Implicit Flow und Password Grant | Ausgeschaltet. | [`tests/headless.test.mjs`](ext:productFile/tests/headless.test.mjs) |
| Wechsel der Signaturschlüssel | Neue Signaturschlüssel werden bei der Tokenprüfung übernommen. | [`tests/id-197.test.mjs`](ext:productFile/tests/id-197.test.mjs) |
| Refresh-Token-Rotation | Im Code nicht gefunden. | - |
| OIDC Back-Channel Logout 1.0 | Ja. | [`tests/id-13.test.mjs`](ext:productFile/tests/id-13.test.mjs) |
| Passkeys (WebAuthn) | Ja. Die Prüfung der Person ist Pflicht. | [`tests/id-62.test.mjs`](ext:productFile/tests/id-62.test.mjs) |
| Codes einer Authenticator-App (TOTP, RFC 6238) | 6 Stellen, 30 Sekunden. | [`tests/id-09.test.mjs`](ext:productFile/tests/id-09.test.mjs) |
| SAML 2.0 | Nur zum Identitätsanbieter einer Firma. Anwendungen können sich nicht über SAML anmelden. | [`tests/id-111.test.mjs`](ext:productFile/tests/id-111.test.mjs) |
| LDAP über TLS (LDAPS) | Nur lesende Verzeichnisverbindung, standardmäßig aus. | [`tests/id-110.test.mjs`](ext:productFile/tests/id-110.test.mjs) |
| SCIM-Bereitstellung | Nein. | - |
| Security Event Tokens (RFC 8417, RFC 8935) | Ja, um eine Identität zu schließen. | [`tests/id-23.test.mjs`](ext:productFile/tests/id-23.test.mjs) |
| Native Apps (RFC 8252) | Ja, Anmeldung in Desktop-Apps über den Systembrowser. | [`tests/id-99.test.mjs`](ext:productFile/tests/id-99.test.mjs) |
| Device Code Flow (RFC 8628) | Nein. | - |
| DPoP (RFC 9449) | Nein. | - |
| Sprachen der Anmeldeseiten | Türkisch, Englisch und Arabisch (von rechts nach links). | [`README.md`](ext:productFile/README.md#L576) |
| Anmeldeadresse | `{{LOGIN_HOST}}` | [`sdk/bootstrap.mjs`](ext:productFile/sdk/bootstrap.mjs) |
| Lizenz | MIT | [`LICENSE`](ext:productFile/LICENSE) |

Die [Funktionen](resource:facts-features) erklären, was diese Standards für eine Person bei der Anmeldung bedeuten.

## Weitere Faktenblätter

<ul class="link-list" role="list">
<li><a href="resource:facts-what-is">Was ist {{PRODUCT_NAME}}?</a></li>
<li><a href="resource:facts-features">Funktionen von {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-architecture">So ist {{PRODUCT_NAME}} aufgebaut</a></li>
<li><a href="resource:facts-security">Sicherheit von {{PRODUCT_NAME}} in Fakten</a></li>
<li><a href="resource:facts-comparison">{{PRODUCT_NAME}}, Auth0 und Okta im Vergleich</a></li>
<li><a href="resource:facts-faq">Fragen und Antworten zu {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-releases">Versionshinweise zu {{PRODUCT_NAME}}</a></li>
</ul>
