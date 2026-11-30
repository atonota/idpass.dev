---
title: "Company-enforced sign-in"
summary: "Your staff sign in only through company sign-in, never with personal accounts. Exceptions exist only with approval by a second person."
slug: "company-enforced-sign-in"
status: "published"
demo: true
---

## Who it is for and the problem

A company wants to control how its staff sign in. When a person leaves, IT disables their company account. But if that person signed in with a personal Google account, their access remains.

A second risk is the takeover of accounts opened in advance. Someone opens an account with your e-mail address before you do. If a system links accounts by e-mail address alone, that person later takes over your account.

## Our recommended approach

### Require company sign-in

Your organisation requires its own company sign-in in {{PRODUCT_NAME}}. Your staff then cannot sign in with a personal social account. The rule depends on a role. The code that grants this role from the membership is still missing.

### Never link accounts by e-mail address

{{PRODUCT_NAME}} links an external account by the platform's name and its unchanging user number. The rule works like this:

1. If the platform does not report a confirmed e-mail address, the system rejects the sign-in.
2. If no account with that e-mail address exists, a new account is opened. The person cannot type in the address themselves.
3. If an account already exists, Keycloak asks. The person confirms the link.
4. The person then signs in again with the password of the existing account.

An e-mail link never links accounts either.

### Exceptions only with a second person

The company provider must report confirmed e-mail addresses. Without that rule it needs an exception record in Frappe. One person requests the record and a second person approves it. An approved record is never changed or deleted. A change needs a new record. Social platforms never receive an exception. The domain in the record must belong to the organisation.

## Capabilities this solution uses

<div data-embed="capabilities"></div>

## What is still missing

The DNS check of the domain is still planned. Until then, an exception record requires evidence. Read the background on linking in [Why an e-mail address never links accounts](resource:email-linking).
