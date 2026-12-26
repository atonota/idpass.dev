---
title: "Security facts about {{PRODUCT_NAME}}"
summary: "How {{PRODUCT_NAME}} protects sign-ins, sessions and backups, its service targets, and what it does not have: no certificates and no external penetration test."
slug: "security-facts"
status: "published"
---

This page lists the security rules in the code and the recorded decisions. It also says what is missing.

These facts were checked on {{date:2026-12-26}} against the public product repository [{{PRODUCT_REPO}}](ext:productRepo). Each fact names its source.

## Sign-in

- **PKCE is required.** The implicit flow and the password grant are off. Source: [`tests/id-06.test.mjs`](ext:productFile/tests/id-06.test.mjs), [`tests/headless.test.mjs`](ext:productFile/tests/headless.test.mjs).
- **The return address must match exactly.** Applications read it from their own settings, never from user input. Source: [`README.md`](ext:productFile/README.md#L13).
- **Failed sign-ins slow down.** After 5 wrong passwords the account waits 5 minutes, at most 15 minutes. Source: [`tests/id-11.test.mjs`](ext:productFile/tests/id-11.test.mjs).
- **Administrators need a second step.** They enter a password and an authenticator app code. Source: [`README.md`](ext:productFile/README.md#L934).
- **The admin console answers only allowed networks.** Without that setting only the server itself reaches it. Source: [`Dockerfile`](ext:productFile/Dockerfile).

## Sessions

- **Session cookies of the server SDKs** are Secure, HttpOnly and SameSite=Lax. Source: [`sdk/go/login.go`](ext:productFile/sdk/go/login.go#L102).
- **The browser client keeps no password** in its screen state. Source: [`README.md`](ext:productFile/README.md#L1).

## Backups and recovery

- **Encrypted backups can be restored.** The restore tool accepts AES-256-GCM sealed backups. Source: [`README.md`](ext:productFile/README.md#L1275).
- **The daily live backup** is set up by the hosting panel, the owner says. The team has not seen this backup yet. Source: decision IP-S01, [`ip-s01-yuk-ve-kurtarma-hedefi.md`](ext:productFile/docs/kararlar/ip-s01-yuk-ve-kurtarma-hedefi.md).

## Service targets

Decision IP-S01 of {{date:2026-12-25}} sets these targets. Source: [`ip-s01-yuk-ve-kurtarma-hedefi.md`](ext:productFile/docs/kararlar/ip-s01-yuk-ve-kurtarma-hedefi.md).

| Target | Value | Measured |
| --- | --- | --- |
| Availability per month | at least 99.5% | not yet |
| Recovery time | at most 4 hours | database restore 3.1 seconds in a trial |
| Data loss | at most 24 hours | not yet |

## Incidents and reports

- **An incident rehearsal** took place on {{date:2026-12-25}} in the trial environment. Source: decision IP-B63, [`ip-b63-olay-mudahalesi-provasi.md`](ext:productFile/docs/kararlar/ip-b63-olay-mudahalesi-provasi.md).
- **Vulnerabilities** go to the private report form in the [trust centre](page:trust#report).

## What it does not have

- **No certificate and no external audit report.** Source: decision IP-E11, [`ip-e11-kurumsal-hizmet-taahhudu.md`](ext:productFile/docs/kararlar/ip-e11-kurumsal-hizmet-taahhudu.md).
- **No external penetration test.** Source: decision IP-E11, [`ip-e11-kurumsal-hizmet-taahhudu.md`](ext:productFile/docs/kararlar/ip-e11-kurumsal-hizmet-taahhudu.md).

## More fact sheets

<ul class="link-list" role="list">
<li><a href="resource:facts-what-is">What is {{PRODUCT_NAME}}?</a></li>
<li><a href="resource:facts-features">Features of {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-specifications">Technical specifications of {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-architecture">How {{PRODUCT_NAME}} is built</a></li>
<li><a href="resource:facts-comparison">{{PRODUCT_NAME}}, Auth0 and Okta compared</a></li>
<li><a href="resource:facts-faq">Questions and answers about {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-releases">Release notes of {{PRODUCT_NAME}}</a></li>
</ul>
