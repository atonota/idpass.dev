---
title: "Connect an application over OIDC"
summary: "How your application connects to {{PRODUCT_NAME}} over OIDC. The guide explains the flow in plain words, the two addresses and today's status."
slug: "connect-an-application-over-oidc"
status: "published"
---

## What OIDC is

OIDC (OpenID Connect) is the open standard that applications use to verify a sign-in. Your application stores no passwords. It leaves sign-in to a separate service, in this case {{PRODUCT_NAME}}.

The flow in plain words:

1. Your application sends the person to the sign-in screen.
2. The person proves who they are there, for example with a password or a Google account.
3. The sign-in screen sends the person back to your application with a one-time code.
4. Your application's server swaps this code for a signed token. The token states who the person is. The signature shows that nobody has changed the token.

Two rules protect this path:

- **PKCE protects the code.** PKCE is a safeguard against a stolen sign-in code. Whoever steals the code cannot use it on its own.
- **The return address must match exactly.** The sign-in screen sends the person back only to an allowed address. A similar address is not enough.

## The path of a sign-in

The diagram follows a sign-in with Google. Other platforms take the same path.

<div data-embed="flow"></div>

## The two addresses

{{PRODUCT_NAME}} uses two addresses:

- `{{LOGIN_HOST}}` is the sign-in screen. Your application sends people here.
- `{{API_HOST}}` is the programme gateway, the address for programmes. It has no public routes yet.

Both addresses come from configuration. They are never written into code. Each environment has its own addresses:

<div data-embed="environments"></div>

The guideline site may still show older address examples. Configuration always decides.

## Example: read the issuer from configuration

Your application reads the provider's address from an environment variable. This address is called the issuer. From it, the application builds the discovery address. The discovery document lists every other address of the provider.

```js
const issuer = process.env.OIDC_ISSUER
if (!issuer) throw new Error('OIDC_ISSUER is not set')

const discoveryUrl = `${issuer.replace(/\/+$/, '')}/.well-known/openid-configuration`
const provider = await fetch(discoveryUrl).then((response) => response.json())
```

The environment variable looks like this:

```sh
OIDC_ISSUER=https://{{LOGIN_HOST}}/realms/{{REALM}}
```

This address does not work yet. The DNS records and live addresses are still missing. `{{REALM}}` in the path is the realm name. A realm is a set of people and settings in Keycloak.

## What exists and what is open

These parts are written and have passed the local tests:

- The list of sign-in platforms comes from data files.
- The account-linking rule: an e-mail address alone never links accounts.
- The Frappe part decides about actions.
- The e-mail sign-in link works only once.
- The sign-in flow has a second step.

These items are still open:

- DNS records and live addresses.
- Real accounts on platforms such as Google.
- Public routes on the programme gateway.
- A documented way for outside applications to register as clients.
- Sign-in screens built with Keycloakify.

None of these parts has been tried on a live server.

## Repositories and way of working

Today the code lives in the `identity` folder of [{{CURRENT_REPO}}](ext:currentRepo). The product's own repository [{{PRODUCT_REPO}}](ext:productRepo) exists and is still empty. corecore lives in [{{CORECORE_REPO}}](ext:corecoreRepo).

Every new feature starts with a test. The code comes after the test. The product's own code is MIT licensed.

Read the status of every requirement in the [development status](resource:development-status) report.
