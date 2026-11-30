---
title: "Why an e-mail address alone never links accounts"
summary: "A matching e-mail address is no proof. This guide explains pre-account takeover and the five rules {{PRODUCT_NAME}} uses to prevent it."
slug: "why-an-e-mail-address-alone-never-links-accounts"
status: "published"
---

## The problem with a matching e-mail address

Many systems link accounts as soon as the e-mail address matches. That sounds convenient. But it is dangerous. An e-mail address only says where a message goes. It does not prove that the person owns the mailbox.

So {{PRODUCT_NAME}} never links an outside account through the e-mail address. An outside account is, for example, an account at Google. The link is made through the platform's name and the fixed number the platform gives the person.

## Pre-account takeover

Security experts call this attack “pre-account takeover”. A stranger opens an account with your e-mail address before you have one. Later you sign in, for example with Google. If the system links both accounts only because the address matches, the stranger gets into your account.

## The five rules

Keycloak applies the rule in a separate sign-in flow:

1. The platform must report that the e-mail address is confirmed. Otherwise the system refuses the sign-in and opens no account.
2. If no account with this e-mail address exists, a new account is opened. The person cannot type in the e-mail address themselves.
3. If an account with this e-mail address exists, Keycloak asks the person. The person confirms the link.
4. The person then signs in again with the password of the existing account.
5. A matching e-mail address alone never creates a link. A link sent by e-mail does not create one either.

## People without a password

A person without a password cannot link accounts this way. This person first adds a password to their account. This limit is deliberate. Step 4 needs the password of the existing account.

## Company providers must confirm too

A company provider is an organisation's own sign-in system. It must also report that the e-mail address is confirmed. A provider without this report is open to pre-account takeover.

A check command reviews every company provider. It reports an error in these cases:

- The provider trusts e-mail addresses without a check.
- There is neither an e-mail rule nor an approved exception.
- The exception has expired.

One person requests the exception. Another person approves it. Social platforms never get an exception.

An organisation can also require its company sign-in. Read more under [company-enforced sign-in](solution:company-enforced-sign-in).

## Status

The linking rule has passed the local tests. It has not been tried on a live server. The check of company providers and the exception record are written and tested locally. The DNS check of the company domain and the code that grants the required role are still missing. Facebook and X stay switched off. These two platforms do not report whether the e-mail address is confirmed.

<div data-embed="capabilities"></div>
