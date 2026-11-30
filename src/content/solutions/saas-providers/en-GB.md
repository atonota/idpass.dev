---
title: "SaaS providers"
summary: "Sign-in for B2B SaaS: every customer organisation kept apart, connection over OIDC and permission checked separately from sign-in."
slug: "saas-providers"
status: "published"
demo: true
---

## Who it is for and the problem

You run a SaaS application for business customers. Each customer brings its own organisation with its own roles. Some customers want to use their own company sign-in. Others sign in with Google, Apple or LinkedIn.

Many teams build their own sign-in for this. They store passwords, keep roles in the sign-in token and hope that every role stays current. Every new customer requirement then costs weeks.

## Our recommended approach

1. **Connect over OIDC:** your application connects to {{PRODUCT_NAME}} as an ordinary OIDC client. Keycloak handles sign-in, sign-in methods and sessions.
2. **Keep organisations apart:** with [{{PRODUCT_NAME}} Organisations](product:organisations), each person has a separate membership and role in each organisation.
3. **Check permission separately:** every action is decided on its own. Signing in alone never opens an action.
4. **Offer company sign-in:** customers with their own identity provider can require it for their organisation.
5. **One fixed address:** the sign-in screen will run at the product's own address, `{{LOGIN_HOST}}`. The address comes from configuration.

The article [Signing in is not permission](resource:signing-in-not-permission) explains why this separation matters so much.

## Capabilities this solution uses

<div data-embed="capabilities"></div>

## Your next step

To get started, we recommend [Integration onboarding](service:onboarding). If you already run your own sign-in today, [Migration](service:migration) plans the move of your accounts. The technical details are in the guide [Connect an application over OIDC](resource:connect-oidc).
