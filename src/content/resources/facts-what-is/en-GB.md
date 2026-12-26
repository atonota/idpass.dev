---
title: "What is {{PRODUCT_NAME}}?"
summary: "What {{PRODUCT_NAME}} is, who publishes it, where its code lives and what it costs: a short fact sheet with a source for every fact."
slug: "what-is-idp-pass"
status: "published"
---

{{PRODUCT_NAME}} is a shared sign-in service for applications. Applications connect to it over OpenID Connect (OIDC), the open standard for checking a sign-in. The sign-in screen runs at `{{LOGIN_HOST}}`.

These facts were checked on {{date:2026-12-26}} against the public product repository [{{PRODUCT_REPO}}](ext:productRepo). Each fact names its source.

## In short

- **What it does:** it confirms who a person is. Each application then decides what that person may do. Signing in alone grants no permission. Source: [`README.md`](ext:productFile/README.md).
- **How applications connect:** as OIDC clients, with the authorization code flow and PKCE. Source: [`README.md`](ext:productFile/README.md#L13).
- **Who publishes it:** AtonotA Arge Teknolojileri A.Ş. publishes this website. AtonotA is the holding company of {{PRODUCT_NAME}} and corecore. Read more [about us](page:company).
- **Code and licence:** the product code is public under the MIT licence. Source: [`LICENSE`](ext:productFile/LICENSE).
- **Current version:** 0.1.0, published on {{date:2026-12-25}}. Source: [release 0.1.0](ext:productRelease).
- **Languages of the sign-in screens:** Turkish, English and Arabic. Source: [`README.md`](ext:productFile/README.md#L576).
- **Price:** the first 10,000 users each month are free. Each further 1,000 users cost US$2. Source: decision IP-U01, [`ip-u01-satis-kosullari.md`](ext:productFile/docs/kararlar/ip-u01-satis-kosullari.md). See also the [prices on the product page](product:idp-pass#pricing).

## What it is not

- It is not a permission system for your application. Your application keeps its own rules for actions.
- It does not take live payments yet. Live payment opens only after a separate approval. Source: decision IP-U01, [`ip-u01-satis-kosullari.md`](ext:productFile/docs/kararlar/ip-u01-satis-kosullari.md).

## More fact sheets

<ul class="link-list" role="list">
<li><a href="resource:facts-features">Features of {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-specifications">Technical specifications of {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-architecture">How {{PRODUCT_NAME}} is built</a></li>
<li><a href="resource:facts-security">Security facts about {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-comparison">{{PRODUCT_NAME}}, Auth0 and Okta compared</a></li>
<li><a href="resource:facts-faq">Questions and answers about {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-releases">Release notes of {{PRODUCT_NAME}}</a></li>
</ul>
