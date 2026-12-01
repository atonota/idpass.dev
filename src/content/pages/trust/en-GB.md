---
title: "Trust centre"
nav: "Trust centre"
summary: "How we approach security, data protection and operations for {{PRODUCT_NAME}}, set out openly so that anyone can check it. You can also report a vulnerability here."
path: "/trust-centre"
status: "published"
demo: true
---

Trust cannot simply be claimed. It grows from rules that anyone can check. This page sets out the principles we follow to build and run {{PRODUCT_NAME}}. {{PRODUCT_NAME}} is not live yet. The rules below are therefore product requirements, not a description of a running service.

## Our approach to information security

The security rules come from our product analysis, which is available on request. The [product page](product:idp-pass) shows where every capability stands today.

- **The email link never reveals an account.** Whoever asks for a link always reads the same sentence: “Check your email.” So nobody learns whether an account lies behind the address.
- **Administrators use strong sign-in.** They need a passkey or a hardware key. Before sensitive actions they confirm their identity again.
- **Recovery will go through a separate review.** Access to the email inbox alone never recovers an account. A face check alone is not enough either.
- **A registered device is not proof of identity.** Forgetting a device ends every session on that device.
- **Switching accounts never merges identities.** An open tab cannot carry on with the rights of the previous account.
- **Support cannot skip a mandatory condition.** If a condition is missing, support cannot mark the case as “ready” either, however urgent the request may sound.

Beneath these sits a foundation of technical ground rules. The session cookie is closed to scripts and travels only over encrypted connections. Sign-in uses PKCE, which protects the sign-in code from being intercepted on its way. And the return address must match an allowed address exactly, not merely resemble it.

<h2 id="report">Report a vulnerability</h2>

If you have come across a vulnerability, please report it in confidence and not as a public issue. That way we can close the gap before others learn about it. We are grateful for every report.

<div data-embed="security-report"></div>

## Data protection

Platform data is kept in data centres in Germany (EU). Raw document and face data never makes its way into the decision record. An external verification provider keeps its data apart. The region where it stores that data will be known once a provider is chosen.

The [data processing agreement](page:data_processing) summarises how we process data on behalf of our customers. The list of [sub-processors](page:subprocessors) names every service provider involved.

## Service continuity and support

Every change passes through four environments, one stage at a time: alpha, beta, rc and finally production. Once the product is live, these operating targets apply:

| Target | Business | Enterprise |
|---|---|---|
| Availability per month | 99.9% | 99.95% |
| Notice of planned maintenance | 7 days ahead | 14 days ahead |
| Recovery after an outage | 4 hours | 1 hour |
| Maximum data loss | 1 hour | 15 minutes |

Our [support](page:support) team answers questions about operations.

## Certifications and audits

Independent bodies will audit our security management regularly (Demo).

- **ISO/IEC 27001 (Demo):** information security management system
- **ISO/IEC 27701 (Demo):** privacy information management system
- **Penetration test (Demo):** once a year by an external tester

Customers can request audit reports, protected by a non-disclosure agreement.

<h2 id="licences">Licences</h2>

| Component | Licence |
|---|---|
| Our own {{PRODUCT_NAME}} code | MIT |
| Open-source components the product builds on | Their own licences |
| Forks of other projects | The licence of that project |
| Outfit and JetBrains Mono fonts | SIL Open Font License 1.1 |

{{PRODUCT_NAME}} builds on open-source components, each under its own licence. The full list of components is available on request. Their code is neither copied nor changed: {{PRODUCT_NAME}} plugs into the extension points they provide. A fork is an independent copy of another project that develops on its own path, and it always keeps its own licence. This website uses the Outfit and JetBrains Mono fonts.
