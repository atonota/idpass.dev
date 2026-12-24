---
title: "{{PRODUCT_NAME}}"
summary: "Eine Anmeldung für alle Ihre Anwendungen, gebaut auf einer quelloffenen Identitäts- und Zugriffsverwaltung (IAM). {{PRODUCT_NAME}} klärt getrennt, wer sich anmeldet und was diese Person danach tun darf."
slug: "idp-pass"
status: "published"
demo: true
---

## Was ist {{PRODUCT_NAME}}?

{{PRODUCT_NAME}} ist eine gemeinsame Anmeldung für Anwendungen, gebaut auf einer quelloffenen Identitäts- und Zugriffsverwaltung (IAM) und als SaaS betrieben. Die IAM-Schicht klärt, wer eine Person ist, und die Anwendungsschicht entscheidet, ob sie eine bestimmte Aktion ausführen darf. Das Produkt ist noch nicht in Betrieb.

## Welches Problem löst {{PRODUCT_NAME}}?

Das Kundenportal hat sein eigenes Passwortfeld. Das Händlerportal hat ein zweites, die Verwaltung ein drittes. Jede Anwendung speichert eigene Passwörter, pflegt eigene Regeln und hat eigene blinde Flecken. Was als kleine Pflicht begann, wächst mit jeder neuen Anwendung: mehr Aufwand, mehr Angriffsfläche, mehr Türen, die niemand vollständig im Blick hat.

{{PRODUCT_NAME}} ersetzt dieses Nebeneinander durch eine gemeinsame Anmeldung. Eine Person meldet sich einmal an und arbeitet danach in mehreren Anwendungen. Wir betreiben das Produkt als SaaS. Andere Unternehmen sollen es gegen Gebühr für ihre eigenen Anwendungen nutzen können.

Der eigentliche Kniff ist eine klare Trennung. Die IAM-Schicht klärt, wer eine Person ist. Die Anwendungsschicht des Produkts entscheidet, ob diese Person eine bestimmte Aktion ausführen darf. Eine gelungene Anmeldung öffnet also noch keine Tür von selbst: Jede Aktion bekommt ihre eigene Antwort.

<div data-embed="capabilities"></div>

## Anbindung und Zusammenspiel

- **OIDC:** Ihre Anwendung bindet {{PRODUCT_NAME}} als gewöhnlicher OIDC-Client an. OIDC ist der offene Standard, mit dem Anwendungen eine Anmeldung prüfen.
- **Identitätsschicht:** Die Identitäts- und Zugriffsverwaltung (IAM) übernimmt Anmeldung, Anmeldeverfahren und Sitzungen. Deren Code bleibt dabei unverändert.
- **Anwendungsschicht:** Diese Schicht verwaltet Mitgliedschaften und entscheidet über Aktionen. Sie wird mit dem corecore-SDK vervollständigt.
- **corecore:** corecore nutzt {{PRODUCT_NAME}} standardmäßig für die Anmeldung. Der Anbieter bleibt austauschbar. Mehr dazu auf [corecore.dev](ext:corecoreDev).
- **Adressen:** Die Anmeldeseite läuft unter `{{LOGIN_HOST}}`. Das API-Gateway wird unter `{{API_HOST}}` laufen. Beide Adressen stammen aus der Konfiguration.

Wie die Anbindung Schritt für Schritt gelingt, zeigt der Leitfaden [Anwendung per OIDC anbinden](resource:connect-oidc).

## Preise

Die Preise sind vorläufig und in US-Dollar angegeben. Die Umsatzsteuer kommt hinzu. Der Verkauf hat noch nicht begonnen.

<div data-embed="pricing"></div>

<div data-embed="testimonials"></div>

## Häufige Fragen

<details>
<summary>Kann ich {{PRODUCT_NAME}} heute schon nutzen?</summary>

Der Anmeldeserver läuft unter `{{LOGIN_HOST}}`. Registrierung, Anmeldung und Passwort-Zurücksetzen sind offen. Der kostenpflichtige Verkauf hat noch nicht begonnen. Bei jeder Funktion auf dieser Seite steht ihr aktueller Stand.

</details>

<details>
<summary>Mit welchen Konten kann ich mich anmelden?</summary>

Zuerst mit Google, Apple und LinkedIn. Facebook und X bleiben vorerst ausgeschaltet, bis eine zusätzliche Prüfung gebaut ist. Der Grund: Diese beiden Plattformen melden nicht, ob die E-Mail-Adresse bestätigt ist.

</details>

<details>
<summary>Darf jede angemeldete Person alles tun?</summary>

Nein. Eine Anmeldung ist keine Berechtigung. Ohne Mitgliedschaft in einer Organisation kann eine Person dort zum Beispiel keine Bestellung aufgeben, auch nicht nach einer erfolgreichen Anmeldung.

</details>

<details>
<summary>Kann jemand mit meiner E-Mail-Adresse ein Konto anlegen?</summary>

Nein. Eine E-Mail-Adresse allein verknüpft keine Konten. Für eine Verknüpfung braucht es Ihre Bestätigung und das Passwort Ihres bestehenden Kontos.

</details>

<details>
<summary>Wo liegen unsere Daten?</summary>

Die Daten der Plattform liegen in Rechenzentren in Deutschland (EU). Die Daten eines externen Prüfanbieters bleiben davon getrennt. Deren Region steht fest, sobald ein Anbieter gewählt ist.

</details>

<details>
<summary>Ist der Code offen?</summary>

Ja. Unser eigener Code steht unter der MIT-Lizenz. Die Open-Source-Komponenten, auf denen wir aufbauen, stehen unter ihren eigenen Lizenzen. Die vollständige Liste der Komponenten erhalten Sie auf Anfrage.

</details>

<details>
<summary>Wie hängt {{PRODUCT_NAME}} mit corecore zusammen?</summary>

Die Verbindung läuft in beide Richtungen. corecore bezieht seine Anmeldung von {{PRODUCT_NAME}}. Die Anwendungsschicht von {{PRODUCT_NAME}} wird wiederum mit dem corecore-SDK gebaut. Die beiden Produkte hängen also bewusst voneinander ab.

</details>

<details>
<summary>Zahle ich sofort, wenn ich das kostenlose Kontingent überschreite?</summary>

Nein. Bei der ersten Überschreitung sollen 30 Tage lang keine zusätzlichen Nutzungsgebühren anfallen. Danach bitten wir Sie um Ihre Zustimmung, bevor ein kostenpflichtiges Abo beginnt.

</details>
