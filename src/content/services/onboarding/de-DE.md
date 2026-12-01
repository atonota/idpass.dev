---
title: "Integrations-Onboarding"
summary: "Ihre erste Anwendung bekommt ihre Anmeldung von {{PRODUCT_NAME}}. Wir richten den OIDC-Client ein, testen jeden wichtigen Ablauf und übergeben Ihrem Team eine Checkliste für die Inbetriebnahme."
slug: "onboarding"
status: "published"
demo: true
---

Die erste Anbindung gibt den Ton für alle weiteren an. Gelingt sie sauber, wird jede nächste Anwendung zur Routine. Mit diesem Paket bringen wir Ihre erste Anwendung Schritt für Schritt ans Ziel, und Ihr Team weiß danach, wie es allein weitergeht.

## Was Sie erhalten

- Einen eingerichteten OIDC-Client für Ihre erste Anwendung. OIDC ist der offene Standard, mit dem Anwendungen eine Anmeldung prüfen. Der Client nutzt PKCE und eine exakt festgelegte Rücksprungadresse.
- Die Anmeldeverfahren Ihrer Wahl: Passwort, Anmeldelink per E-Mail oder Anmeldung mit Google, Apple oder LinkedIn.
- Erste Regeln für die Aktionen in Ihrer Anwendung. Denn Anmeldung ist keine Berechtigung: Wer angemeldet ist, darf deshalb noch lange nicht alles.
- Eine Checkliste für die Inbetriebnahme und eine geordnete Übergabe an Ihr Team.

## So läuft es ab

1. **Auftakt:** In einem Workshop klären wir Ihre Anwendungen, Rollen und Anmeldeverfahren.
2. **Einrichtung:** Wir legen den Client an und verbinden Ihre Testumgebung.
3. **Regeln:** Gemeinsam beschreiben wir, welche Aktion welche Prüfung braucht.
4. **Test:** Wir spielen typische Abläufe durch, auch unbequeme, etwa eine Einladung an das falsche Konto.
5. **Übergabe:** Ihr Team erhält Checkliste, Testprotokoll und eine Schulung.

## Dauer und Preis

Das Paket dauert in der Regel zehn Arbeitstage. Der Festpreis beträgt 4.900 € für eine Anwendung, jede weitere kostet 1.900 €. Alle Preise verstehen sich zuzüglich Umsatzsteuer.

{{PRODUCT_NAME}} ist noch nicht in Betrieb. Bis dahin führen wir das Paket als Pilotprojekt in einer Testumgebung durch. Die Grundlagen lesen Sie im Leitfaden [Anwendung per OIDC anbinden](resource:connect-oidc).

## Häufige Fragen

<details>
<summary>Was müssen wir vorbereiten?</summary>

Drei Dinge: eine Testumgebung Ihrer Anwendung, eine technische Ansprechperson und eine Liste Ihrer Rollen.

</details>

<details>
<summary>Ändert das Paket den Code der Identitätsschicht?</summary>

Nein. Der Code der Identitätsschicht bleibt unangetastet. Wir arbeiten ausschließlich mit Konfiguration und den vorgesehenen Erweiterungspunkten.

</details>

<details>
<summary>Können wir Facebook oder X anbinden?</summary>

Noch nicht. Beide Plattformen melden nicht, ob eine E-Mail-Adresse bestätigt ist. Deshalb bleiben sie ausgeschaltet, bis eine zusätzliche Prüfung diese Lücke schließt.

</details>
