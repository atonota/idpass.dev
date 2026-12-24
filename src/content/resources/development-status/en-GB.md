---
title: "Development status of {{PRODUCT_NAME}}"
summary: "What is available, what is being worked on and what is still only planned. The order follows dependencies alone, with no dates and no durations."
slug: "development-status"
status: "published"
---

## Where {{PRODUCT_NAME}} stands today

The sign-in server runs at `{{LOGIN_HOST}}`. Registration, sign-in, password reset and security notices are live. Paid sales have not started yet. This report is a stocktake. For every requirement it shows what is available, what is under way and what is still missing.

You will look in vain for dates or durations here, and that is deliberate. The order comes from dependencies alone.

## What the order depends on

The product belongs to phase P7 of the platform. P7 opens only once P1 and P2 are complete. P1 lays the foundation: the platform's sign-in on the identity and access management (IAM) layer, on which {{PRODUCT_NAME}} builds. P2 brings billing, because the product is a paid one. The product's application layer will be completed with the corecore SDK.

Development has already started. The early start does not move the product, though: it stays in phase P7.

## Available, in development, planned

Three states, each with a clear condition. A feature is “Available” when code and a test exist and the test has passed locally. It is “In development” when the code is written and tested locally but one task is still open. It is “Planned” when the product does not offer it today.

<div data-embed="roadmap"></div>

## Requirements G-157 to G-167

The product's requirements carry the IDs G-157 to G-167. Only G-157 is available. All other requirements are in development.

<div data-embed="requirements"></div>

The full text of every requirement is available on request. So is the roadmap, which shows how the phases build on and depend on one another.
