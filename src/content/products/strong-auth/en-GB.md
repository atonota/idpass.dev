---
title: "{{PRODUCT_NAME}} Strong Auth"
summary: "A second step, passkeys and hardware keys for administrators. Plus passwordless sign-in and account recovery with a review of its own."
slug: "strong-auth"
status: "published"
demo: true
---

## What is {{PRODUCT_NAME}} Strong Auth?

{{PRODUCT_NAME}} Strong Auth is the module for stronger sign-in, with a second step, passkeys and hardware keys for administrators. It adds passwordless sign-in and account recovery with a review of its own.

## More protection where it counts

A password is easily given away: phished by a fake email, reused from an old data breach, scribbled on a note under the keyboard. Anyone who knows only the password should still be kept out.

That is why {{PRODUCT_NAME}} Strong Auth adds a second step to sign-in. People confirm their sign-in with a passkey or a code on their phone. A passkey is a digital key that sits safely on your device and replaces a password.

Administrators face stricter rules: they use a passkey or a hardware key. Before a sensitive action, the system asks for the second step again, at exactly the moment it matters.

<div data-embed="capabilities"></div>

## Sign-in without a password

Anyone who would rather do without a password receives a sign-in link by email. The link works only once. The same answer for everyone is also planned: “Check your email.” So the system never reveals whether an account exists for an address. Read more on the [Passwordless access](solution:passwordless-access) solution page.

## Recovery and devices

Account recovery will go through a separate review. Access to the email inbox alone never recovers an account, and neither does a face check on its own. Anyone reclaiming an account will have to show more than a single proof.

A saved device is not proof of identity. When you forget a device, all sessions on that device end. When you sign out, you choose the scope: this session, another session or all devices. These flows are still planned.

## Pricing

Strong Auth is an add-on to a {{PRODUCT_NAME}} plan. The second step and passkeys are already part of the Business plan. The module adds hardware keys, recovery and device management on top. All prices are per month in euros, excluding VAT.

<div data-embed="pricing"></div>

## Frequently asked questions

<details>
<summary>Can I use Strong Auth today?</summary>

The second step is part of the sign-in flow. Authenticator apps, passkeys and recovery codes are ready. Forgetting a device and signing out everywhere are ready too. Paid sales have not started yet.

</details>

<details>
<summary>Which second steps can I use?</summary>

A passkey or a code on your phone. Administrators use a passkey or a hardware key.

</details>

<details>
<summary>What happens if I lose my phone?</summary>

A separate recovery review then begins. Access to your email inbox alone is not enough. This review is still planned.

</details>

<details>
<summary>Is the email sign-in link safe?</summary>

The link works only once. A separate on-screen confirmation, after you open the link, is planned. And a link never connects two accounts.

</details>

<details>
<summary>How is the sign-in flow protected?</summary>

The flow uses PKCE. PKCE protects the sign-in code from being intercepted in transit. The session cookie cannot be read by scripts and travels only over encrypted connections. The return address must match an allowed address exactly, character for character.

</details>
