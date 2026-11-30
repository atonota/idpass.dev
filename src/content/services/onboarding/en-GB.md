---
title: "Integration onboarding"
summary: "Your first application uses {{PRODUCT_NAME}} for sign-in. We set up the OIDC client, test the flow and hand your team a checklist."
slug: "onboarding"
status: "published"
demo: true
---

## What you get

- A configured OIDC client for your first application. OIDC is the open standard that applications use to verify a sign-in. The client uses PKCE and an exactly defined return address.
- The sign-in methods you choose: password, e-mail sign-in link, or Google, Apple and LinkedIn.
- First rules for the actions in your application. So signing in does not automatically allow everything.
- A go-live checklist and an orderly handover to your team.

## How it runs

1. **Kick-off:** in a workshop we clarify your applications, roles and sign-in methods.
2. **Set-up:** we create the client and connect your test environment.
3. **Rules:** together we describe which action needs which check.
4. **Testing:** we test typical flows, for example an invitation sent to the wrong account.
5. **Handover:** your team receives the checklist, the test log and a training session.

## Duration and price

The package usually takes ten working days. The fixed price is EUR 4,900 for one application. Each further application costs EUR 1,900. All prices exclude VAT.

{{PRODUCT_NAME}} is not live yet. Until it is, we run the package as a pilot project in a test environment. Read the basics in the guide [Connect an application over OIDC](resource:connect-oidc).

## Frequently asked questions

<details>
<summary>What do we need to prepare?</summary>

A test environment of your application, a technical contact person and a list of your roles.

</details>

<details>
<summary>Does the package change Keycloak's code?</summary>

No. Keycloak's code stays unchanged. We work only with configuration and Keycloak's extension points.

</details>

<details>
<summary>Can we connect Facebook or X?</summary>

Not yet. Neither platform reports whether the e-mail address is confirmed. Both stay switched off until an extra check is finished.

</details>
