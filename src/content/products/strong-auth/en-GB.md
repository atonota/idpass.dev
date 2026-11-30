---
title: "{{PRODUCT_NAME}} Strong Auth"
summary: "Second step, passkeys and hardware keys for administrators. Plus passwordless sign-in and safe account recovery."
slug: "strong-auth"
status: "published"
demo: true
---

## More protection where it counts

A password alone protects an account poorly. {{PRODUCT_NAME}} Strong Auth adds a second step to sign-in. People confirm their sign-in with a passkey or a code on their phone. A passkey is a key that sits safely on your device and replaces a password.

Administrators use a passkey or a hardware key. Before a sensitive action, the system asks for the second step again.

<div data-embed="capabilities"></div>

## Sign-in without a password

Anyone who does not want a password receives a sign-in link by e-mail. The link works only once. The same answer for everyone is also planned: “Check your e-mail.” So the system never reveals whether an account exists. Read more in the solution [Passwordless access](solution:passwordless-access).

## Recovery and devices

Account recovery will be a separate review. Access to the e-mail inbox alone never recovers an account. A face check alone is not enough either.

A saved device is not proof of identity. When you forget a device, all sessions on that device end. When you sign out, you choose the scope: this session, another session or all devices. These flows are still planned.

## Pricing

Strong Auth adds to a {{PRODUCT_NAME}} plan. Second step and passkeys are already part of the Business plan. The module adds hardware keys, recovery and device management. All prices are per month in euros, excluding VAT.

<div data-embed="pricing"></div>

## Frequently asked questions

<details>
<summary>Can I use Strong Auth today?</summary>

Not yet. {{PRODUCT_NAME}} is not live. The second step already exists in the sign-in flow. Recovery, device management and sign-out scope have not been built yet.

</details>

<details>
<summary>Which second steps are there?</summary>

A passkey or a code on your phone. Administrators use a passkey or a hardware key.

</details>

<details>
<summary>What happens if I lose my phone?</summary>

A separate recovery review then starts. Access to your e-mail inbox alone is not enough. This review is still planned.

</details>

<details>
<summary>Is the e-mail sign-in link safe?</summary>

The link works only once. A separate confirmation on screen, after you open the link, is planned. A link also never connects two accounts.

</details>

<details>
<summary>How is the sign-in flow protected?</summary>

The flow uses PKCE. PKCE protects the sign-in code from being stolen on the way. The session cookie is closed to scripts and is sent only over encrypted connections. The return address must match an allowed address exactly.

</details>
