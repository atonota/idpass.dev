---
title: "Connect an application over OIDC"
summary: "How your application connects to {{PRODUCT_NAME}} over OIDC: the flow in clear steps, the two addresses, a configuration example and an honest account of where things stand today."
slug: "connect-an-application-over-oidc"
status: "published"
---

## What OIDC is

OIDC (OpenID Connect) is the open standard that applications use to verify a sign-in. At heart it is a division of labour. Your application stores no passwords. It leaves sign-in to a separate service, in this case {{PRODUCT_NAME}}, and receives only the result.

The flow, step by step:

1. Your application sends the person to the sign-in screen.
2. There the person proves who they are, for example with a password or a Google account.
3. The sign-in screen sends the person back to your application with a one-time code.
4. Your application's server swaps this code for a signed token. The token states who the person is. The signature works like a seal: it shows that nobody has changed the token.

Two rules guard this path:

- **PKCE protects the code.** PKCE is a safeguard against a stolen sign-in code. Whoever steals the code cannot redeem it on its own.
- **The return address must match exactly.** The sign-in screen sends the person back only to an allowed address. An address that merely looks similar is not enough.

## The path of a sign-in

The diagram follows a sign-in with Google, from the button in your application to the decision in the application layer. Other platforms take the same path.

<div data-embed="flow"></div>

## The two addresses

{{PRODUCT_NAME}} works with two addresses, and each has exactly one job:

- `{{LOGIN_HOST}}` is the sign-in screen. Your application sends people here.
- `{{API_HOST}}` is the API address, the one that software talks to. It has no public routes yet.

Both addresses come from configuration and are never written into code. That way each environment carries its own addresses:

<div data-embed="environments"></div>

## Example: read the issuer from configuration

Your application reads the provider's address from an environment variable. This address is called the issuer. From it, the application builds the discovery address. The discovery document is something like the provider's table of contents: it lists every other address.

```js
const issuer = process.env.OIDC_ISSUER
if (!issuer) throw new Error('OIDC_ISSUER is not set')

const discoveryUrl = `${issuer.replace(/\/+$/, '')}/.well-known/openid-configuration`
const provider = await fetch(discoveryUrl).then((response) => response.json())
```

The environment variable looks like this:

```sh
OIDC_ISSUER=https://{{LOGIN_HOST}}/t/{{TENANT}}
```

This address does not work yet, because the DNS records and live addresses are still missing. `{{TENANT}}` in the path is the tenant name. A tenant is a set of people and settings that belong together in the identity layer.

## What exists and what is open

These parts are written and have passed the local tests:

- The list of sign-in platforms comes from data files.
- The account-linking rule: an email address alone never links accounts.
- The application layer decides on actions.
- The email sign-in link works only once.
- The sign-in flow has a second step.

These items are still open:

- DNS records and live addresses.
- Real accounts on platforms such as Google.
- Public routes on the API.
- A documented way for external applications to register as clients.
- Our own sign-in screens, built with a tool for designing the sign-in pages.

None of these parts has been tried on a live server so far.

## Repositories and how we work

Today the code lives in a folder of the platform's backend repository. We show it on request. The product's own repository [{{PRODUCT_REPO}}](ext:productRepo) exists but is still waiting for its contents. corecore lives in [{{CORECORE_REPO}}](ext:corecoreRepo).

We work in a fixed order: every new feature starts with a test, and only then is the code written. The product's own code is MIT licensed.

Read the status of every requirement in the [development status](resource:development-status) report.
