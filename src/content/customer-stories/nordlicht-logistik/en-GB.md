---
title: "Nordlicht Logistik: three portals, one company sign-in"
summary: "Three portals, three sets of passwords and former staff who still had access: in its pilot, Nordlicht Logistik brought sign-in together. Its own people now sign in only through company sign-in."
slug: "nordlicht-logistik"
status: "published"
demo: true
date: "2026-10-14"
---

## The company

Nordlicht Logistik GmbH organises transport and warehousing for retailers in northern Germany and Scandinavia. Its 1,250 staff work in dispatch, warehousing and customer service. Customers, carriers and warehouse partners reach Nordlicht through three dedicated portals.

## The problem

Over the years each portal had become a small island: its own accounts, its own passwords, its own roles. Many staff signed in with personal Google accounts. When someone left the company, their access to the portals often remained. Then, at the last audit, came the question nobody could answer: who was allowed to approve which action? IT could not prove it.

## The approach

Nordlicht started a pilot project in a test environment on {{date:2026-08-03}}. During [Integration onboarding](service:onboarding), the three portals were connected to {{PRODUCT_NAME}} as OIDC clients. Little changed for customers and partners: they still sign in with a password or an account they already know.

For its own people, however, Nordlicht drew a clear line. With [{{PRODUCT_NAME}} Organisations](product:organisations), the company requires company sign-in. Because Nordlicht's company provider reports confirmed email addresses, no exception record was needed. One gap remained: in the pilot, the team granted the required role by hand, because the code for it is still missing. To finish, the [Configuration and security review](service:security-review) checked all clients and rules.

## The results

The figures come from eight weeks of the pilot.

<div data-embed="stats"></div>

## In their own words

<div data-embed="testimonials"></div>

Read more about this use case on the [Company-enforced sign-in](solution:company-enforced-sign-in) solution page.
