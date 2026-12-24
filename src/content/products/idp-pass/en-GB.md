---
title: "{{PRODUCT_NAME}}"
summary: "One sign-in for all your applications, built on an open-source identity layer. {{PRODUCT_NAME}} keeps two questions apart: who is signing in, and what that person may do next."
slug: "idp-pass"
status: "published"
demo: true
---

## What is {{PRODUCT_NAME}}?

{{PRODUCT_NAME}} is a shared sign-in for applications, built on an open-source identity and access management (IAM) layer and run as SaaS. The identity layer establishes who a person is, and the application layer decides whether that person may carry out a given action. The product is not live yet.

## What problem does {{PRODUCT_NAME}} solve?

The customer portal has its own password field. The dealer portal has a second, the back office a third. Each application keeps its own passwords, follows its own rules and has its own blind spots. What began as a small chore grows with every new application: more work, a wider attack surface, more doors than anyone can watch at once.

{{PRODUCT_NAME}} replaces this patchwork with one shared sign-in. A person signs in once and then works across several applications. We run the product as SaaS. Other companies will be able to use it for their own applications for a fee.

The real trick is a clean separation. The identity layer establishes who a person is. The product's application layer decides whether that person may carry out a given action. A successful sign-in therefore opens no door by itself: every action gets its own answer.

<div data-embed="capabilities"></div>

## Integration and compatibility

- **OIDC:** your application connects to {{PRODUCT_NAME}} as an ordinary OIDC client. OIDC is the open standard that applications use to verify a sign-in.
- **Identity layer:** this layer handles sign-in, sign-in methods and sessions. It builds on open-source IAM software whose code stays unchanged.
- **Application layer:** this layer manages memberships and decides on actions. It will be completed with the corecore SDK.
- **corecore:** corecore uses {{PRODUCT_NAME}} as its default sign-in. The provider remains replaceable. Read more on [corecore.dev](ext:corecoreDev).
- **Addresses:** the sign-in screen runs at `{{LOGIN_HOST}}`. The API will run at `{{API_HOST}}`. Both addresses come from configuration.

The guide [Connect an application over OIDC](resource:connect-oidc) walks you through the connection step by step.

## Pricing

These estimates are in US dollars and exclude VAT. Prices are provisional. Sales have not started.

<div data-embed="pricing"></div>

<div data-embed="testimonials"></div>

## Frequently asked questions

<details>
<summary>Can I use {{PRODUCT_NAME}} today?</summary>

The sign-in server runs at `{{LOGIN_HOST}}`. Registration, sign-in and password reset are open. Paid sales have not started yet. Every capability on this page carries its current status.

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

Platform data is kept in data centres in Germany (EU). Data held by an external verification provider is kept apart. Its region will be known once a provider is chosen.

</details>

<details>
<summary>Is the code open?</summary>

Yes. The product's own code is MIT licensed. The open-source components it builds on keep their own licences. The full list of components is available on request.

</details>

<details>
<summary>How is {{PRODUCT_NAME}} related to corecore?</summary>

The connection runs both ways. corecore takes its sign-in from {{PRODUCT_NAME}}. The application layer of {{PRODUCT_NAME}}, in turn, is built with the corecore SDK. The two products depend on each other by design.

</details>

<details>
<summary>Will I be charged as soon as I exceed the free allowance?</summary>

No. We plan to waive usage charges for 30 days the first time you exceed the allowance. After that, we’ll ask for your approval before starting a paid subscription.

</details>
