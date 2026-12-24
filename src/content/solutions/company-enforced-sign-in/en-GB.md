---
title: "Company-enforced sign-in"
summary: "Your staff sign in only through company sign-in, never with personal accounts. Exceptions exist only when a second person approves them."
slug: "company-enforced-sign-in"
status: "published"
demo: true
---

## Gone, but not locked out

Friday is her last day. IT disables the company account, the laptop goes back, the building pass is left at reception. On Monday she signs in all the same: with the personal Google account she signed up with months ago. IT has no control over that account.

Every company that wants to control how its staff sign in will recognise this gap. Then there is a quieter risk: the takeover of accounts opened in advance. Someone opens an account with your email address before you do. If a system links accounts by email address alone, that person will later be sitting inside your account.

## Our recommended approach

### Require company sign-in

Your organisation requires its own company sign-in in {{PRODUCT_NAME}}. Your staff then cannot sign in with a personal social account. Once IT disables a company account, that should close the last way in. The rule depends on a role. The code that grants this role from the membership is still missing.

### Never link accounts by email address

{{PRODUCT_NAME}} links an external account by the platform's name and its permanent user ID, never by email address. The rule works in four steps:

1. If the platform does not report a confirmed email address, the system rejects the sign-in.
2. If no account with that email address exists yet, a new one is opened. The person cannot type in the address themselves.
3. If an account already exists, the identity layer asks. The person confirms the link.
4. The person then signs in again with the password of the existing account.

An email link never links accounts either. Knowing your address puts no key in anyone's hand.

### Exceptions only with a second person

The company provider must report confirmed email addresses. Without that confirmation, the provider needs an exception record in the application layer. One person requests the record and a second person approves it. An approved record is never changed or deleted: every change creates a new record, so the history stays legible. Social platforms never receive an exception. The domain in the record must belong to the organisation.

## Capabilities this solution uses

<div data-embed="capabilities"></div>

## Whoever leaves, leaves your applications too

Whoever leaves the company also leaves your applications. The organisation sends a signed notice. The system closes that person's company account and ends their open sessions. Company sign-in with Microsoft Entra ID is ready as well. A DNS record proves that a domain belongs to you. We are working on a separate check of the organisation's email domain. Until it is done, an exception record requires evidence. Read the background on linking in [Why an email address alone never links accounts](resource:email-linking).
