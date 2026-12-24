---
title: "Trust centre"
nav: "Trust centre"
summary: "How we approach security, data protection and operations for {{PRODUCT_NAME}}, set out openly so that anyone can check it. You can also report a vulnerability here."
path: "/trust-centre"
status: "published"
demo: true
---

Trust cannot simply be claimed. It grows from rules that anyone can check. This page sets out the principles we follow to build and run {{PRODUCT_NAME}}.

## Our approach to information security

The security rules come from our product analysis, which is available on request. The [product page](product:idp-pass) describes every capability.

- **The email link never reveals an account.** Whoever asks for a link always reads the same sentence: “Check your email.” So nobody learns whether an account lies behind the address.
- **Administrators use strong sign-in.** They need a passkey or a hardware key. Before sensitive actions they confirm their identity again.
- **A registered device is not proof of identity.** Forgetting a device ends every session on that device.
- **Switching accounts never merges identities.** An open tab cannot carry on with the rights of the previous account.
- **Support cannot skip a mandatory condition.** If a condition is missing, support cannot mark the case as “ready” either, however urgent the request may sound.

Beneath these sits a foundation of technical ground rules. The session cookie is closed to scripts and travels only over encrypted connections. Sign-in uses PKCE, which protects the sign-in code from being intercepted on its way. And the return address must match an allowed address exactly, not merely resemble it.

<h2 id="report">Report a vulnerability</h2>

If you have come across a vulnerability, please report it in confidence and not as a public issue. That way we can close the gap before others learn about it. We are grateful for every report.

<div data-embed="security-report"></div>

## Data protection

Platform data is kept in data centres in Germany (EU).

The [data processing agreement](page:data_processing) summarises how we process data on behalf of our customers. The list of [sub-processors](page:subprocessors) names every service provider involved.

## Service continuity and support

Every change passes through four environments, one stage at a time: alpha, beta, rc and finally production. These operating targets apply:

| Target | Business | Enterprise |
|---|---|---|
| Availability per month | 99.9% | 99.95% |
| Notice of planned maintenance | 7 days ahead | 14 days ahead |
| Recovery after an outage | 4 hours | 1 hour |
| Maximum data loss | 1 hour | 15 minutes |

Our [support](page:support) team answers questions about operations.

<h2 id="licences">Licences</h2>

| Component | Licence |
|---|---|
| Our own {{PRODUCT_NAME}} code | MIT |
| Open-source components the product builds on | Their own licences |
| Forks of other projects | The licence of that project |
| Outfit and JetBrains Mono fonts | SIL Open Font License 1.1 |

{{PRODUCT_NAME}} builds on open-source components, each under its own licence. The full list of components is available on request. Their code is neither copied nor changed: {{PRODUCT_NAME}} plugs into the extension points they provide. A fork is an independent copy of another project that develops on its own path, and it always keeps its own licence. This website uses the Outfit and JetBrains Mono fonts.
