---
title: "Passwordless access"
summary: "Your users sign in with an email link that works only once. And the system is meant never to reveal whether an account exists for an address."
slug: "passwordless-access"
status: "published"
demo: true
---

## When the password becomes the hurdle

Once a quarter, someone opens the customer portal to download an invoice. The password? Long forgotten. Three failed attempts follow, then a locked account and a support request that nobody enjoys.

Passwords are forgotten, reused and stolen. For applications that people use only now and then, the password is often the biggest hurdle. Every forgotten password creates a support request.

At the same time, sign-in without a password must not open a new gap. It must not reveal which email addresses have an account. And it must never link accounts behind the user's back.

## Our recommended approach

1. **A link instead of a password:** the person enters their email address and receives a sign-in link. The link works only once.
2. **The same answer for everyone:** the system always replies: “Check your email.” So nobody learns whether an account exists for an address.
3. **A separate confirmation:** after opening the link, the person confirms the sign-in once more on screen. Simply opening the link signs nobody in.
4. **No linking by email:** an email link never links two accounts.
5. **More protection where needed:** with [{{PRODUCT_NAME}} Strong Auth](product:strong-auth) you add a passkey as a second step.

## Capabilities this solution uses

<div data-embed="capabilities"></div>

## Honest status and next step

The goal is a way in with no password to forget and no new gap to exploit. The link works only once. The separate confirmation on screen passed its tests. We are working on the same answer for everyone. The route goes into use once it is switched on at the server. If your users have passwords today, [Migration](service:migration) plans the switch. For a new application, start with [Integration onboarding](service:onboarding).
