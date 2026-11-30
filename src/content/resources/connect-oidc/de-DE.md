---
title: "Anwendung per OIDC anbinden"
summary: "So bindet Ihre Anwendung {{PRODUCT_NAME}} über OIDC an. Der Leitfaden erklärt den Ablauf in einfachen Worten, die zwei Adressen und den heutigen Stand."
slug: "anwendung-per-oidc-anbinden"
status: "published"
---

## Was OIDC ist

OIDC (OpenID Connect) ist der offene Standard, mit dem Anwendungen eine Anmeldung prüfen. Ihre Anwendung speichert dabei keine Passwörter. Sie überlässt die Anmeldung einem eigenen Dienst, hier {{PRODUCT_NAME}}.

Der Ablauf in einfachen Worten:

1. Ihre Anwendung schickt die Person zur Anmeldeseite.
2. Die Person weist dort nach, wer sie ist. Zum Beispiel mit einem Passwort oder einem Google-Konto.
3. Die Anmeldeseite schickt die Person mit einem einmaligen Code zu Ihrer Anwendung zurück.
4. Der Server Ihrer Anwendung tauscht diesen Code gegen ein signiertes Token. Das Token sagt, wer die Person ist. Die Signatur zeigt, dass niemand das Token verändert hat.

Zwei Regeln schützen diesen Weg:

- **PKCE schützt den Code.** PKCE ist ein Schutz gegen einen gestohlenen Anmeldecode. Wer den Code stiehlt, kann ihn allein nicht verwenden.
- **Die Rücksprungadresse muss genau passen.** Die Anmeldeseite schickt die Person nur an eine erlaubte Adresse zurück. Eine ähnliche Adresse reicht nicht.

## Der Weg einer Anmeldung

Das Bild zeigt den Weg am Beispiel einer Anmeldung mit Google. Andere Plattformen folgen demselben Weg.

<div data-embed="flow"></div>

## Die zwei Adressen

{{PRODUCT_NAME}} nutzt zwei Adressen:

- `{{LOGIN_HOST}}` ist die Anmeldeseite. Hierhin schickt Ihre Anwendung die Person.
- `{{API_HOST}}` ist das Programm-Gateway, also die Adresse für Programme. Es hat noch keine öffentlichen Routen.

Beide Adressen kommen aus der Konfiguration. Sie stehen nie fest im Code. Jede Umgebung hat eigene Adressen:

<div data-embed="environments"></div>

Die Leitfaden-Website zeigt teilweise ältere Adressbeispiele. Maßgeblich ist immer die Konfiguration.

## Beispiel: den Aussteller aus der Konfiguration lesen

Ihre Anwendung liest die Adresse des Anbieters aus einer Umgebungsvariable. Diese Adresse heißt Aussteller (Issuer). Daraus baut die Anwendung die Discovery-Adresse. Das Discovery-Dokument nennt alle weiteren Adressen des Anbieters.

```js
const issuer = process.env.OIDC_ISSUER
if (!issuer) throw new Error('OIDC_ISSUER is not set')

const discoveryUrl = `${issuer.replace(/\/+$/, '')}/.well-known/openid-configuration`
const provider = await fetch(discoveryUrl).then((response) => response.json())
```

Die Umgebungsvariable sieht so aus:

```sh
OIDC_ISSUER=https://{{LOGIN_HOST}}/realms/{{REALM}}
```

Diese Adresse funktioniert noch nicht. Die DNS-Einträge und die Live-Adressen fehlen noch. `{{REALM}}` im Pfad ist der Name des Realms. Ein Realm ist in Keycloak eine Gruppe von Personen und Einstellungen.

## Was es gibt und was noch offen ist

Diese Teile sind geschrieben und haben die lokalen Tests bestanden:

- Die Liste der Anmeldeplattformen kommt aus Datendateien.
- Die Regel zur Kontoverknüpfung: Eine E-Mail-Adresse allein verknüpft keine Konten.
- Der Frappe-Teil entscheidet über Aktionen.
- Der Anmeldelink per E-Mail gilt nur einmal.
- Der Anmeldeablauf hat einen zweiten Schritt.

Diese Punkte sind noch offen:

- DNS-Einträge und Live-Adressen.
- Echte Konten bei Plattformen wie Google.
- Öffentliche Routen am Programm-Gateway.
- Ein dokumentierter Weg, über den externe Anwendungen sich als Client registrieren.
- Anmeldeseiten mit Keycloakify.

Keiner dieser Teile wurde auf einem Live-Server geprüft.

## Repositorys und Arbeitsweise

Der Code liegt heute im Ordner `identity` von [{{CURRENT_REPO}}](ext:currentRepo). Das eigene Repository [{{PRODUCT_REPO}}](ext:productRepo) ist angelegt und noch leer. corecore liegt in [{{CORECORE_REPO}}](ext:corecoreRepo).

Jede neue Funktion beginnt mit einem Test. Erst danach entsteht der Code. Der eigene Code steht unter der MIT-Lizenz.

Den Stand jeder Anforderung lesen Sie im Bericht zum [Entwicklungsstand](resource:development-status).
