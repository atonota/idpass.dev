---
title: "{{PRODUCT_NAME}} Organisations"
summary: "Memberships, roles and company sign-in for every customer organisation. After sign-in, the module decides on every single action."
slug: "organisations"
status: "published"
demo: true
---

## Signing in is not permission

A person has signed in. May they now place an order, invite someone or approve an invoice? Many applications read the answer from a role in the sign-in token. That role may have gone stale long ago.

{{PRODUCT_NAME}} Organisations answers the question afresh for every action. The product's Frappe part knows a person's membership in each organisation and their role there. Without a membership, the action stays closed.

<div data-embed="capabilities"></div>

## How the module decides

For every action the module asks three questions:

1. Does this check apply to this action?
2. If it does, is it mandatory?
3. What does the current evidence say?

The server collects the evidence from its own records. It does not read roles or evidence sent by the browser. Evidence without an expiry time does not count. If a rule is still empty, the result is “configuration required”. Frappe then opens a task for the “System Manager” role.

The article [Signing in is not permission](resource:signing-in-not-permission) explains the idea behind it.

## Company sign-in per organisation

Your customers can require their own company sign-in for their organisation. Their staff then cannot sign in with a personal account. The company provider must confirm that an e-mail address has been verified. Without that rule it needs an approved exception record. One person requests the record and a second person approves it. Read more in the solution [Company-enforced sign-in](solution:company-enforced-sign-in).

## Pricing

Organisations adds to a {{PRODUCT_NAME}} plan. All prices are per month in euros, excluding VAT.

<div data-embed="pricing"></div>

## Frequently asked questions

<details>
<summary>Can I use Organisations today?</summary>

Not yet. {{PRODUCT_NAME}} is not live. The action decision is connected to Frappe and passed the local tests. It has not been tried on a live server.

</details>

<details>
<summary>What happens while a membership is still missing?</summary>

The module keeps this state apart. For example, company sign-in is complete but the membership has not arrived yet. The result is then “waiting for service result”. Until then the action stays closed.

</details>

<details>
<summary>Can a limited right be used twice?</summary>

No. A limited right is used up only once. For example, two requests at the same time cannot both take the last free licence seat.

</details>

<details>
<summary>What happens if a rule changes during an action?</summary>

An earlier “ready” result then becomes invalid. The module checks the action again with the new rule.

</details>

<details>
<summary>Does the module check that a domain belongs to the organisation?</summary>

This DNS check is planned. Its code has not been written yet. Until then, an exception record requires evidence. Public e-mail services are never accepted as a company domain.

</details>
