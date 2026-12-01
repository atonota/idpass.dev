---
title: "Development status of {{PRODUCT_NAME}}"
summary: "What is available, what is being worked on and what is still only planned. The order follows dependencies alone, with no dates and no durations."
slug: "development-status"
status: "published"
---

## Where {{PRODUCT_NAME}} stands today

{{PRODUCT_NAME}} is not live yet, and no feature has been tried on a live server so far. This report is therefore a stocktake. For every requirement it shows what is available, what is under way and what is still missing.

You will look in vain for dates or durations here, and that is deliberate. The order comes from dependencies alone.

## What the order depends on

The product belongs to phase P7 of the platform. P7 opens only once P1 and P2 are complete. P1 lays the foundation: the platform's Keycloak sign-in, on which {{PRODUCT_NAME}} builds. P2 brings billing, because the product is a paid one. The product's Frappe part will be completed with the corecore SDK.

Development has already started. The early start does not move the product, though: it stays in phase P7.

## Available, in development, planned

Three states, each with a clear condition. A feature is “Available” when code and a test exist and the test has passed locally. It is “In development” when the code is written and tested locally but one task is still open. It is “Planned” when the product does not offer it today.

<div data-embed="roadmap"></div>

## Requirements G-157 to G-167

The product's requirements carry the IDs G-157 to G-167. Only G-157 is available. All other requirements are in development.

<div data-embed="requirements"></div>

You will find the full text of every requirement on the [guideline site](ext:guidelineRequirements). The [roadmap](ext:guidelineRoadmap) shows how the phases build on and depend on one another.
