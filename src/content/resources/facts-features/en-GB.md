---
title: "Features of {{PRODUCT_NAME}}"
summary: "Every sign-in, second-step, session and organisation feature of {{PRODUCT_NAME}} as the code has it today, with the source file of each feature."
slug: "features"
status: "published"
---

This list names what the product code does today. The [technical specifications](resource:facts-specifications) list the standards.

These facts were checked on {{date:2026-12-26}} against the public product repository [{{PRODUCT_REPO}}](ext:productRepo). Each fact names its source.

## Signing in

- **Password sign-in, registration and password reset.** Source: [`README.md`](ext:productFile/README.md#L282).
- **Passkeys.** A passkey replaces the password with a key on the device. A lost passkey can be removed after a fresh sign-in. Source: [`README.md`](ext:productFile/README.md#L1164), [`tests/id-p298.test.mjs`](ext:productFile/tests/id-p298.test.mjs).
- **Existing accounts.** Google, Apple and Microsoft are switched on in the server settings. Facebook, LinkedIn and X can be switched on. Source: [`README.md`](ext:productFile/README.md#L702), [`tests/id-104.test.mjs`](ext:productFile/tests/id-104.test.mjs), [`providers/facebook.mjs`](ext:productFile/providers/facebook.mjs).
- **Company sign-in over SAML.** A company's own identity provider can sign its staff in. Source: [`tests/id-111.test.mjs`](ext:productFile/tests/id-111.test.mjs).
- **Company directory.** A read-only link to a company directory over LDAPS. It is off by default. Source: [`tests/id-110.test.mjs`](ext:productFile/tests/id-110.test.mjs).

## Second step

- **Authenticator app.** The app shows a new 6-digit code every 30 seconds. Administrators must use it. An organisation can require it too. Source: [`README.md`](ext:productFile/README.md#L934), [`tests/id-09.test.mjs`](ext:productFile/tests/id-09.test.mjs).
- **Recovery codes.** They open the account when the phone is lost. Source: [`README.md`](ext:productFile/README.md#L1027).
- **Fresh sign-in before sensitive actions.** The application can ask for a recent sign-in first. Source: [`README.md`](ext:productFile/README.md#L395).
- **Phone number check.** A 6-digit code is valid for 5 minutes. Text messages are sent only through a trial sender so far. Source: [`README.md`](ext:productFile/README.md#L860), [`tests/id-83.test.mjs`](ext:productFile/tests/id-83.test.mjs).

## Sessions

- **Failed sign-ins.** After 5 wrong passwords the account waits 5 minutes. The wait grows to at most 15 minutes. The account is never locked for good. Source: [`README.md`](ext:productFile/README.md#L319), [`tests/id-11.test.mjs`](ext:productFile/tests/id-11.test.mjs).
- **Devices and sessions.** A person sees their sessions, signs out another device and forgets a device. Source: [`README.md`](ext:productFile/README.md#L291).
- **Signing out everywhere.** Signing out reaches every connected application and every browser tab. Source: [`README.md`](ext:productFile/README.md#L679), [`tests/id-13.test.mjs`](ext:productFile/tests/id-13.test.mjs).

## Organisations

- **Organisations with verified domains.** An email domain can suggest the company sign-in. The suggestion never starts a sign-in by itself. Source: [`README.md`](ext:productFile/README.md#L88), [`tests/id-p230.test.mjs`](ext:productFile/tests/id-p230.test.mjs).
- **Closing an identity.** A company can close a person's identity with a signed message. Source: [`README.md`](ext:productFile/README.md#L146), [`tests/id-23.test.mjs`](ext:productFile/tests/id-23.test.mjs).

## For developers

- **SDK package {{SDK_PACKAGE}} 0.1.0.** It is installed from the release file. Source: [`docs/surum/0.1.0.md`](ext:productFile/docs/surum/0.1.0.md).
- **Examples for many languages and frameworks.** Source: [`sdk`](ext:productFile/sdk).
- **Desktop sign-in.** Desktop apps sign in through the system browser. This has not been tried against the live server yet. Source: [`README.md`](ext:productFile/README.md#L585).

## More fact sheets

<ul class="link-list" role="list">
<li><a href="resource:facts-what-is">What is {{PRODUCT_NAME}}?</a></li>
<li><a href="resource:facts-specifications">Technical specifications of {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-architecture">How {{PRODUCT_NAME}} is built</a></li>
<li><a href="resource:facts-security">Security facts about {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-comparison">{{PRODUCT_NAME}}, Auth0 and Okta compared</a></li>
<li><a href="resource:facts-faq">Questions and answers about {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-releases">Release notes of {{PRODUCT_NAME}}</a></li>
</ul>
