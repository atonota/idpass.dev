---
title: "Signing in is not permission"
summary: "Who a person is and what that person may do are two separate questions. This guide shows how {{PRODUCT_NAME}} answers both."
slug: "signing-in-is-not-permission"
status: "published"
---

## Two separate questions

Every application has to answer two questions. The first question is: who is this person? The second question is: may this person carry out this action now? Many systems mix the two questions. Then signing in soon counts as permission for everything.

{{PRODUCT_NAME}} keeps the questions apart. Keycloak answers the first question. The product's Frappe part answers the second. Keycloak is an open-source sign-in server. Frappe is the platform's application framework.

## Who does what

| Task | Handled by |
| --- | --- |
| Sign-in, sign-in methods and sessions | Keycloak |
| Sign-in through platforms such as Google | Keycloak |
| Membership and role | Frappe |
| Decision about an action | Frappe |
| Record of attempts and decisions | Frappe |

## Everyday examples

- A person has signed in but is not a member of the organisation. They cannot place an order there.
- A guest may send an open form. But only a confirmed account may start a trial.
- Company sign-in is complete, but the membership has not been reported yet. Frappe keeps this state as “waiting for the service result”.
- A limited right is used only once. The last licence seat cannot be given twice through two requests.
- A rule changes during an action. Then an old “ready” becomes invalid.

## Three questions for every action

Frappe asks three questions for every action:

1. Does this check apply to this action?
2. If it does, is the check mandatory?
3. What does the current evidence say?

An unknown mandatory condition never opens an action. Every action needs at least one mandatory check. An action without a check is refused. Evidence without an expiry time is not valid.

## The server collects the evidence itself

The server collects evidence from its own records. It never reads roles or evidence sent by the browser. The server checks every protected request again. It does not rely on an old role in the token. A token is the short proof the application receives after sign-in.

## Status

The decision is connected to Frappe. The Frappe part has two endpoints for it. An endpoint is an address that programmes call. The first endpoint says whether an action is allowed now. The second opens a paid plan. Both have passed the local tests. They have not been tried on a live server.

<div data-embed="capabilities"></div>
