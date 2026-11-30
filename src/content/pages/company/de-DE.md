---
title: "Über uns"
nav: "Über uns"
summary: "Wir entwickeln {{PRODUCT_NAME}}, eine gemeinsame Anmeldung für Anwendungen. Wir arbeiten offen, prüfen jede Änderung mit Tests und bauen auf bewährter Open-Source-Software auf."
path: "/unternehmen"
status: "published"
demo: true
---

## Wer wir sind

Wir sind ein Softwareunternehmen für Identität und Zugang. Unser Produkt {{PRODUCT_NAME}} gibt Anwendungen eine gemeinsame und sichere Anmeldung. Es baut auf Keycloak auf und trennt die Anmeldung von der Berechtigung.

Wir bauen {{PRODUCT_NAME}} für SaaS-Anbieter und für Unternehmen, die mehrere Anwendungen betreiben. Diese Teams wollen Passwörter, Anmeldeverfahren und Regeln nicht in jeder Anwendung neu bauen. {{PRODUCT_NAME}} ist noch nicht in Betrieb. Den aktuellen Stand jeder Funktion zeigt die [Produktseite](product:idp-pass).

## So arbeiten wir

- **Offener Code:** Der eigene Code von {{PRODUCT_NAME}} steht unter der MIT-Lizenz. Jede Person kann ihn lesen, prüfen und weiterverwenden.
- **Erst der Test, dann der Code:** Jede neue Funktion beginnt mit einem Test, der zunächst fehlschlägt. Erst danach schreiben wir den Code.
- **Dokumente zuerst auf Türkisch:** Anforderungen, Entscheidungen und Fahrplan schreiben wir zuerst auf Türkisch. Sie stehen öffentlich im [Leitfaden des Projekts](ext:guideline).
- **Keycloak und Frappe bleiben unverändert:** Wir kopieren und verändern ihren Code nicht. Wir erweitern beide nur über die Wege, die diese Projekte selbst vorsehen.

## Unser Team

Ein kleines Führungsteam verantwortet Produkt, Technik und Betrieb. Insgesamt arbeiten 24 Menschen aus neun Ländern an {{PRODUCT_NAME}}. Wir arbeiten auf Deutsch, Englisch und Türkisch zusammen.

<div data-embed="team"></div>

## Standorte und Regionen

Wir arbeiten an drei Standorten in Deutschland, im Vereinigten Königreich und in der Türkei. Viele Kolleginnen und Kollegen arbeiten zusätzlich von zu Hause. Die Daten der Plattform liegen auf Servern von Hetzner.

<div data-embed="offices"></div>

## Zahlen und Fakten

Die folgenden Zahlen beschreiben unser Unternehmen heute.

<div data-embed="stats"></div>

## Meilensteine

Die Entwicklung von {{PRODUCT_NAME}} begann am {{date:2026-11-23}}. Seitdem halten wir jeden wichtigen Schritt schriftlich fest.

<div data-embed="timeline"></div>

## {{PRODUCT_NAME}} und corecore

corecore ist ein Open-Source-SDK für SaaS-Anwendungen auf Frappe. Ein SDK ist ein Werkzeugkasten, mit dem Entwicklerinnen und Entwickler eigene Software bauen. Die beiden Produkte hängen bewusst voneinander ab:

- corecore bezieht seine Anmeldung von {{PRODUCT_NAME}}. Der Anbieter lässt sich austauschen.
- Der Frappe-Teil von {{PRODUCT_NAME}} wird mit dem corecore-SDK gebaut.

Mehr über das SDK lesen Sie auf [corecore.dev](ext:corecoreDev). Was corecore für Unternehmen leistet, zeigt [corecore.app](ext:corecoreApp).
