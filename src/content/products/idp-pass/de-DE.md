---
title: "{{PRODUCT_NAME}}"
summary: "Die gemeinsame Anmeldung für Ihre Anwendungen, gebaut auf Keycloak. Wer sich anmeldet und was diese Person tun darf, entscheidet {{PRODUCT_NAME}} getrennt."
slug: "idp-pass"
status: "published"
demo: true
---

## Welches Problem löst {{PRODUCT_NAME}}?

Viele Anwendungen bauen ihre Anmeldung selbst. Jede Anwendung speichert dann eigene Passwörter und eigene Regeln. Das kostet Zeit und öffnet Sicherheitslücken.

{{PRODUCT_NAME}} ist eine gemeinsame Anmeldung für Anwendungen. Eine Person meldet sich einmal an und nutzt danach mehrere Anwendungen. Wir betreiben das Produkt als SaaS. Andere Unternehmen sollen es gegen Gebühr für ihre eigenen Anwendungen nutzen können.

Das Produkt trennt zwei Fragen. Keycloak prüft, wer eine Person ist. Der Frappe-Teil des Produkts prüft, ob diese Person eine bestimmte Aktion ausführen darf.

<div data-embed="capabilities"></div>

## Anbindung und Kompatibilität

- **OIDC:** Ihre Anwendung bindet {{PRODUCT_NAME}} als gewöhnlichen OIDC-Client an. OIDC ist der offene Standard, mit dem Anwendungen eine Anmeldung prüfen.
- **Keycloak:** Keycloak übernimmt Anmeldung, Anmeldeverfahren und Sitzungen. Der Code von Keycloak bleibt unverändert.
- **Frappe:** Der Frappe-Teil verwaltet Mitgliedschaften und Entscheidungen über Aktionen. Er wird mit dem corecore-SDK fertiggestellt.
- **corecore:** corecore nutzt {{PRODUCT_NAME}} als Standard für die Anmeldung. Der Anbieter lässt sich austauschen. Mehr dazu auf [corecore.dev](ext:corecoreDev).
- **Adressen:** Die Anmeldeseite wird unter `{{LOGIN_HOST}}` laufen, das Programm-Gateway unter `{{API_HOST}}`. Beide Adressen kommen aus der Konfiguration. Der DNS-Eintrag fehlt noch.

Die Einzelheiten lesen Sie im Leitfaden [Anwendung per OIDC anbinden](resource:connect-oidc).

## Preise

Alle Preise verstehen sich in Euro zuzüglich Umsatzsteuer. Die Abrechnung erfolgt monatlich.

<div data-embed="pricing"></div>

<div data-embed="testimonials"></div>

## Häufige Fragen

<details>
<summary>Kann ich {{PRODUCT_NAME}} heute schon nutzen?</summary>

Noch nicht. Das Produkt ist noch nicht in Betrieb. Jede Funktion auf dieser Seite zeigt ihren aktuellen Stand.

</details>

<details>
<summary>Mit welchen Konten kann ich mich anmelden?</summary>

Zuerst mit Google, Apple und LinkedIn. Facebook und X bleiben ausgeschaltet, bis eine zusätzliche Prüfung fertig ist. Diese beiden Plattformen melden nicht, ob die E-Mail-Adresse bestätigt ist.

</details>

<details>
<summary>Darf jede angemeldete Person alles tun?</summary>

Nein. Eine Anmeldung ist keine Berechtigung. Ohne Mitgliedschaft in einer Organisation kann eine Person dort zum Beispiel keine Bestellung aufgeben.

</details>

<details>
<summary>Kann jemand mit meiner E-Mail-Adresse ein Konto anlegen?</summary>

Nein. Eine E-Mail-Adresse allein verknüpft keine Konten. Eine Verknüpfung braucht Ihre Bestätigung und das Passwort Ihres bestehenden Kontos.

</details>

<details>
<summary>Wo liegen die Daten?</summary>

Die Daten der Plattform liegen auf Servern von Hetzner. Die Daten eines externen Prüfanbieters sind davon getrennt. Ihre Region steht fest, sobald ein Anbieter gewählt ist.

</details>

<details>
<summary>Ist der Code offen?</summary>

Ja. Der eigene Code steht unter der MIT-Lizenz. Keycloak steht unter Apache-2.0.

</details>

<details>
<summary>Wie hängt {{PRODUCT_NAME}} mit corecore zusammen?</summary>

corecore bezieht die Anmeldung von {{PRODUCT_NAME}}. Der Frappe-Teil von {{PRODUCT_NAME}} wird mit dem corecore-SDK gebaut. Die beiden Produkte hängen also bewusst voneinander ab.

</details>

<details>
<summary>Kann ich den Plan später wechseln?</summary>

Ja. Sie können jederzeit zum nächsten Monat in einen anderen Plan wechseln.

</details>
