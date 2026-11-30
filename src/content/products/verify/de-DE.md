---
title: "{{PRODUCT_NAME}} Verify"
summary: "Identitätsprüfung mit Ausweisdokument und Gesichtsabgleich, bevor eine sensible Aktion startet. Das Ergebnis fließt direkt in die Entscheidung über die Aktion ein."
slug: "verify"
status: "published"
demo: true
---

## Wissen, wer wirklich handelt

Manche Aktionen brauchen mehr als eine Anmeldung. Ein neuer Kunde eröffnet ein Konto. Eine Person ändert eine Bankverbindung. Ein Händler beantragt ein höheres Limit. In solchen Fällen wollen Sie wissen, wer wirklich vor dem Bildschirm sitzt.

{{PRODUCT_NAME}} Verify wird diese Prüfung übernehmen. Ein externer Anbieter prüft das Ausweisdokument und gleicht das Gesicht ab. Der Frappe-Teil von {{PRODUCT_NAME}} bewertet das Ergebnis mit seinen eigenen Regeln. Erst dann gibt er die Aktion frei.

<div data-embed="capabilities"></div>

## So wird eine Prüfung ablaufen

1. Ihre Anwendung verlangt für eine Aktion eine Identitätsprüfung.
2. Die Person zeigt ihren Ausweis und ihr Gesicht vor der Kamera.
3. Der Prüfanbieter sendet sein Ergebnis als signierte Meldung.
4. {{PRODUCT_NAME}} prüft die Signatur und verarbeitet jede Meldung nur einmal.
5. Die Entscheidung über die Aktion nutzt das Ergebnis als Nachweis.

Startet die Kamera nicht, kann die Person auf ihr Telefon wechseln. Sie kann auch einen anderen erlaubten Weg wählen.

## Datenschutz von Anfang an

Rohdaten von Dokument und Gesicht werden nie in den Entscheidungseintrag kopiert. Die Daten der Plattform liegen auf Servern von Hetzner. Die Daten des Prüfanbieters bleiben davon getrennt. Ihre Region steht fest, sobald ein Anbieter gewählt ist.

## Preise

Verify ergänzt einen Plan von {{PRODUCT_NAME}}. Alle Preise verstehen sich pro Monat in Euro zuzüglich Umsatzsteuer.

<div data-embed="pricing"></div>

## Häufige Fragen

<details>
<summary>Kann ich Verify heute schon nutzen?</summary>

Nein. Verify ist geplant. Ein Prüfanbieter ist noch nicht gewählt. Der Code, der eine Prüfung startet, fehlt noch.

</details>

<details>
<summary>Was ist heute schon gebaut?</summary>

Der Empfang für Prüfmeldungen ist in Frappe vorhanden. Er weist eine Meldung mit ungültiger Signatur ab. Dieselbe Meldung verarbeitet er nie zweimal. Bis ein Anbieter gewählt ist, weist er jede Meldung ab.

</details>

<details>
<summary>Welcher Anbieter wird die Dokumente prüfen?</summary>

Das ist noch offen. Sobald ein Anbieter gewählt ist, nennen wir ihn auf dieser Seite.

</details>

<details>
<summary>Speichert {{PRODUCT_NAME}} Bilder meines Ausweises?</summary>

Der Entscheidungseintrag enthält keine Rohdaten von Dokument und Gesicht. Er hält nur das Ergebnis und seinen Nachweis fest.

</details>

<details>
<summary>Reicht ein Gesichtsabgleich, um ein Konto wiederherzustellen?</summary>

Nein. Ein Gesichtsabgleich allein reicht nicht. Die Wiederherstellung wird eine eigene Prüfung in [{{PRODUCT_NAME}} Strong Auth](product:strong-auth).

</details>
