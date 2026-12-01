---
title: "{{PRODUCT_NAME}}"
summary: "One sign-in for all your applications, built on Keycloak. {{PRODUCT_NAME}} keeps two questions apart: who is signing in, and what that person may do next."
slug: "idp-pass"
status: "published"
demo: true
---

## What is {{PRODUCT_NAME}}?

{{PRODUCT_NAME}} is a shared sign-in for applications, built on Keycloak and run as SaaS. Keycloak establishes who a person is, and the Frappe part decides whether that person may carry out a given action. The product is not live yet.

## What problem does {{PRODUCT_NAME}} solve?

The customer portal has its own password field. The dealer portal has a second, the back office a third. Each application keeps its own passwords, follows its own rules and has its own blind spots. What began as a small chore grows with every new application: more work, a wider attack surface, more doors than anyone can watch at once.

{{PRODUCT_NAME}} replaces this patchwork with one shared sign-in. A person signs in once and then works across several applications. We run the product as SaaS. Other companies will be able to use it for their own applications for a fee.

The real trick is a clean separation. Keycloak establishes who a person is. The product's Frappe part decides whether that person may carry out a given action. A successful sign-in therefore opens no door by itself: every action gets its own answer.

<div data-embed="capabilities"></div>

## Integration and compatibility

- **OIDC:** your application connects to {{PRODUCT_NAME}} as an ordinary OIDC client. OIDC is the open standard that applications use to verify a sign-in.
- **Keycloak:** Keycloak handles sign-in, sign-in methods and sessions. Its code stays unchanged.
- **Frappe:** the Frappe part manages memberships and decides on actions. It will be completed with the corecore SDK.
- **corecore:** corecore uses {{PRODUCT_NAME}} as its default sign-in. The provider remains replaceable. Read more on [corecore.dev](ext:corecoreDev).
- **Addresses:** the sign-in screen will run at `{{LOGIN_HOST}}` and the API at `{{API_HOST}}`. Both addresses come from configuration. The DNS record does not exist yet.

The guide [Connect an application over OIDC](resource:connect-oidc) walks you through the connection step by step.

## Pricing

The plans grow with your applications: from the first connection to a platform with rules of its own. All prices are in euros, excluding VAT. Billing is monthly.

<div data-embed="pricing"></div>

<div data-embed="testimonials"></div>

## Frequently asked questions

<details>
<summary>Can I use {{PRODUCT_NAME}} today?</summary>

Not yet. The product is not live. That is why every capability on this page carries its current status, so you always know where things stand.

</details>

<details>
<summary>Which accounts can I sign in with?</summary>

Google, Apple and LinkedIn come first. Facebook and X stay switched off for now, until an extra check has been built. The reason: these two platforms do not report whether the email address is confirmed.

</details>

<details>
<summary>Can anyone who has signed in do anything they like?</summary>

No. Signing in is not permission. Without membership of an organisation, a person cannot place an order there, for example, not even after a successful sign-in.

</details>

<details>
<summary>Can someone open an account with my email address?</summary>

No. An email address alone never links accounts. Linking needs your confirmation and the password of your existing account.

</details>

<details>
<summary>Where is the data kept?</summary>

Platform data is kept on Hetzner servers. Data held by an external verification provider is kept apart. Its region will be known once a provider is chosen.

</details>

<details>
<summary>Is the code open?</summary>

Yes. The product's own code is MIT licensed. Keycloak is licensed under Apache-2.0.

</details>

<details>
<summary>How is {{PRODUCT_NAME}} related to corecore?</summary>

The connection runs both ways. corecore takes its sign-in from {{PRODUCT_NAME}}. The Frappe part of {{PRODUCT_NAME}}, in turn, is built with the corecore SDK. The two products depend on each other by design.

</details>

<details>
<summary>Can I change my plan later?</summary>

Yes. You can move to another plan from the start of any month.

</details>
