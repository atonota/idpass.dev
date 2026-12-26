---
title: "{{PRODUCT_NAME}} Strong Auth"
summary: "Ein zweiter Schritt, Passkeys und Hardwareschlüssel für Administratoren. Dazu eine Anmeldung ohne Passwort und eine Kontowiederherstellung mit Wiederherstellungscodes."
slug: "strong-auth"
status: "published"
demo: true
---

## Was ist {{PRODUCT_NAME}} Strong Auth?

{{PRODUCT_NAME}} Strong Auth ist das Modul für eine stärkere Anmeldung mit zweitem Schritt, Passkeys und Hardwareschlüsseln für Administratorinnen und Administratoren. Dazu kommen eine Anmeldung ohne Passwort und eine Kontowiederherstellung mit Wiederherstellungscodes.

## Mehr Schutz, wo er zählt

Ein Passwort ist schnell verraten: abgefischt mit einer gefälschten E-Mail, wiederverwendet aus einem alten Datenleck, notiert auf einem Zettel unter der Tastatur. Wer nur das Passwort kennt, sollte trotzdem draußen bleiben.

{{PRODUCT_NAME}} Strong Auth ergänzt die Anmeldung deshalb um einen zweiten Schritt. Personen bestätigen ihre Anmeldung mit einem Passkey oder einem Code auf dem Telefon. Ein Passkey ist ein digitaler Schlüssel, der sicher auf Ihrem Gerät liegt und ein Passwort ersetzt.

Für Administratorinnen und Administratoren gelten strengere Regeln: Sie nutzen einen Passkey oder einen Hardwareschlüssel. Vor einer sensiblen Aktion fragt das System erneut nach dem zweiten Schritt, genau in dem Moment, in dem es darauf ankommt.

<div data-embed="capabilities"></div>

## Anmeldung ohne Passwort

Wer kein Passwort möchte, erhält einen Anmeldelink per E-Mail. Der Link gilt nur einmal. Nach dem Öffnen bestätigen Sie die Anmeldung noch einmal auf dem Bildschirm. Das System gibt allen dieselbe Antwort: „Prüfen Sie Ihr E-Mail-Postfach.“ So verrät das System nicht, ob zu einer Adresse ein Konto besteht. Mehr dazu in der Lösung [Anmeldung ohne Passwort](solution:passwordless-access).

## Wiederherstellung und Geräte

Mit Wiederherstellungscodes kommen Sie zurück in Ihr Konto.

Ein gespeichertes Gerät ist kein Identitätsnachweis. Entfernen Sie ein solches Gerät, enden alle Sitzungen, die darauf laufen. Bei der Abmeldung wählen Sie den Umfang: diese Sitzung, eine andere Sitzung oder alle Geräte.

<!-- demo -->

## Preise

Strong Auth ergänzt einen Plan von {{PRODUCT_NAME}}. Zweiter Schritt und Passkeys sind bereits im Plan Business enthalten. Das Modul legt Hardwareschlüssel, Wiederherstellung und Geräteverwaltung obendrauf. Alle Preise verstehen sich pro Monat in Euro zuzüglich Umsatzsteuer.

<div data-embed="pricing"></div>

<!-- /demo -->

## Häufige Fragen

<details>
<summary>Kann ich Strong Auth heute nutzen?</summary>

Der zweite Schritt gehört zum Anmeldeablauf. Authenticator-Apps, Passkeys und Wiederherstellungscodes sind bereit. Auch das Vergessen eines Geräts und die Abmeldung überall sind bereit.

</details>

<details>
<summary>Welche Verfahren gibt es für den zweiten Schritt?</summary>

Einen Passkey oder einen Code auf dem Telefon. Administratorinnen und Administratoren nutzen einen Passkey oder einen Hardwareschlüssel.

</details>

<details>
<summary>Was passiert, wenn ich mein Telefon verliere?</summary>

Mit Ihren Wiederherstellungscodes kommen Sie zurück in Ihr Konto. Danach vergessen Sie das verlorene Telefon und melden sich auf allen Geräten ab.

</details>

<details>
<summary>Ist der Anmeldelink per E-Mail sicher?</summary>

Der Link gilt nur einmal. Nachdem Sie den Link geöffnet haben, bestätigen Sie noch einmal auf dem Bildschirm. Und ein Link verknüpft nie zwei Konten.

</details>

<details>
<summary>Wie ist der Anmeldeablauf geschützt?</summary>

Der Ablauf nutzt PKCE. PKCE schützt den Anmeldecode davor, unterwegs abgefangen zu werden. Das Sitzungscookie bleibt für Skripte gesperrt und reist nur über verschlüsselte Verbindungen. Die Rücksprungadresse muss genau einer erlaubten Adresse entsprechen, Zeichen für Zeichen.

</details>
