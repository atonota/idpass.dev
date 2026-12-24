---
title: "Connect an application over OIDC"
summary: "Connect a registered test application to {{PRODUCT_NAME}}. Sign in, sign out and check that the old session can no longer open a protected page."
slug: "connect-an-application-over-oidc"
status: "published"
---

## What you need for the trial

OpenID Connect (OIDC) lets your application verify a sign-in through an identity provider. Your application never needs to collect the user's password.

You do not need a payment card for this trial. **You need a test account and a test application that is already registered.** OIDC calls the application a client. We have yet to verify whether customers can register their own applications without assistance.

Have these values ready.

- The registered client identifier (`client_id`).
- The address to return to after sign-in (`redirect_uri`).
- The registered return address after sign-out, if used (`post_logout_redirect_uri`).

Each return address must match its registered value exactly. Without these details, you can still check the provider's discovery document.

## Check the provider

Set the issuer in your application's OIDC configuration. This address identifies the provider.

```sh
OIDC_ISSUER=https://{{LOGIN_HOST}}/realms/{{TENANT}}
```

The live discovery document is available here.

```text
https://{{LOGIN_HOST}}/realms/{{TENANT}}/.well-known/openid-configuration
```

The document's `issuer` must match your configured value exactly. Your OIDC library can read the sign-in and sign-out endpoints from the document. Opening it does not confirm that your application is registered.

<div data-embed="environments"></div>

## Test sign-in

1. Select the authorisation code flow in your OIDC library.
2. Enable PKCE with `S256` to protect the code.
3. Use the `openid` scope and your registered redirect URI.
4. Start sign-in from your application.
5. Sign in with the test account on the provider's page.
6. Check that the application shows the correct test account on return.
7. Open a page that requires a session.

Your library must validate the response against the original request and verify the ID token. If either check fails, the application must refuse the session.

## How sign-in works

The diagram uses Google as an example. Use a sign-in method enabled for your test account.

<div data-embed="flow"></div>

## Test sign-out and denied access

1. Start sign-out in your application.
2. Check that the application ends its own session.
3. Use the OIDC library to end the provider session as well.
4. Reload the protected page without signing in again.

The application should prompt you to sign in or deny access. The old session must no longer reveal private data. Using the browser's back button alone does not verify this.

## What you can verify today

The discovery document is live. The [{{PRODUCT_REPO}}](ext:productRepo) repository contains the product code and tests. We have yet to verify the entire journey from registration to sign-out with a new customer.

Record the version, the step you tried and the result. Never share passwords, authorisation codes, session cookies or tokens.
