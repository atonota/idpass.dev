---
title: "Checklist: sign-in for B2B SaaS"
summary: "Twelve points to check before business customers sign in to your SaaS application."
slug: "checklist-sign-in-for-b2b-saas"
status: "published"
demo: true
---

## Why a checklist

Business customers ask different questions from consumers. They want to use their own company sign-in. They want to manage roles themselves. And they want to show evidence in an audit. In conversations with 42 SaaS teams we saw the same gaps again and again. This list brings them together.

## Accounts and platforms

1. **Never link accounts through the e-mail address alone.** Otherwise a stranger can take over an account. Read more in the guide [Why an e-mail address alone never links accounts](resource:email-linking).
2. **Accept only platforms that report a confirmed e-mail address.** This is why {{PRODUCT_NAME}} keeps Facebook and X switched off for now.
3. **Keep the platform list as data, not as code.** A new platform should need only a new file.

## Organisations and company sign-in

4. **Let every customer organisation require its company sign-in.** Then staff cannot sign in with a personal account.
5. **Check that a domain really belongs to the organisation.** Public e-mail services are not a company domain.
6. **Keep “signed in, membership pending” as a state of its own.** Then no access opens before the membership is settled.

## Permission

7. **Keep sign-in and permission apart.** Signing in alone allows no action.
8. **Check every protected request again on the server.** Do not rely on an old role in the token.
9. **Never let a missing rule open an action.** An empty rule must stop the action.

## Sign-in methods and protection

10. **Use PKCE and exact return addresses.** A merely similar address must not be enough.
11. **Give everyone the same answer when they ask for a sign-in link.** The answer “Check your e-mail.” never reveals whether an account exists.
12. **Require a passkey or a hardware key for administrators.** Plan account recovery as a separate review.

## How {{PRODUCT_NAME}} helps

{{PRODUCT_NAME}} brings these points together in one shared sign-in. The product is not live yet. Some rules are built and tested locally. Others are planned. You can see the status of every capability on the [product page](product:idp-pass). Read how SaaS providers can use the product under [solutions for SaaS providers](solution:saas-providers).
