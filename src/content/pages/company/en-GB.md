---
title: "About us"
nav: "About us"
summary: "We build {{PRODUCT_NAME}}, one shared sign-in for applications. We work in the open, check every change with tests and build on proven open-source software."
path: "/company"
status: "published"
demo: true
---

## Who we are

We are a software company for identity and access. Our product {{PRODUCT_NAME}} gives applications one shared and secure sign-in. It is built on Keycloak and keeps sign-in apart from permission.

We are building {{PRODUCT_NAME}} for SaaS providers and for companies that run several applications. These teams do not want to rebuild passwords, sign-in methods and rules in every application. {{PRODUCT_NAME}} is not live yet. The [product page](product:idp-pass) shows the current status of every capability.

## How we work

- **Open code:** the product's own code is MIT licensed. Anyone can read it, check it and reuse it.
- **Test first, then code:** every new feature starts with a test that fails at first. Only then do we write the code.
- **Documents in Turkish first:** we write requirements, decisions and the roadmap in Turkish first. They are public in the [project guideline](ext:guideline).
- **Keycloak and Frappe stay unchanged:** we neither copy nor change their code. We extend both only in the ways these projects provide themselves.

## Our team

A small leadership team is responsible for product, engineering and operations. In total, 24 people from nine countries work on {{PRODUCT_NAME}}. We work together in German, English and Turkish.

<div data-embed="team"></div>

## Offices and regions

We work from three offices in Germany, the United Kingdom and Türkiye. Many colleagues also work from home. Platform data is kept on Hetzner servers.

<div data-embed="offices"></div>

## Key figures

The following figures describe our company today.

<div data-embed="stats"></div>

## Milestones

Development of {{PRODUCT_NAME}} began on {{date:2026-11-23}}. Since then we have recorded every important step in writing.

<div data-embed="timeline"></div>

## {{PRODUCT_NAME}} and corecore

corecore is an open-source SDK for SaaS applications on Frappe. An SDK is a toolkit that developers use to build their own software. The two products depend on each other by design:

- corecore takes its sign-in from {{PRODUCT_NAME}}. The provider can be replaced.
- The Frappe part of {{PRODUCT_NAME}} is built with the corecore SDK.

Read more about the SDK on [corecore.dev](ext:corecoreDev). [corecore.app](ext:corecoreApp) shows what corecore does for businesses.
