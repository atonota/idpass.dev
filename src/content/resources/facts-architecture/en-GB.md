---
title: "How {{PRODUCT_NAME}} is built"
summary: "The parts of {{PRODUCT_NAME}}: the identity layer, the sign-in screens, the application layer, the control panel and the SDK, with the path of each sign-in."
slug: "architecture"
status: "published"
---

{{PRODUCT_NAME}} has five parts. Each part has one job.

These facts were checked on {{date:2026-12-26}} against the public product repository [{{PRODUCT_REPO}}](ext:productRepo). Each fact names its source.

## The parts

1. **Identity layer.** Open-source identity and access management software checks who a person is. Its code stays unchanged. The product adds two small server extensions through the software's own extension points. Source: [`spi`](ext:productFile/spi), [`Dockerfile`](ext:productFile/Dockerfile).
2. **Sign-in and email screens.** The product's own screens in three languages. Source: [`theme`](ext:productFile/theme).
3. **Application layer.** It keeps memberships and decides on actions. It is built with the corecore SDK. Read more on the [product page](product:idp-pass).
4. **Control panel.** It handles quotes, invoices, applications and payments. Source: [`control`](ext:productFile/control), decision IP-U01, [`ip-u01-satis-kosullari.md`](ext:productFile/docs/kararlar/ip-u01-satis-kosullari.md).
5. **SDK.** The package {{SDK_PACKAGE}} connects an application. Source: [`docs/surum/0.1.0.md`](ext:productFile/docs/surum/0.1.0.md).

## The path of one sign-in

1. The person presses the sign-in button in your application.
2. The browser opens the sign-in screen at `{{LOGIN_HOST}}`.
3. The identity layer checks the password, the passkey or the outside account.
4. The browser returns to your application with a one-time code. PKCE protects this code.
5. Your application exchanges the code for tokens and checks their signature.
6. The application layer decides whether the person may carry out the action.

The guide [Connect an application over OIDC](resource:connect-oidc) shows these steps for your own application.

## Where it runs

- The live sign-in server is one instance. Its database runs on the same machine. Source: decision IP-S01, [`ip-s01-yuk-ve-kurtarma-hedefi.md`](ext:productFile/docs/kararlar/ip-s01-yuk-ve-kurtarma-hedefi.md).
- The servers are in data centres in Germany (EU). See the [sub-processors](page:subprocessors).

## More fact sheets

<ul class="link-list" role="list">
<li><a href="resource:facts-what-is">What is {{PRODUCT_NAME}}?</a></li>
<li><a href="resource:facts-features">Features of {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-specifications">Technical specifications of {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-security">Security facts about {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-comparison">{{PRODUCT_NAME}}, Auth0 and Okta compared</a></li>
<li><a href="resource:facts-faq">Questions and answers about {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-releases">Release notes of {{PRODUCT_NAME}}</a></li>
</ul>
