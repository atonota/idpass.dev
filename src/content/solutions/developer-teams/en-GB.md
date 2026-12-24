---
title: "Developer teams"
summary: "You start from a ready example in your application's language. Sign-in, sessions and sign-out are managed in one place."
slug: "developer-teams"
status: "published"
---

## Stop writing sign-in from scratch

A new application starts. The team spends its first week on the sign-in screen, password reset and session length. The second application starts the same work again. Every copy carries its own gaps.

{{PRODUCT_NAME}} brings this work into one place. Your application connects as an ordinary OIDC client. OIDC is an open standard that applications use to verify a sign-in.

## The approach we recommend

1. **Start from a ready example.** There are examples for React, Vue, Next.js, Django, Flask, FastAPI and Laravel. There are also examples for Symfony, Go, Java, .NET, Rust, TypeScript and Tauri.
2. **Read the return address from configuration.** The return address must match exactly. An address taken from user input is refused.
3. **Fetch the code with PKCE.** PKCE is a method that stops the sign-in code from being stolen on the way.
4. **Ask about permission before every action.** Signing in alone opens no action.
5. **Be ready for outages.** If one sign-in provider stops answering, only that provider pauses. The others keep working.

## Capabilities this solution uses

<div data-embed="capabilities"></div>

## Your next step

For a step-by-step connection, read the guide [Connect an application over OIDC](resource:connect-oidc). We are working on the mobile examples. Capacitor, React Native, Flutter, Kotlin and Swift come next. If you want to set up the first connection together, start with [Integration onboarding](service:onboarding).
