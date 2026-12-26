---
title: "Questions and answers about {{PRODUCT_NAME}}"
summary: "Short answers about {{PRODUCT_NAME}}: standards, SAML, open code, data location, prices, online payment, certificates, vulnerability reports and the version."
slug: "questions-and-answers"
status: "published"
---

Short answers to frequent questions. Each answer is true for the date below.

These facts were checked on {{date:2026-12-26}} against the public product repository [{{PRODUCT_REPO}}](ext:productRepo). Each fact names its source.

<details>
<summary>What is {{PRODUCT_NAME}}?</summary>

{{PRODUCT_NAME}} is a shared sign-in service for applications. Applications connect to it over OpenID Connect.

</details>

<details>
<summary>Which standards does {{PRODUCT_NAME}} support?</summary>

OpenID Connect with PKCE, passkeys (WebAuthn), authenticator app codes (TOTP), OIDC Back-Channel Logout, SAML towards a company identity provider and LDAPS. The [technical specifications](resource:facts-specifications) list each one with its source.

</details>

<details>
<summary>Can applications sign in over SAML?</summary>

No. SAML works only towards a company identity provider that signs its staff in. Applications connect over OpenID Connect.

</details>

<details>
<summary>Is the code open source?</summary>

Yes. The product code is public under the MIT licence. Source: [`LICENSE`](ext:productFile/LICENSE).

</details>

<details>
<summary>Where does {{PRODUCT_NAME}} run?</summary>

In data centres in Germany (EU). The [sub-processors](page:subprocessors) page names the providers.

</details>

<details>
<summary>What does {{PRODUCT_NAME}} cost?</summary>

The first 10,000 users each month are free. Each further 1,000 users cost US$2. Own branding costs US$19 a month. Each enterprise connection costs US$49 a month. Prices exclude VAT. Source: decision IP-U01, [`ip-u01-satis-kosullari.md`](ext:productFile/docs/kararlar/ip-u01-satis-kosullari.md).

</details>

<details>
<summary>Can I pay online today?</summary>

Not yet. Live payment opens only after a separate approval. Source: decision IP-U01, [`ip-u01-satis-kosullari.md`](ext:productFile/docs/kararlar/ip-u01-satis-kosullari.md).

</details>

<details>
<summary>Does {{PRODUCT_NAME}} have security certificates?</summary>

No. There is no certificate, no external audit report and no external penetration test. Source: decision IP-E11, [`ip-e11-kurumsal-hizmet-taahhudu.md`](ext:productFile/docs/kararlar/ip-e11-kurumsal-hizmet-taahhudu.md).

</details>

<details>
<summary>How do I report a vulnerability?</summary>

Use the private report form in the [trust centre](page:trust#report). Please never report a vulnerability as a public issue.

</details>

<details>
<summary>Which version is current?</summary>

Version 0.1.0, published on 25 December 2026. The [release notes](resource:facts-releases) list the changes.

</details>

## More fact sheets

<ul class="link-list" role="list">
<li><a href="resource:facts-what-is">What is {{PRODUCT_NAME}}?</a></li>
<li><a href="resource:facts-features">Features of {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-specifications">Technical specifications of {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-architecture">How {{PRODUCT_NAME}} is built</a></li>
<li><a href="resource:facts-security">Security facts about {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-comparison">{{PRODUCT_NAME}}, Auth0 and Okta compared</a></li>
<li><a href="resource:facts-releases">Release notes of {{PRODUCT_NAME}}</a></li>
</ul>
