---
title: "SaaS providers"
summary: "Sign-in for B2B SaaS: every customer organisation kept cleanly apart, connection over OIDC and permission checked independently of sign-in."
slug: "saas-providers"
status: "published"
demo: true
---

## Every customer brings rules of their own

A major new customer signs the contract on Thursday. On Friday the first request arrives: their own company sign-in must be mandatory, and the warehouse needs different roles from purchasing. Your team looks at the home-built sign-in system and starts counting in weeks.

You run a SaaS application for business customers. Each customer brings its own organisation with its own roles. Some customers want to use their own company sign-in, others sign in with Google, Apple or LinkedIn.

Many teams build their own sign-in for this. They store passwords, keep roles in the sign-in token and hope that every role stays current. Every new customer requirement then costs weeks.

## Our recommended approach

1. **Connect over OIDC:** your application connects to {{PRODUCT_NAME}} as an ordinary OIDC client. The identity layer handles sign-in, sign-in methods and sessions.
2. **Keep organisations apart:** with [{{PRODUCT_NAME}} Organisations](product:organisations), each person has a separate membership and role in each organisation.
3. **Check permission separately:** every action is decided on its own. Signing in alone never opens an action.
4. **Offer company sign-in:** customers with their own identity provider can require it for their organisation.
5. **One fixed address:** the sign-in screen runs at the product's own address, `{{LOGIN_HOST}}`. The address comes from configuration.

The article [Signing in is not permission](resource:signing-in-not-permission) explains why this separation matters so much.

## Handing over permissions in one organisation

A consultant works for two customer organisations. They approve purchase requests in the first and can only read them in the second.

At handover, assign the approval role to the new approver in the first organisation. Remove that role from the consultant. Test two actions in your application. It should reject the consultant’s approval attempt in the first organisation. The consultant should still be able to read requests in the second.

## Capabilities this solution uses

<div data-embed="capabilities"></div>

## Your next step

A new customer with rules of their own is a matter of configuration, not a new project. <!-- demo -->To get started, we recommend [Integration onboarding](service:onboarding).<!-- /demo --> <!-- demo -->If you already run your own sign-in today, [Migration](service:migration) plans the move of your accounts.<!-- /demo --> The technical details are in the guide [Connect an application over OIDC](resource:connect-oidc).
