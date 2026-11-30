---
title: "Financial services"
summary: "An extra check before sensitive actions: a second step before every approval, a decision on every single action and, later, identity verification for new customers."
slug: "financial-services"
status: "published"
demo: true
---

## Who it is for and the problem

Banks, payment services and lenders work with actions that move money. A payout, new bank details or a higher limit must not rest on a sign-in from this morning. Auditors also ask for evidence of who approved which action and when.

A single sign-in in the morning is not enough for this. What is needed is a fresh check at exactly the moment it matters.

## Our recommended approach

1. **Name the sensitive actions:** you decide which actions need an extra check.
2. **Ask for a second step:** before a sensitive action, the system asks for the second step again. Administrators use a passkey or a hardware key. [{{PRODUCT_NAME}} Strong Auth](product:strong-auth) provides this.
3. **Decide each action on its own:** the decision checks membership, role and current evidence. Evidence without an expiry time does not count.
4. **Verify identity where needed:** for new customers, [{{PRODUCT_NAME}} Verify](product:verify) will be added later. An external provider will then check the ID document and the face.
5. **Secure recovery:** a lost device leads to a separate review. Access to the e-mail inbox alone is not enough.

## Capabilities this solution uses

<div data-embed="capabilities"></div>

## Your next step

Identity verification and recovery are still planned. So we recommend starting with the second step and the decision on actions. The [Configuration and security review](service:security-review) checks your rules before you go live. After that, [Managed operations and monitoring](service:managed-operations) takes over the ongoing checks.
