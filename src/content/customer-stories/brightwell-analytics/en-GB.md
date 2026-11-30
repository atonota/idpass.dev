---
title: "Brightwell Analytics: passwordless sign-in for a SaaS platform"
summary: "In a pilot project, Brightwell Analytics introduced sign-in by e-mail link. Support requests about passwords fell by more than half."
slug: "brightwell-analytics"
status: "published"
demo: true
date: "2026-11-05"
---

## The company

Brightwell Analytics Ltd., based in Leeds, builds a SaaS platform for sales reporting. 340 independent retailers use the platform with around 18,000 people. Most people sign in only two or three times a month, usually at month end.

## The problem

People who sign in rarely forget their passwords. Almost a quarter of all support requests at Brightwell were about passwords. The in-house sign-in also stored passwords itself, and the team had to secure and maintain them. At the same time, Brightwell did not want to reveal which e-mail addresses have an account.

## The approach

Brightwell started a pilot project in a test environment on {{date:2026-09-01}}. [Migration from your existing sign-in](service:migration) moved 9,200 accounts of the pilot group in two waves. None of them was linked by e-mail address alone. People with a Google account confirmed the link themselves.

Brightwell then introduced the e-mail sign-in link. The link works only once. For the retailers' administrators, [{{PRODUCT_NAME}} Strong Auth](product:strong-auth) added a passkey as a second step. The same answer for everyone and the separate confirmation on screen have not been tried yet. Brightwell has made both a condition for go-live.

## The results

The figures come from the nine-week pilot project.

<div data-embed="stats"></div>

## In their own words

<div data-embed="testimonials"></div>

Read more about this use case in the solution [Passwordless access](solution:passwordless-access).
