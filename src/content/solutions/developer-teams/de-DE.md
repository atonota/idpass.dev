---
title: "Entwicklerteams"
summary: "Sie starten mit einem fertigen Beispiel in der Sprache Ihrer Anwendung. Anmeldung, Sitzungen und Abmeldung werden an einer Stelle verwaltet."
slug: "entwicklerteams"
status: "published"
---

## Keine Anmeldung mehr von Grund auf

Eine neue Anwendung beginnt. Das Team verbringt die erste Woche mit der Anmeldeseite, dem Zurücksetzen von Passwörtern und der Sitzungsdauer. Bei der zweiten Anwendung beginnt dieselbe Arbeit von vorn. Jede Kopie bringt ihre eigenen Lücken mit.

{{PRODUCT_NAME}} bündelt diese Arbeit an einer Stelle. Ihre Anwendung verbindet sich als gewöhnlicher OIDC-Client. OIDC ist ein offener Standard, mit dem Anwendungen eine Anmeldung prüfen.

## Unser Vorschlag

1. **Starten Sie mit einem fertigen Beispiel.** Es gibt Beispiele für React, Vue, Next.js, Django, Flask, FastAPI und Laravel. Dazu kommen Beispiele für Symfony, Go, Java, .NET, Rust, TypeScript und Tauri.
2. **Lesen Sie die Rücksprungadresse aus der Konfiguration.** Die Rücksprungadresse muss genau passen. Eine Adresse aus einer Nutzereingabe wird abgewiesen.
3. **Holen Sie den Code mit PKCE ab.** PKCE ist ein Verfahren, das den Diebstahl des Anmeldecodes unterwegs verhindert.
4. **Fragen Sie vor jeder Aktion nach der Berechtigung.** Die Anmeldung allein öffnet keine Aktion.
5. **Seien Sie auf Ausfälle vorbereitet.** Antwortet ein Anmeldeanbieter nicht, pausiert nur dieser Anbieter. Die anderen arbeiten weiter.

## Funktionen dieser Lösung

<div data-embed="capabilities"></div>

## Ihr nächster Schritt

Für eine Anbindung Schritt für Schritt lesen Sie den Leitfaden [Anwendung per OIDC anbinden](resource:connect-oidc). An den mobilen Beispielen arbeiten wir. Capacitor, React Native, Flutter, Kotlin und Swift kommen als Nächstes. Möchten Sie die erste Anbindung gemeinsam einrichten, beginnen Sie mit dem [Integrations-Onboarding](service:onboarding).
