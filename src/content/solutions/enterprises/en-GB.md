---
title: "Large organisations"
summary: "Staff sign in with their company account. A leaver loses access. Logs go to the organisation's own system."
slug: "large-organisations"
status: "published"
---

## IT should not close every door by hand

A company runs hundreds of applications. Each keeps its own user list. When someone leaves, IT cleans every list one by one. And the auditor asks who reached what, and when.

{{PRODUCT_NAME}} ties this work to the organisation's own rules. People sign in with their company account. When the company account closes, access to the applications closes too.

## The approach we recommend

1. **Connect company sign-in.** If your company uses Microsoft Entra ID, you allow only your own tenant. A tenant is your company's own area inside Microsoft.
2. **Grant roles through groups.** A member of staff added to a group receives that group's role. Leaving the group removes the role.
3. **Close the leaver's account.** The organisation sends a signed notice. The system closes that person's company account and ends their open sessions.
4. **Send the logs to your own system.** Sign-in events go to the organisation's logging system. Each organisation sets its own retention period.
5. **Ask for a server of your own if needed.** Your organisation's sign-in traffic goes only to the server set aside for you.

## When a team changes hands

The warehouse manager moves to purchasing. At handover, remove the former manager from the warehouse managers group. Add the new manager to the group. Then check the permissions on both accounts. Can the new manager approve warehouse requests? Has the former manager lost that permission?

## Capabilities this solution uses

<div data-embed="capabilities"></div>

## Your next step

When a contract ends, your organisation's data is handed over to you. Administrator rights are time-limited and lapse on their own. <!-- demo -->If you run your own sign-in today, [Migration](service:migration) plans the move.<!-- /demo --> <!-- demo -->For day-to-day running, see [Managed operations and monitoring](service:managed-operations).<!-- /demo -->
