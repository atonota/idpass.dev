---
title: "Integration onboarding"
summary: "Your first application gets its sign-in from {{PRODUCT_NAME}}. We set up the OIDC client, test every flow that matters and hand your team a go-live checklist."
slug: "onboarding"
status: "published"
demo: true
---

The first connection sets the tone for every one that follows. Get it right, and each further application becomes routine. This package guides your first application through that connection step by step, and leaves your team knowing how to carry on alone.

## What you get

- A configured OIDC client for your first application. OIDC is the open standard that applications use to verify a sign-in. The client uses PKCE and an exactly defined return address.
- The sign-in methods of your choice: password, email sign-in link, or Google, Apple and LinkedIn.
- Initial rules for the actions in your application. Signing in is not permission: being signed in does not mean being allowed to do everything.
- A go-live checklist and an orderly handover to your team.

## How it works

1. **Kick-off:** in a workshop we go through your applications, roles and sign-in methods.
2. **Set-up:** we create the client and connect your test environment.
3. **Rules:** together we describe which action needs which check.
4. **Testing:** we run through typical flows, awkward ones included, such as an invitation sent to the wrong account.
5. **Handover:** your team receives the checklist, the test log and a training session.

## Duration and price

The package usually takes ten working days. The fixed price is €4,900 for one application, and each further application costs €1,900. All prices exclude VAT.

{{PRODUCT_NAME}} is not live yet. Until it is, we run the package as a pilot project in a test environment. Read the basics in the guide [Connect an application over OIDC](resource:connect-oidc).

## Frequently asked questions

<details>
<summary>What do we need to prepare?</summary>

Three things: a test environment for your application, a technical contact person and a list of your roles.

</details>

<details>
<summary>Does the package change the identity layer's code?</summary>

No. The code of the identity layer stays untouched. We work only with configuration and the extension points it provides.

</details>

<details>
<summary>Can we connect Facebook or X?</summary>

Not yet. Neither platform reports whether an email address has been confirmed. So both stay switched off until an extra check closes that gap.

</details>
