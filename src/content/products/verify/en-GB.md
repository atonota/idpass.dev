---
title: "{{PRODUCT_NAME}} Verify"
summary: "Identity verification with an ID document and a face check before a sensitive action starts. The result feeds straight into the decision on that action."
slug: "verify"
status: "published"
demo: true
---

## Know who is really acting

Some actions need more than a sign-in. A new customer opens an account. A person changes their bank details. A merchant applies for a higher limit. In cases like these you want to know who is really in front of the screen.

{{PRODUCT_NAME}} Verify will take on this check. An external provider checks the ID document and compares the face. The Frappe part of {{PRODUCT_NAME}} assesses the result with its own rules. Only then does it allow the action.

<div data-embed="capabilities"></div>

## How a check will run

1. Your application requests an identity check for an action.
2. The person shows their ID document and their face to the camera.
3. The verification provider sends its result as a signed message.
4. {{PRODUCT_NAME}} checks the signature and processes each message only once.
5. The decision on the action uses the result as evidence.

If the camera does not start, the person can switch to their phone. They can also choose another allowed route.

## Privacy from the start

Raw document and face data are never copied into the decision record. Platform data is kept on Hetzner servers. Data held by the verification provider is kept apart. Its region will be known once a provider is chosen.

## Pricing

Verify adds to a {{PRODUCT_NAME}} plan. All prices are per month in euros, excluding VAT.

<div data-embed="pricing"></div>

## Frequently asked questions

<details>
<summary>Can I use Verify today?</summary>

No. Verify is planned. No verification provider has been chosen yet. The code that starts a check does not exist yet.

</details>

<details>
<summary>What has already been built?</summary>

The receiving code for verification messages exists in Frappe. It rejects a message with an invalid signature. It never processes the same message twice. Until a provider is chosen, it rejects every message.

</details>

<details>
<summary>Which provider will check the documents?</summary>

That is still open. As soon as a provider is chosen, we will name it on this page.

</details>

<details>
<summary>Does {{PRODUCT_NAME}} store images of my ID document?</summary>

The decision record holds no raw document or face data. It keeps only the result and its evidence.

</details>

<details>
<summary>Is a face check enough to recover an account?</summary>

No. A face check alone is not enough. Recovery will be a separate review in [{{PRODUCT_NAME}} Strong Auth](product:strong-auth).

</details>
