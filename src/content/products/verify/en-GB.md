---
title: "{{PRODUCT_NAME}} Verify"
summary: "Planned: identity verification with an ID document and a face check before a sensitive action starts. The result will feed straight into the decision on that action."
slug: "verify"
status: "published"
demo: true
---

## What is {{PRODUCT_NAME}} Verify?

{{PRODUCT_NAME}} Verify is a planned module for identity verification with an ID document and a face check. Its result is meant to feed straight into the decision on a sensitive action.

## Know who is really acting

Friday afternoon, shortly before the weekend. An account asks for new bank details, and the sign-in behind the request was flawless. But is the account holder really at the other end? Or someone who merely knows her password?

Some actions need more than a sign-in. A new customer opens an account. A person changes their bank details. A merchant applies for a higher limit. At moments like these you want to know who is really in front of the screen.

{{PRODUCT_NAME}} Verify will take on this check. An external provider will then check the ID document and compare the face. The application layer of {{PRODUCT_NAME}} will assess the result against its own rules. Only then will it allow the action.

<div data-embed="capabilities"></div>

## How a check will run

1. Your application requests an identity check for an action.
2. The person holds their ID document up to the camera and shows their face.
3. The verification provider sends its result as a signed message.
4. {{PRODUCT_NAME}} checks the signature and processes each message once and only once.
5. The decision on the action uses the result as evidence.

If the camera will not start, the person switches to their phone or chooses another allowed route. Nobody is left staring at a black camera preview.

## Privacy from the start

Raw document and face data never reach the decision record. It holds only the result and its evidence. Platform data is kept in data centres in Germany (EU). Data held by the verification provider is kept apart. Its region will be known once a provider is chosen.

<!-- demo -->

## Pricing

Verify is an add-on to a {{PRODUCT_NAME}} plan. All prices are per month in euros, excluding VAT.

<div data-embed="pricing"></div>

<!-- /demo -->

## Frequently asked questions

<details>
<summary>Can I use Verify today?</summary>

No. Verify is planned. No verification provider has been chosen yet, and the code that starts a check does not exist yet.

</details>

<details>
<summary>What has already been built?</summary>

The receiving end for verification messages is already in place in the application layer. It rejects any message with an invalid signature and never processes the same message twice. Until a provider is chosen, it rejects every message.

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

No. A face check alone is not enough. Recovery will go through a separate review in [{{PRODUCT_NAME}} Strong Auth](product:strong-auth).

</details>
