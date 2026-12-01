---
title: "Signing in is not permission"
summary: "Who a person is and what that person may do are two different questions. This guide shows who answers each one in {{PRODUCT_NAME}}, and why signing in alone opens no door."
slug: "signing-in-is-not-permission"
status: "published"
---

## Two separate questions

Every application has to answer two questions. The first is: who is this person? The second: may this person carry out this action now? Many systems lump both questions together. Then a sign-in soon turns into a master key that opens every door.

{{PRODUCT_NAME}} keeps the questions apart. The identity layer answers the first, the product's application layer the second. The identity layer is built on an open-source identity and access management (IAM) server. The application layer is where memberships, permissions and data live.

## Who does what

| Task | Handled by |
| --- | --- |
| Sign-in, sign-in methods and sessions | Identity layer |
| Sign-in through platforms such as Google | Identity layer |
| Membership and role | Application layer |
| Decision on an action | Application layer |
| Record of attempts and decisions | Application layer |

## Everyday examples

- A person has signed in but is not a member of the organisation. They cannot place an order there.
- A guest may submit a public form. Starting a trial, however, takes a confirmed account.
- Company sign-in is complete, but the membership has not been reported yet. The application layer records this in-between state as “waiting for the service result”.
- A limited right is used only once. The last licence seat cannot be given away twice through two requests.
- A rule changes while an action is under way. An earlier “ready” result is then no longer valid.

## Three questions for every action

For every action, the application layer works through the same three questions:

1. Does this check apply to this action?
2. If it does, is the check mandatory?
3. What does the current evidence say?

Four firm rules follow from this. An unknown mandatory condition never opens an action. Every action needs at least one mandatory check. An action without a check is refused. Evidence without an expiry time is not valid.

## The server collects the evidence itself

The server trusts only what it knows itself. It collects evidence from its own records. It never reads roles or evidence sent by the browser. It checks every protected request again instead of relying on an old role in the token. A token is the short proof the application receives after sign-in.

## Status

The decision is wired into the application layer, which has two endpoints for it. An endpoint is an address that other software calls. The first endpoint says whether an action is allowed now. The second opens a paid plan. Both have passed the local tests. They have not yet been tried on a live server.

<div data-embed="capabilities"></div>
