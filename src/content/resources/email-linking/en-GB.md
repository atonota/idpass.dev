---
title: "Why an email address alone never links accounts"
summary: "A matching email address proves nothing. This guide explains how pre-account takeover works and the five rules {{PRODUCT_NAME}} uses to block it."
slug: "why-an-e-mail-address-alone-never-links-accounts"
status: "published"
---

## The problem with a matching email address

Many systems link accounts as soon as the email address matches. It feels convenient. It is also dangerous. An email address is like a postal address, not a key: it says where a message goes. It does not prove that the person owns the mailbox.

So {{PRODUCT_NAME}} never links an external account by email address. An external account is, for example, a Google account. The link rests on two other identifiers: the platform's name and the permanent ID the platform gives the person.

## Pre-account takeover

Security experts call this attack “pre-account takeover”. It starts quietly. A stranger opens an account with your email address before you have one. Later you sign in without a second thought, for example with Google. If the system links both accounts only because the address matches, the stranger is suddenly inside your account.

## The five rules

The identity layer applies this protection in a separate sign-in flow. Five rules govern what happens there:

1. The platform must report that the email address is confirmed. Without that report, the system refuses the sign-in and opens no account.
2. If no account with this email address exists, a new one is opened. The person cannot type in the email address themselves.
3. If an account with this email address already exists, the identity layer asks first. The person confirms the link.
4. The person then signs in again, with the password of the existing account.
5. A matching email address alone never creates a link. Nor does a link sent by email.

## People without a password

A person without a password cannot link accounts this way. They first add a password to their account. This is no oversight but a deliberate choice. Step 4 needs the password of the existing account, and without a password that very proof is missing.

## Company providers must confirm too

A company provider is an organisation's own sign-in system. The same duty applies to it: it, too, must report that the email address is confirmed. A provider without this report leaves the door open to pre-account takeover.

A check command examines every company provider. It reports an error in these cases:

- The provider trusts email addresses without a check.
- There is neither an email rule nor an approved exception.
- The exception has expired.

Every exception needs two-person approval. One person requests it, another approves it. Social platforms never get an exception.

An organisation can also require its own company sign-in. Read more about [company-enforced sign-in](solution:company-enforced-sign-in).

## Status

The linking rule has passed the local tests. It has not yet been tried on a live server. The check on company providers and the exception record have been written and tested locally. Two pieces are still missing: the DNS check of the company domain and the code that grants the required role. Facebook and X stay switched off, because these two platforms do not report whether the email address is confirmed.

<div data-embed="capabilities"></div>
