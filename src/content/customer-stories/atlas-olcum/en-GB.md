---
title: "Atlas Ölçüm: step-up verification before sensitive approvals"
summary: "In its pilot, Atlas Ölçüm requires a fresh second step before every payout. Evidence for auditors is now ready in two and a half days instead of nine."
slug: "atlas-olcum"
status: "published"
demo: true
date: "2026-11-19"
---

## The company

Atlas Ölçüm A.Ş., based in Istanbul, measures credit risk and provides invoice financing for small and medium-sized businesses. Its 180 staff look after around 4,000 business customers. The finance team approves payouts worth millions every day.

## The problem

Until now, a payout rested on a sign-in that could be up to eight hours old. Anyone signed in during the morning could approve in the afternoon without a fresh check. The auditor asked for evidence that a fresh check happens before every sensitive action. Putting that evidence together cost the team nine working days each time.

## The approach

Before the start, the [Configuration and security review](service:security-review) checked the planned rules. A pilot project with test data began in a test environment on {{date:2026-09-15}}.

Atlas Ölçüm named four sensitive actions: approve a payout, change bank details, raise a limit and export customer data. Before each of these actions, [{{PRODUCT_NAME}} Strong Auth](product:strong-auth) asks for the second step again. The finance team uses hardware keys for this. The decision on the action checks membership, role and evidence. In the pilot, evidence is valid for five minutes. [Managed operations and monitoring](service:managed-operations) looks after the test environment.

As a next step, Atlas Ölçüm plans identity verification for new business customers with [{{PRODUCT_NAME}} Verify](product:verify). A verification provider has to be chosen first.

## The results

The figures come from the nine-week pilot project.

<div data-embed="stats"></div>

## In their own words

<div data-embed="testimonials"></div>

Read more about this approach in the solution [Financial services](solution:financial-services).
