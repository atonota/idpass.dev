---
title: "Trust centre"
nav: "Trust centre"
summary: "How we approach security, data protection and operations for {{PRODUCT_NAME}}. You can also report a vulnerability here."
path: "/trust-centre"
status: "published"
demo: true
---

Trust grows from rules that anyone can check. This page sets out the principles we follow to build and run {{PRODUCT_NAME}}. {{PRODUCT_NAME}} is not live yet. The rules below are therefore product requirements. They do not describe a running service yet.

## Our approach to information security

The security rules come from the product analysis in the [guideline](ext:guidelineProduct). The [product page](product:idp-pass) shows the current status of every capability.

- **The e-mail link never reveals an account.** The system gives everyone the same answer: “Check your e-mail.” So nobody learns whether an account exists.
- **Administrators use strong sign-in.** They need a passkey or a hardware key. Sensitive actions ask them to confirm their identity again.
- **Recovery is a separate review.** Access to the e-mail inbox alone never recovers an account. A face check alone is not enough either.
- **A registered device is not proof of identity.** Forgetting a device ends every session on that device.
- **Switching accounts never merges identities.** An open tab cannot act with the rights of the previous account.
- **Support cannot skip a mandatory condition.** If a condition is missing, support cannot mark the case as “ready” either.

Technical ground rules come on top. The session cookie is closed to scripts and is sent only over encrypted connections. Sign-in uses PKCE. PKCE protects the sign-in code from being intercepted on its way. The return address must match an allowed address exactly.

<h2 id="report">Report a vulnerability</h2>

Have you found a weakness? Please report it in confidence and not as a public issue. That way we can close the gap before others learn about it.

<div data-embed="security-report"></div>

## Data protection

Platform data is kept on Hetzner servers. Raw document and face data is never copied into the decision record. An external verification provider keeps its data apart. Its region will be known once a provider is chosen.

The [data processing agreement](page:data_processing) summarises how we process data on behalf of our customers. The list of [sub-processors](page:subprocessors) names every service provider involved.

## Service continuity and support

Changes pass through four environments: alpha, beta, rc and production. Once the product is live, these operating targets apply:

| Target | Business | Enterprise |
|---|---|---|
| Availability per month | 99.9% | 99.95% |
| Notice of planned maintenance | 7 days ahead | 14 days ahead |
| Recovery after an outage | 4 hours | 1 hour |
| Maximum data loss | 1 hour | 15 minutes |

Our [support](page:support) team answers questions about operations.

## Certificates and audits

Independent bodies audit our security management regularly.

- **ISO/IEC 27001 (Demo):** information security management system
- **ISO/IEC 27701 (Demo):** privacy information management system
- **Penetration test (Demo):** once a year by an external tester

Customers can request audit reports under a non-disclosure agreement.

<h2 id="licences">Licences</h2>

| Component | Licence |
|---|---|
| {{PRODUCT_NAME}}'s own code | MIT |
| Keycloak | Apache-2.0 |
| Forks of other projects | The licence of that project |
| Outfit and JetBrains Mono fonts | SIL Open Font License 1.1 |

Keycloak's code is neither copied nor changed. {{PRODUCT_NAME}} uses Keycloak's extension points. A fork is an independent copy of another project that develops on its own path. A fork always keeps its own licence. One example is an event extension that is an Apache-2.0 fork. This website uses the Outfit and JetBrains Mono fonts.
