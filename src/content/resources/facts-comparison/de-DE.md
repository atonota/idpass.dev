---
title: "{{PRODUCT_NAME}}, Auth0 und Okta im Vergleich"
summary: "Ein ehrlicher Vergleich von {{PRODUCT_NAME}} mit Auth0 und Okta: Standards, Abmeldung, offener Code und Datenregion, und wo {{PRODUCT_NAME}} heute schwächer ist."
slug: "vergleich-auth0-okta"
status: "published"
---

Auth0 und Okta sind gehostete Identitätsdienste mit langer Geschichte. Diese Tabelle vergleicht ihre dokumentierten Funktionen mit dem Code von {{PRODUCT_NAME}}.

Die Tabelle wurde am {{date:2026-12-26}} geprüft. Die Zellen zu Auth0 und Okta verweisen auf deren offizielle Dokumentation. Die Zellen zu {{PRODUCT_NAME}} stammen aus dem öffentlichen Produkt-Repository [{{PRODUCT_REPO}}](ext:productRepo) und den [technischen Daten](resource:facts-specifications). Tarife und Funktionen der Dienste können sich ändern. Prüfen Sie deren Dokumentation, bevor Sie entscheiden.

| Funktion | {{PRODUCT_NAME}} | Auth0 | Okta |
| --- | --- | --- | --- |
| OIDC mit PKCE | Ja | Ja ([Doku](ext:auth0Docs/get-started/authentication-and-authorization-flow/authorization-code-flow-with-pkce)) | Ja ([Doku](ext:oktaDeveloper/guides/implement-grant-type/authcodepkce/main/)) |
| Anwendungen melden sich über SAML an | Nein | Ja ([Doku](ext:auth0Docs/authenticate/single-sign-on/outbound-single-sign-on/configure-auth0-saml-identity-provider)) | Ja ([Doku](ext:oktaHelp/en-us/content/topics/apps/apps_app_integration_wizard_saml.htm)) |
| SCIM-Bereitstellung | Nein | Nur eingehend, der Tarif braucht Enterprise Connections ([Doku](ext:auth0Docs/authenticate/protocols/scim)) | Ja, ausgehend zu Anwendungen ([Doku](ext:oktaDeveloper/concepts/scim/)) |
| Passkeys | Ja | Ja ([Doku](ext:auth0Docs/authenticate/database-connections/passkeys)) | Ja ([Doku](ext:oktaHelp/oie/en-us/content/topics/identity-engine/authenticators/configure-passkeys.htm)) |
| Authenticator-App (TOTP) | Ja | Ja ([Doku](ext:auth0Docs/secure/multi-factor-authentication/multi-factor-authentication-factors/configure-otp-notifications-for-mfa)) | Ja ([Doku](ext:oktaHelp/oie/en-us/content/topics/identity-engine/authenticators/google-authenticator.htm)) |
| Device Code Flow | Nein | Ja ([Doku](ext:auth0Docs/get-started/authentication-and-authorization-flow/device-authorization-flow)) | Ja ([Doku](ext:oktaDeveloper/guides/device-authorization-grant/main/)) |
| DPoP | Nein | Ja ([Doku](ext:auth0Docs/secure/sender-constraining/demonstrating-proof-of-possession-dpop)) | Ja ([Doku](ext:oktaDeveloper/guides/dpop/nonoktaresourceserver/main/)) |
| Refresh-Token-Rotation | Im Code nicht gefunden | Ja ([Doku](ext:auth0Docs/secure/tokens/refresh-tokens/refresh-token-rotation)) | Ja ([Doku](ext:oktaDeveloper/guides/refresh-tokens/main/)) |
| OIDC Back-Channel Logout | Ja | Ja, nur im Enterprise-Tarif ([Doku](ext:auth0Docs/authenticate/login/logout/back-channel-logout)) | Nicht dokumentiert. Dokumentiert ist Front-Channel Single Logout ([Doku](ext:oktaDeveloper/guides/single-logout/openidconnect/main/)) |
| Offener Quellcode | Ja, MIT-Lizenz | Nein, gehosteter Dienst ([Doku](ext:auth0Docs/deploy-monitor/deployment-options)) | Nein, gehosteter Dienst ([Doku](ext:oktaHelp/oie/en-us/content/topics/reference/ref-prod-by-cell.htm)) |
| Datenregion | Rechenzentren in Deutschland (EU) | Australien, Kanada, EU, Japan, Vereinigtes Königreich oder USA ([Doku](ext:auth0Docs/get-started/auth0-overview/create-tenants)) | USA, EU, Australien, Japan, Kanada oder Indien ([Doku](ext:oktaHelp/oie/en-us/content/topics/reference/ref-prod-by-cell.htm)) |

## Wo {{PRODUCT_NAME}} heute schwächer ist

- Anwendungen können sich nicht über SAML anmelden. Beide Dienste bieten das an.
- Es gibt keine SCIM-Bereitstellung, keinen Device Code Flow und kein DPoP.
- Die Refresh-Token-Rotation ist im Code nicht eingestellt.
- Der Live-Anmeldeserver ist eine einzelne Instanz. Quelle: Entscheidung IP-S01, [`ip-s01-yuk-ve-kurtarma-hedefi.md`](ext:productFile/docs/kararlar/ip-s01-yuk-ve-kurtarma-hedefi.md).
- Es gibt kein Zertifikat, keinen externen Prüfbericht und keinen externen Penetrationstest. Quelle: Entscheidung IP-E11, [`ip-e11-kurumsal-hizmet-taahhudu.md`](ext:productFile/docs/kararlar/ip-e11-kurumsal-hizmet-taahhudu.md).
- Live-Zahlungen sind noch nicht offen. Quelle: Entscheidung IP-U01, [`ip-u01-satis-kosullari.md`](ext:productFile/docs/kararlar/ip-u01-satis-kosullari.md).
- SMS gehen nur über einen Testversand. Quelle: [`README.md`](ext:productFile/README.md#L860).
- Anmeldelinks per E-Mail sind auf dem Server nicht aktiv. Das Server-Image 0.1.0 installiert die nötige Erweiterung nicht. Quelle: [`Dockerfile`](ext:productFile/Dockerfile).

## Worin {{PRODUCT_NAME}} sich unterscheidet

- Der Produktcode ist offen und steht unter der MIT-Lizenz. Alle können ihn lesen und prüfen. Quelle: [`LICENSE`](ext:productFile/LICENSE).
- OIDC Back-Channel Logout gehört zum Produkt, nicht zu einem höheren Tarif. Quelle: [`tests/id-13.test.mjs`](ext:productFile/tests/id-13.test.mjs).
- Die Preisliste ist öffentlich. Die ersten 10.000 Nutzer pro Monat sind kostenlos. Quelle: Entscheidung IP-U01, [`ip-u01-satis-kosullari.md`](ext:productFile/docs/kararlar/ip-u01-satis-kosullari.md).

## Weitere Faktenblätter

<ul class="link-list" role="list">
<li><a href="resource:facts-what-is">Was ist {{PRODUCT_NAME}}?</a></li>
<li><a href="resource:facts-features">Funktionen von {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-specifications">Technische Daten von {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-architecture">So ist {{PRODUCT_NAME}} aufgebaut</a></li>
<li><a href="resource:facts-security">Sicherheit von {{PRODUCT_NAME}} in Fakten</a></li>
<li><a href="resource:facts-faq">Fragen und Antworten zu {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-releases">Versionshinweise zu {{PRODUCT_NAME}}</a></li>
</ul>
