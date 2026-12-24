---
title: "Financial services"
summary: "An extra check exactly where money moves: a second step before every approval, a decision on every single action and, later, identity verification for new customers."
slug: "financial-services"
status: "published"
demo: true
---

## This morning's sign-in is not enough

Half past seven: a clerk signs in, opens her queue and fetches a coffee. At half past two she approves a payout. In between lie seven hours, a lunch break and a screen left unattended for a while. And still the approval rests on that one sign-in from the morning.

Banks, payment services and lenders work with actions that move money. A payout, new bank details or a higher limit deserve more than a sign-in from hours ago. Auditors also ask for evidence of who approved which action and when. What is needed is a fresh check at exactly the moment it matters.

## Our recommended approach

1. **Name the sensitive actions:** you decide which actions need an extra check.
2. **Ask for a second step:** before a sensitive action, the system asks for the second step again. Administrators use a passkey or a hardware key. [{{PRODUCT_NAME}} Strong Auth](product:strong-auth) provides this.
3. **Decide each action on its own:** the decision checks membership, role and current evidence. Evidence without an expiry time does not count.
4. **Verify identity where needed:** for new customers, [{{PRODUCT_NAME}} Verify](product:verify) will be added later. An external provider will then check the ID document and the face.
5. **Secure recovery:** a lost device leads to a separate review. Access to the email inbox alone is not enough.

## Capabilities this solution uses

<div data-embed="capabilities"></div>

## Your next step

In the end, every approval should rest on a fresh confirmation, not on the morning's sign-in. The second step, recovery codes and the decision on actions are ready today. So we recommend starting with these three. Identity verification with a document and a face check is on our roadmap. The [Configuration and security review](service:security-review) checks your rules before you go live. After that, [Managed operations and monitoring](service:managed-operations) takes over the ongoing checks.
