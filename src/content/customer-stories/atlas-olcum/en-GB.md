---
title: "Atlas Ölçüm: a fresh key before every payout"
summary: "At Atlas Ölçüm, a morning sign-in was enough to release money in the afternoon. In the pilot, every payout needs a fresh second step, and audit evidence takes two and a half days instead of nine."
slug: "atlas-olcum"
status: "published"
demo: true
date: "2026-11-19"
---

## The company

Atlas Ölçüm A.Ş., based in Istanbul, measures credit risk and provides invoice financing for small and medium-sized businesses. Its 180 staff look after around 4,000 business customers. Every day, payouts worth millions cross the finance team's desks, and each one needs an approval.

## The problem

Before the pilot, an approval rested on a sign-in that could be up to eight hours old. Someone who signed in at eight in the morning could approve a payout at four in the afternoon without the system asking again. A laptop left open over lunch was enough.

The auditor wanted to see in black and white that a fresh check happens before every sensitive action. Gathering that evidence cost the team nine working days each time.

## The approach

Before the pilot began, the [Configuration and security review](service:security-review) put the planned rules under the microscope. On {{date:2026-09-15}} the pilot project started in a test environment with test data.

Atlas Ölçüm named four actions where a mistake would be costly: approve a payout, change bank details, raise a limit and export customer data. Before each of them, [{{PRODUCT_NAME}} Strong Auth](product:strong-auth) asks for the second step again. The finance team uses hardware keys for this. The system then checks three things before allowing the action: membership, role and evidence. In the pilot, evidence is valid for five minutes, after which the system asks again. [Managed operations and monitoring](service:managed-operations) looks after the test environment.

Next, Atlas Ölçüm wants to verify the identity of new business customers with [{{PRODUCT_NAME}} Verify](product:verify). Before that, the company has to choose a verification provider.

## The results

The figures come from nine weeks of the pilot.

<div data-embed="stats"></div>

## In their own words

<div data-embed="testimonials"></div>

Read more about this approach on the [Financial services](solution:financial-services) solution page.
