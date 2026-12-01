---
title: "Checklist: sign-in for B2B SaaS"
summary: "Twelve checks for the moment your first business customer knocks: accounts, company sign-in, permission and protection, each one short enough to tick off."
slug: "checklist-sign-in-for-b2b-saas"
status: "published"
demo: true
---

## Why a checklist

A consumer mostly wants to get in quickly. A business customer arrives with a questionnaire. They want to bring their own company sign-in, hand out roles themselves and put evidence on the table at the next audit. In conversations with 42 SaaS teams we met the same gaps again and again. Often they came to light only after the first large contract had been signed. This list gathers them so that you can close them beforehand.

## Accounts and platforms

1. **Never link accounts through the email address alone.** Otherwise a stranger who registers the address first can take over an account. A matching address is not an identity card. The guide [Why an email address alone never links accounts](resource:email-linking) explains the background.
2. **Accept only platforms that report a confirmed email address.** That is exactly why {{PRODUCT_NAME}} keeps Facebook and X switched off for now.
3. **Keep the platform list as data, not as code.** A new platform should need a new file, not a rebuild.

## Organisations and company sign-in

4. **Let every customer organisation require its own company sign-in.** Then no member of staff can sign in with a personal account.
5. **Check that a domain really belongs to the organisation.** A public email service is not a company domain, however respectable the address may sound.
6. **Keep “signed in, membership pending” as a state of its own.** Then no door opens before the membership is settled.

## Permission

7. **Keep sign-in and permission apart.** Signing in settles who someone is. Whether that person may act is a second question.
8. **Check every protected request again on the server.** A role in a token is a snapshot. Do not rely on an old one.
9. **Never let a missing rule open an action.** Where no rule exists, the action must stop rather than slip through.

## Sign-in methods and protection

10. **Use PKCE and exact return addresses.** An address that merely looks similar must not be enough.
11. **Give everyone the same answer when they ask for a sign-in link.** The sentence “Check your email.” never reveals whether an account exists. That is precisely its job.
12. **Require a passkey or a hardware key for administrators.** Plan account recovery as a separate review. Whoever hijacks recovery no longer needs a password.

## How {{PRODUCT_NAME}} helps

{{PRODUCT_NAME}} brings these points together in one shared sign-in, so that no team has to reinvent them. In all honesty: the product is not live yet. Some rules are built and tested locally, others are planned. The [product page](product:idp-pass) shows where every capability stands. Our [solutions for SaaS providers](solution:saas-providers) explain how you can put {{PRODUCT_NAME}} to work on your own platform.
