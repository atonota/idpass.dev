---
title: "Nordlicht Logistik: one company sign-in for three portals"
summary: "In a pilot project, Nordlicht Logistik brought sign-in for three customer portals together. Its own staff now sign in only through company sign-in."
slug: "nordlicht-logistik"
status: "published"
demo: true
date: "2026-10-14"
---

## The company

Nordlicht Logistik GmbH organises transport and warehousing for retailers in northern Germany and Scandinavia. Its 1,250 staff work in dispatch, warehousing and customer service. Customers, carriers and warehouse partners use three dedicated portals.

## The problem

Each portal had its own accounts, its own passwords and its own roles. Many staff signed in with personal Google accounts. When a person left the company, their access to the portals often remained. At the last audit, IT could not prove who was allowed to approve which action.

## The approach

Nordlicht started a pilot project in a test environment on {{date:2026-08-03}}. During [Integration onboarding](service:onboarding), the three portals were connected to {{PRODUCT_NAME}} as OIDC clients. Customers and partners still sign in with a password or an account they know.

For its own staff, Nordlicht requires company sign-in with [{{PRODUCT_NAME}} Organisations](product:organisations). Nordlicht's company provider reports confirmed e-mail addresses. So no exception record was needed. The required role was granted by hand in the pilot, because the code for it is still missing. To finish, the [Configuration and security review](service:security-review) checked all clients and rules.

## The results

The figures come from the eight-week pilot project.

<div data-embed="stats"></div>

## In their own words

<div data-embed="testimonials"></div>

Read more about this use case in the solution [Company-enforced sign-in](solution:company-enforced-sign-in).
