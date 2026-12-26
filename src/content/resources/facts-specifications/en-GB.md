---
title: "Technical specifications of {{PRODUCT_NAME}}"
summary: "Which standards {{PRODUCT_NAME}} supports and which it does not: OIDC, PKCE, passkeys, TOTP, SAML, LDAPS, SCIM and more, each with its source file."
slug: "technical-specifications"
status: "published"
---

This table lists the standards and their state in the code. "No" means the code does not have it today.

These facts were checked on {{date:2026-12-26}} against the public product repository [{{PRODUCT_REPO}}](ext:productRepo). Each fact names its source.

| Standard or topic | State in {{PRODUCT_NAME}} | Source |
| --- | --- | --- |
| OpenID Connect (OIDC) | Yes. Authorization code flow. | [`README.md`](ext:productFile/README.md#L13) |
| PKCE (RFC 7636) | Required, method S256. | [`tests/id-06.test.mjs`](ext:productFile/tests/id-06.test.mjs) |
| Implicit flow and password grant | Switched off. | [`tests/headless.test.mjs`](ext:productFile/tests/headless.test.mjs) |
| Signing key rotation | New signing keys are followed when tokens are checked. | [`tests/id-197.test.mjs`](ext:productFile/tests/id-197.test.mjs) |
| Refresh token rotation | Not found in the code. | - |
| OIDC Back-Channel Logout 1.0 | Yes. | [`tests/id-13.test.mjs`](ext:productFile/tests/id-13.test.mjs) |
| Passkeys (WebAuthn) | Yes. User verification is required. | [`tests/id-62.test.mjs`](ext:productFile/tests/id-62.test.mjs) |
| Authenticator app codes (TOTP, RFC 6238) | 6 digits, 30 seconds. | [`tests/id-09.test.mjs`](ext:productFile/tests/id-09.test.mjs) |
| SAML 2.0 | Only towards a company identity provider. Applications cannot sign in over SAML. | [`tests/id-111.test.mjs`](ext:productFile/tests/id-111.test.mjs) |
| LDAP over TLS (LDAPS) | Read-only directory link, off by default. | [`tests/id-110.test.mjs`](ext:productFile/tests/id-110.test.mjs) |
| SCIM provisioning | No. | - |
| Security Event Tokens (RFC 8417, RFC 8935) | Yes, to close an identity. | [`tests/id-23.test.mjs`](ext:productFile/tests/id-23.test.mjs) |
| Native apps (RFC 8252) | Yes, desktop sign-in through the system browser. | [`tests/id-99.test.mjs`](ext:productFile/tests/id-99.test.mjs) |
| Device code flow (RFC 8628) | No. | - |
| DPoP (RFC 9449) | No. | - |
| Sign-in screen languages | Turkish, English and Arabic (right to left). | [`README.md`](ext:productFile/README.md#L576) |
| Sign-in address | `{{LOGIN_HOST}}` | [`sdk/bootstrap.mjs`](ext:productFile/sdk/bootstrap.mjs) |
| Licence | MIT | [`LICENSE`](ext:productFile/LICENSE) |

The [features](resource:facts-features) explain what these standards do for a person who signs in.

## More fact sheets

<ul class="link-list" role="list">
<li><a href="resource:facts-what-is">What is {{PRODUCT_NAME}}?</a></li>
<li><a href="resource:facts-features">Features of {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-architecture">How {{PRODUCT_NAME}} is built</a></li>
<li><a href="resource:facts-security">Security facts about {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-comparison">{{PRODUCT_NAME}}, Auth0 and Okta compared</a></li>
<li><a href="resource:facts-faq">Questions and answers about {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-releases">Release notes of {{PRODUCT_NAME}}</a></li>
</ul>
