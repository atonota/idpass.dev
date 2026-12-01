---
title: "{{PRODUCT_NAME}}"
summary: "One shared sign-in for your applications, built on Keycloak. {{PRODUCT_NAME}} decides separately who signs in and what that person may do."
slug: "idp-pass"
status: "published"
demo: true
---

## What problem does {{PRODUCT_NAME}} solve?

Many applications build their own sign-in. Each application then stores its own passwords and its own rules. This costs time and opens security gaps.

{{PRODUCT_NAME}} is one shared sign-in for applications. A person signs in once and then uses several applications. We run the product as SaaS. Other companies will be able to use it for their own applications for a fee.

The product separates two questions. Keycloak checks who a person is. The product's Frappe part checks whether that person may carry out a given action.

<div data-embed="capabilities"></div>

## Integration and compatibility

- **OIDC:** your application connects to {{PRODUCT_NAME}} as an ordinary OIDC client. OIDC is the open standard that applications use to verify a sign-in.
- **Keycloak:** Keycloak handles sign-in, sign-in methods and sessions. Keycloak's code stays unchanged.
- **Frappe:** the Frappe part manages memberships and decisions about actions. It will be completed with the corecore SDK.
- **corecore:** corecore uses {{PRODUCT_NAME}} as its default sign-in. The provider can be replaced. Read more on [corecore.dev](ext:corecoreDev).
- **Addresses:** the sign-in screen will run at `{{LOGIN_HOST}}` and the programme gateway at `{{API_HOST}}`. Both addresses come from configuration. The DNS record does not exist yet.

Read the details in the guide [Connect an application over OIDC](resource:connect-oidc).

## Pricing

All prices are in euros, excluding VAT. Billing is monthly.

<div data-embed="pricing"></div>

<div data-embed="testimonials"></div>

## Frequently asked questions

<details>
<summary>Can I use {{PRODUCT_NAME}} today?</summary>

Not yet. The product is not live. Every capability on this page shows its current status.

</details>

<details>
<summary>Which accounts can I sign in with?</summary>

First with Google, Apple and LinkedIn. Facebook and X stay switched off until an extra check is finished. These two platforms do not report whether the e-mail address is confirmed.

</details>

<details>
<summary>May everyone who has signed in do everything?</summary>

No. Signing in is not permission. Without a membership in an organisation, a person cannot place an order there, for example.

</details>

<details>
<summary>Can someone open an account with my e-mail address?</summary>

No. An e-mail address alone never links accounts. Linking needs your confirmation and the password of your existing account.

</details>

<details>
<summary>Where is the data kept?</summary>

Platform data is kept on Hetzner servers. Data held by an external verification provider is kept apart. Its region will be known once a provider is chosen.

</details>

<details>
<summary>Is the code open?</summary>

Yes. The product's own code is MIT licensed. Keycloak is Apache-2.0 licensed.

</details>

<details>
<summary>How is {{PRODUCT_NAME}} related to corecore?</summary>

corecore takes its sign-in from {{PRODUCT_NAME}}. The Frappe part of {{PRODUCT_NAME}} is built with the corecore SDK. The two products depend on each other by design.

</details>

<details>
<summary>Can I change my plan later?</summary>

Yes. You can move to another plan from the start of any month.

</details>
