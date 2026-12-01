---
title: "Anwendung per OIDC anbinden"
summary: "Wie Ihre Anwendung {{PRODUCT_NAME}} über OIDC anbindet: der Ablauf in klaren Schritten, die zwei Adressen, ein Beispiel für die Konfiguration und der ehrliche Stand von heute."
slug: "anwendung-per-oidc-anbinden"
status: "published"
---

## Was OIDC ist

OIDC (OpenID Connect) ist der offene Standard, mit dem Anwendungen eine Anmeldung prüfen. Im Kern ist er eine Arbeitsteilung. Ihre Anwendung speichert keine Passwörter. Sie überlässt die Anmeldung einem eigenen Dienst, hier {{PRODUCT_NAME}}, und erhält am Ende nur das Ergebnis.

Der Ablauf, Schritt für Schritt:

1. Ihre Anwendung schickt die Person zur Anmeldeseite.
2. Dort weist die Person nach, wer sie ist, zum Beispiel mit einem Passwort oder einem Google-Konto.
3. Die Anmeldeseite schickt die Person mit einem einmaligen Code zu Ihrer Anwendung zurück.
4. Der Server Ihrer Anwendung tauscht diesen Code gegen ein signiertes Token. Das Token sagt, wer die Person ist. Die Signatur wirkt wie ein Siegel: Sie zeigt, dass niemand das Token verändert hat.

Zwei Regeln bewachen diesen Weg:

- **PKCE schützt den Code.** PKCE ist ein Schutz gegen einen gestohlenen Anmeldecode. Wer den Code stiehlt, kann ihn allein nicht einlösen.
- **Die Rücksprungadresse muss genau passen.** Die Anmeldeseite schickt die Person nur an eine erlaubte Adresse zurück. Eine Adresse, die bloß ähnlich aussieht, reicht nicht.

## Der Weg einer Anmeldung

Das Bild folgt einer Anmeldung mit Google, von der Schaltfläche in Ihrer Anwendung bis zur Entscheidung in der Anwendungsschicht. Andere Plattformen nehmen denselben Weg.

<div data-embed="flow"></div>

## Die zwei Adressen

{{PRODUCT_NAME}} arbeitet mit zwei Adressen, und jede hat genau eine Aufgabe:

- `{{LOGIN_HOST}}` ist die Anmeldeseite. Hierhin schickt Ihre Anwendung die Person.
- `{{API_HOST}}` ist das API-Gateway, also die Adresse für Programme. Es hat noch keine öffentlichen Routen.

Beide Adressen kommen aus der Konfiguration und stehen nie fest im Code. So hat jede Umgebung ihre eigenen Adressen:

<div data-embed="environments"></div>

## Beispiel: den Aussteller aus der Konfiguration lesen

Ihre Anwendung liest die Adresse des Anbieters aus einer Umgebungsvariable. Diese Adresse heißt Aussteller (Issuer). Aus ihr baut die Anwendung die Discovery-Adresse. Das Discovery-Dokument ist so etwas wie das Inhaltsverzeichnis des Anbieters: Es nennt alle weiteren Adressen.

```js
const issuer = process.env.OIDC_ISSUER
if (!issuer) throw new Error('OIDC_ISSUER is not set')

const discoveryUrl = `${issuer.replace(/\/+$/, '')}/.well-known/openid-configuration`
const provider = await fetch(discoveryUrl).then((response) => response.json())
```

Die Umgebungsvariable sieht so aus:

```sh
OIDC_ISSUER=https://{{LOGIN_HOST}}/t/{{TENANT}}
```

Diese Adresse funktioniert noch nicht, denn die DNS-Einträge und die Live-Adressen fehlen noch. `{{TENANT}}` im Pfad ist der Name des Mandanten. Ein Mandant ist ein abgegrenzter Bereich mit eigenen Personen und Einstellungen.

## Was es gibt und was noch offen ist

Diese Teile sind geschrieben und haben die lokalen Tests bestanden:

- Die Liste der Anmeldeplattformen kommt aus Datendateien.
- Die Regel zur Kontoverknüpfung: Eine E-Mail-Adresse allein verknüpft keine Konten.
- Die Anwendungsschicht entscheidet über Aktionen.
- Der Anmeldelink per E-Mail gilt nur einmal.
- Der Anmeldeablauf hat einen zweiten Schritt.

Diese Punkte sind noch offen:

- DNS-Einträge und Live-Adressen.
- Echte Konten bei Plattformen wie Google.
- Öffentliche Routen am API-Gateway.
- Ein dokumentierter Weg, über den externe Anwendungen sich als Client registrieren.
- Anmeldeseiten mit eigener Gestaltung.

Keiner dieser Teile wurde bisher auf einem Live-Server geprüft.

## Repositorys und Arbeitsweise

Der Code liegt heute in einem Ordner des Plattform-Backends. Diesen Stand zeigen wir Ihnen auf Anfrage. Das eigene Repository [{{PRODUCT_REPO}}](ext:productRepo) ist angelegt, wartet aber noch auf seinen Inhalt. corecore liegt in [{{CORECORE_REPO}}](ext:corecoreRepo).

Die Arbeitsweise folgt einer festen Reihenfolge: Jede neue Funktion beginnt mit einem Test, erst danach entsteht der Code. Unser eigener Code steht unter der MIT-Lizenz.

Den Stand jeder Anforderung lesen Sie im Bericht zum [Entwicklungsstand](resource:development-status).
