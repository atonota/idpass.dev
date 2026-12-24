---
title: "{{PRODUCT_NAME}} Strong Auth"
summary: "Ein zweiter Schritt, Passkeys und Hardwareschlüssel für Administratoren. Dazu eine Anmeldung ohne Passwort und eine Kontowiederherstellung mit eigener Prüfung."
slug: "strong-auth"
status: "published"
demo: true
---

## Was ist {{PRODUCT_NAME}} Strong Auth?

{{PRODUCT_NAME}} Strong Auth ist das Modul für eine stärkere Anmeldung mit zweitem Schritt, Passkeys und Hardwareschlüsseln für Administratorinnen und Administratoren. Dazu kommen eine Anmeldung ohne Passwort und eine Kontowiederherstellung mit eigener Prüfung.

## Mehr Schutz, wo er zählt

Ein Passwort ist schnell verraten: abgefischt mit einer gefälschten E-Mail, wiederverwendet aus einem alten Datenleck, notiert auf einem Zettel unter der Tastatur. Wer nur das Passwort kennt, sollte trotzdem draußen bleiben.

{{PRODUCT_NAME}} Strong Auth ergänzt die Anmeldung deshalb um einen zweiten Schritt. Personen bestätigen ihre Anmeldung mit einem Passkey oder einem Code auf dem Telefon. Ein Passkey ist ein digitaler Schlüssel, der sicher auf Ihrem Gerät liegt und ein Passwort ersetzt.

Für Administratorinnen und Administratoren gelten strengere Regeln: Sie nutzen einen Passkey oder einen Hardwareschlüssel. Vor einer sensiblen Aktion fragt das System erneut nach dem zweiten Schritt, genau in dem Moment, in dem es darauf ankommt.

<div data-embed="capabilities"></div>

## Anmeldung ohne Passwort

Wer kein Passwort möchte, erhält einen Anmeldelink per E-Mail. Der Link gilt nur einmal. Geplant ist außerdem eine einheitliche Antwort für alle: „Prüfen Sie Ihr E-Mail-Postfach.“ So verrät das System nicht, ob zu einer Adresse ein Konto besteht. Mehr dazu in der Lösung [Anmeldung ohne Passwort](solution:passwordless-access).

## Wiederherstellung und Geräte

Die Kontowiederherstellung erhält eine eigene Prüfung. Der Zugriff auf das E-Mail-Postfach allein stellt kein Konto wieder her, ein Gesichtsabgleich allein ebenso wenig. Wer ein Konto zurückholen will, muss mehr vorweisen als einen einzigen Beleg.

Ein gespeichertes Gerät ist kein Identitätsnachweis. Entfernen Sie ein solches Gerät, enden alle Sitzungen, die darauf laufen. Bei der Abmeldung wählen Sie den Umfang: diese Sitzung, eine andere Sitzung oder alle Geräte. Diese Abläufe sind noch geplant.

## Preise

Strong Auth ergänzt einen Plan von {{PRODUCT_NAME}}. Zweiter Schritt und Passkeys sind bereits im Plan Business enthalten. Das Modul legt Hardwareschlüssel, Wiederherstellung und Geräteverwaltung obendrauf. Alle Preise verstehen sich pro Monat in Euro zuzüglich Umsatzsteuer.

<div data-embed="pricing"></div>

## Häufige Fragen

<details>
<summary>Kann ich Strong Auth heute schon nutzen?</summary>

Der zweite Schritt gehört zum Anmeldeablauf. Authenticator-Apps, Passkeys und Wiederherstellungscodes sind bereit. Auch das Vergessen eines Geräts und die Abmeldung überall sind bereit. Der kostenpflichtige Verkauf hat noch nicht begonnen.

</details>

<details>
<summary>Welche Verfahren gibt es für den zweiten Schritt?</summary>

Einen Passkey oder einen Code auf dem Telefon. Administratorinnen und Administratoren nutzen einen Passkey oder einen Hardwareschlüssel.

</details>

<details>
<summary>Was passiert, wenn ich mein Telefon verliere?</summary>

Dann beginnt eine eigene Prüfung zur Wiederherstellung. Der Zugriff auf Ihr E-Mail-Postfach allein reicht dafür nicht. Diese Prüfung ist noch geplant.

</details>

<details>
<summary>Ist der Anmeldelink per E-Mail sicher?</summary>

Der Link gilt nur einmal. Geplant ist eine zusätzliche Bestätigung auf dem Bildschirm, nachdem Sie den Link geöffnet haben. Und ein Link verknüpft nie zwei Konten.

</details>

<details>
<summary>Wie ist der Anmeldeablauf geschützt?</summary>

Der Ablauf nutzt PKCE. PKCE schützt den Anmeldecode davor, unterwegs abgefangen zu werden. Das Sitzungscookie bleibt für Skripte gesperrt und reist nur über verschlüsselte Verbindungen. Die Rücksprungadresse muss genau einer erlaubten Adresse entsprechen, Zeichen für Zeichen.

</details>
