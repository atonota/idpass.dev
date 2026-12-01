---
title: "Brightwell Analytics: a link instead of a forgotten password"
summary: "Anyone who signs in only at month end has long since forgotten their password. In its pilot, Brightwell Analytics introduced the e-mail sign-in link, and password requests to support fell by more than half."
slug: "brightwell-analytics"
status: "published"
demo: true
date: "2026-11-05"
---

## The company

Brightwell Analytics Ltd, based in Leeds, builds a SaaS platform for sales reporting. 340 independent retailers work with it, around 18,000 people in all. Most of them drop by only two or three times a month, usually when month end is looming.

## The problem

People who sign in that rarely face the same empty password field every time. Almost a quarter of all support requests at Brightwell were about passwords. Behind the scenes there was a further burden: the in-house sign-in stored passwords itself, and the team had to secure and maintain them. And one condition was fixed from the start: Brightwell did not want to reveal which email addresses have an account at all.

## The approach

Brightwell started a pilot project in a test environment on {{date:2026-09-01}}. First, [Migration from your existing sign-in](service:migration) moved 9,200 accounts of the pilot group in two waves. Not one of them was linked by email address alone: people with a Google account confirmed the link themselves.

Then came the turning point: the email sign-in link. Instead of hunting for a password, retailers open a message and click. The link works only once. For the retailers' administrators, [{{PRODUCT_NAME}} Strong Auth](product:strong-auth) added a passkey as a second step.

Two pieces are still missing: the same answer for everyone, which does not reveal whether an account exists, and the separate confirmation on screen after the link is opened. Neither has been tried yet. Brightwell has made both a condition for go-live.

## The results

The figures come from nine weeks of the pilot.

<div data-embed="stats"></div>

## In their own words

<div data-embed="testimonials"></div>

Read more about this use case on the [Passwordless access](solution:passwordless-access) solution page.
