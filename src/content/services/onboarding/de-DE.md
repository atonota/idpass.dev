---
title: "Integrations-Onboarding"
summary: "Ihre erste Anwendung nutzt die Anmeldung von {{PRODUCT_NAME}}. Wir richten den OIDC-Client ein, testen den Ablauf und übergeben Ihrem Team eine Checkliste."
slug: "onboarding"
status: "published"
demo: true
---

## Was Sie erhalten

- Einen eingerichteten OIDC-Client für Ihre erste Anwendung. OIDC ist der offene Standard, mit dem Anwendungen eine Anmeldung prüfen. Der Client nutzt PKCE und eine exakt festgelegte Rücksprungadresse.
- Die Anmeldeverfahren, die Sie wählen: Passwort, Anmeldelink per E-Mail oder Google, Apple und LinkedIn.
- Erste Regeln für die Aktionen in Ihrer Anwendung. So erlaubt eine Anmeldung nicht automatisch alles.
- Eine Checkliste für den Livegang und eine geordnete Übergabe an Ihr Team.

## So läuft es ab

1. **Auftakt:** Wir klären in einem Workshop Ihre Anwendungen, Rollen und Anmeldeverfahren.
2. **Einrichtung:** Wir legen den Client an und verbinden Ihre Testumgebung.
3. **Regeln:** Wir beschreiben mit Ihnen, welche Aktion welche Prüfung braucht.
4. **Test:** Wir prüfen typische Abläufe, zum Beispiel eine Einladung an das falsche Konto.
5. **Übergabe:** Ihr Team erhält Checkliste, Testprotokoll und eine Schulung.

## Dauer und Preis

Das Paket dauert in der Regel zehn Arbeitstage. Der Festpreis beträgt 4.900 EUR für eine Anwendung. Jede weitere Anwendung kostet 1.900 EUR. Alle Preise verstehen sich zuzüglich Umsatzsteuer.

{{PRODUCT_NAME}} ist noch nicht in Betrieb. Bis dahin führen wir das Paket als Pilotprojekt in einer Testumgebung durch. Die Grundlagen lesen Sie im Leitfaden [Anwendung per OIDC anbinden](resource:connect-oidc).

## Häufige Fragen

<details>
<summary>Was müssen wir vorbereiten?</summary>

Eine Testumgebung Ihrer Anwendung, eine technische Ansprechperson und eine Liste Ihrer Rollen.

</details>

<details>
<summary>Ändert das Paket den Code von Keycloak?</summary>

Nein. Der Code von Keycloak bleibt unverändert. Wir arbeiten nur mit Konfiguration und den Erweiterungspunkten von Keycloak.

</details>

<details>
<summary>Können wir Facebook oder X anbinden?</summary>

Noch nicht. Beide Plattformen melden nicht, ob die E-Mail-Adresse bestätigt ist. Sie bleiben ausgeschaltet, bis eine zusätzliche Prüfung fertig ist.

</details>
