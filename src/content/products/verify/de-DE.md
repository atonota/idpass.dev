---
title: "{{PRODUCT_NAME}} Verify"
summary: "Geplant: eine Identitätsprüfung mit Ausweisdokument und Gesichtsabgleich, bevor eine sensible Aktion startet. Das Ergebnis wird direkt in die Entscheidung über die Aktion einfließen."
slug: "verify"
status: "published"
demo: true
---

## Was ist {{PRODUCT_NAME}} Verify?

{{PRODUCT_NAME}} Verify ist ein geplantes Modul zur Identitätsprüfung mit Ausweisdokument und Gesichtsabgleich. Das Ergebnis soll direkt in die Entscheidung über eine sensible Aktion einfließen.

## Wissen, wer wirklich handelt

Freitagnachmittag, kurz vor Feierabend. Jemand will über ein Konto die Bankverbindung ändern, und die Anmeldung dazu war einwandfrei. Doch sitzt am anderen Ende wirklich die Kontoinhaberin? Oder jemand, der bloß ihr Passwort kennt?

Manche Aktionen brauchen mehr als eine Anmeldung. Ein neuer Kunde eröffnet ein Konto. Eine Person ändert eine Bankverbindung. Ein Händler beantragt ein höheres Limit. In solchen Momenten wollen Sie wissen, wer wirklich vor dem Bildschirm sitzt.

{{PRODUCT_NAME}} Verify wird diese Prüfung übernehmen. Ein externer Anbieter prüft dann das Ausweisdokument und gleicht das Gesicht ab. Die Anwendungsschicht von {{PRODUCT_NAME}} bewertet das Ergebnis mit ihren eigenen Regeln. Erst dann gibt sie die Aktion frei.

<div data-embed="capabilities"></div>

## So wird eine Prüfung ablaufen

1. Ihre Anwendung verlangt für eine Aktion eine Identitätsprüfung.
2. Die Person hält ihren Ausweis in die Kamera und zeigt ihr Gesicht.
3. Der Prüfanbieter sendet sein Ergebnis als signierte Meldung.
4. {{PRODUCT_NAME}} prüft die Signatur und verarbeitet jede Meldung nur ein einziges Mal.
5. Die Entscheidung über die Aktion nutzt das Ergebnis als Nachweis.

Startet die Kamera nicht, wechselt die Person auf ihr Telefon oder wählt einen anderen erlaubten Weg. Niemand bleibt vor einer schwarzen Kameravorschau hängen.

## Datenschutz von Anfang an

Rohdaten von Dokument und Gesicht landen nie im Entscheidungseintrag. Dort stehen nur das Ergebnis und sein Nachweis. Die Daten der Plattform liegen in Rechenzentren in Deutschland (EU). Die Daten des Prüfanbieters bleiben davon getrennt. Deren Region steht fest, sobald ein Anbieter gewählt ist.

<!-- demo -->

## Preise

Verify ergänzt einen Plan von {{PRODUCT_NAME}}. Alle Preise verstehen sich pro Monat in Euro zuzüglich Umsatzsteuer.

<div data-embed="pricing"></div>

<!-- /demo -->

## Häufige Fragen

<details>
<summary>Kann ich Verify heute schon nutzen?</summary>

Nein. Verify ist geplant. Ein Prüfanbieter ist noch nicht gewählt, und der Code, der eine Prüfung startet, fehlt noch.

</details>

<details>
<summary>Was ist heute schon gebaut?</summary>

Der Empfang für Prüfmeldungen steht bereits in der Anwendungsschicht. Er weist jede Meldung mit ungültiger Signatur ab und verarbeitet dieselbe Meldung nie zweimal. Solange kein Anbieter gewählt ist, weist er jede Meldung ab.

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

Nein. Ein Gesichtsabgleich allein reicht nicht. Die Wiederherstellung erhält eine eigene Prüfung in [{{PRODUCT_NAME}} Strong Auth](product:strong-auth).

</details>
