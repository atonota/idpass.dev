---
title: "{{PRODUCT_NAME}} Organisations"
summary: "Memberships, roles and company sign-in for every customer organisation. After sign-in, the module decides on every single action, afresh each time."
slug: "organisations"
status: "published"
demo: true
---

## What is {{PRODUCT_NAME}} Organisations?

{{PRODUCT_NAME}} Organisations is the module for memberships, roles and company sign-in in customer organisations. After sign-in, it decides on every single action.

## Signing in is not permission

Tuesday, just after nine. An employee has signed in, the dashboard is open, the coffee is still steaming. May she now place an order? Invite a colleague? Approve an invoice that runs to five figures?

Many applications read the answer from a role in the sign-in token. The catch: that role was issued at sign-in and may have gone stale long ago, perhaps because the person moved to another department yesterday.

{{PRODUCT_NAME}} Organisations asks the question afresh for every action. The product's application layer knows a person's membership of each organisation and their role there. Without a membership, the action stays closed. What counts is not an old stamp in a token but the state of things at the moment of the action.

<div data-embed="capabilities"></div>

## How the module decides

Before every action the module asks three questions, always in the same order:

1. Does this check apply to this action?
2. If it does, is it mandatory?
3. What does the current evidence say?

The server gathers the evidence from its own records. Roles and evidence sent along by the browser are never even read. Evidence without an expiry time does not count. If a rule is still empty, the result is “configuration required”. The application layer then opens a task for the administrator role. A gap in the rules thus becomes a task on someone's desk rather than an open door.

The article [Signing in is not permission](resource:signing-in-not-permission) explains the idea behind it.

## Company sign-in per organisation

Your customers can require their own company sign-in for their organisation. Their staff then no longer sign in with a personal account. The company provider must confirm that an email address has been verified. Without that confirmation, the provider needs an approved exception record, and two-person approval applies: one person requests the record, a second person approves it. Read more on the [Company-enforced sign-in](solution:company-enforced-sign-in) solution page.

## Pricing

Organisations is an add-on to a {{PRODUCT_NAME}} plan. All prices are per month in euros, excluding VAT.

<div data-embed="pricing"></div>

## Frequently asked questions

<details>
<summary>Can I use Organisations today?</summary>

Not yet. {{PRODUCT_NAME}} is not live. The action decision is already connected to the application layer and has passed the local tests. It has not yet had to prove itself on a live server.

</details>

<details>
<summary>What happens while a membership is still missing?</summary>

The module records this in-between state separately. For example, company sign-in is complete but the membership has not arrived yet. The result is then “waiting for service result”. Until the membership arrives, the action stays closed.

</details>

<details>
<summary>Can a limited right be used twice?</summary>

No. A limited right is used up exactly once. If two requests arrive at the same time, only one of them can take the last free licence seat, for example.

</details>

<details>
<summary>What happens if a rule changes during an action?</summary>

An earlier “ready” result is then no longer valid. The module checks the action again against the new rule.

</details>

<details>
<summary>Does the module check that a domain belongs to the organisation?</summary>

This DNS check is planned. Its code has not been written yet. Until then, an exception record requires evidence. Public email services are never accepted as a company domain.

</details>
