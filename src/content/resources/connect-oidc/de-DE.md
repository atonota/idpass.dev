---
title: "Anwendung per OIDC anbinden"
summary: "Verbinden Sie eine registrierte Testanwendung mit {{PRODUCT_NAME}}. Testen Sie die Anmeldung und prüfen Sie, ob die alte Sitzung nach der Abmeldung noch Zugriff gewährt."
slug: "anwendung-per-oidc-anbinden"
status: "published"
---

## Was Sie für den Test brauchen

Mit OpenID Connect (OIDC) prüft Ihre Anwendung eine Anmeldung über einen Identitätsanbieter. Ihre Anwendung muss das Passwort der Person nicht abfragen.

Für diesen Test brauchen Sie keine Zahlungskarte. **Sie brauchen ein Testkonto und eine bereits registrierte Testanwendung.** OIDC bezeichnet die Anwendung als Client. Ob Kunden ihre Anwendung ohne Unterstützung selbst registrieren können, haben wir noch nicht geprüft.

Halten Sie diese Angaben bereit.

- Die registrierte Client-Kennung (`client_id`).
- Die Rücksprungadresse nach der Anmeldung (`redirect_uri`).
- Die registrierte Rücksprungadresse nach der Abmeldung, falls Sie diese nutzen (`post_logout_redirect_uri`).

Jede Rücksprungadresse muss mit dem registrierten Wert genau übereinstimmen. Ohne diese Angaben können Sie zunächst das Konfigurationsdokument des Anbieters prüfen.

## Anbieter prüfen

Tragen Sie die Adresse des Anbieters als `issuer` in die OIDC-Konfiguration Ihrer Anwendung ein.

```sh
OIDC_ISSUER=https://{{LOGIN_HOST}}/realms/{{TENANT}}
```

Das Konfigurationsdokument ist unter dieser Adresse erreichbar.

```text
https://{{LOGIN_HOST}}/realms/{{TENANT}}/.well-known/openid-configuration
```

Der Wert `issuer` im Dokument muss genau Ihrer Einstellung entsprechen. Ihre OIDC-Bibliothek kann die Adressen für die Anmeldung und Abmeldung aus dem Dokument lesen. Ein abrufbares Dokument bestätigt noch keine Registrierung Ihrer Anwendung.

<div data-embed="environments"></div>

## Anmeldung testen

1. Wählen Sie in der OIDC-Bibliothek den Ablauf mit Autorisierungscode.
2. Aktivieren Sie PKCE mit `S256` zum Schutz des Codes.
3. Verwenden Sie den Geltungsbereich `openid` und die registrierte Rücksprungadresse.
4. Starten Sie die Anmeldung in Ihrer Anwendung.
5. Melden Sie sich beim Anbieter mit Ihrem Testkonto an.
6. Prüfen Sie nach der Rückkehr, ob das richtige Testkonto erscheint.
7. Öffnen Sie eine Seite, die eine Anmeldung voraussetzt.

Die Bibliothek muss die Antwort der ursprünglichen Anfrage zuordnen und das ID-Token prüfen. Schlägt eine Prüfung fehl, darf die Anwendung keine Sitzung eröffnen.

## So funktioniert die Anmeldung

Die Abbildung zeigt die Anmeldung über Google als Beispiel. Verwenden Sie eine Methode, die für Ihr Testkonto aktiviert ist.

<div data-embed="flow"></div>

## Abmeldung und verweigerten Zugriff testen

1. Starten Sie die Abmeldung in Ihrer Anwendung.
2. Prüfen Sie, ob die Anwendung ihre eigene Sitzung beendet.
3. Beenden Sie über die OIDC-Bibliothek auch die Sitzung beim Anbieter.
4. Laden Sie die geschützte Seite ohne erneute Anmeldung neu.

Die Anwendung muss eine neue Anmeldung verlangen oder den Zugriff verweigern. Die alte Sitzung darf keine privaten Daten mehr anzeigen. Die Zurück-Schaltfläche des Browsers allein genügt für diese Prüfung nicht.

## Was Sie heute prüfen können

Das Konfigurationsdokument ist auf dem Server erreichbar. Das Repository [{{PRODUCT_REPO}}](ext:productRepo) enthält den Quellcode und die Tests. Den gesamten Ablauf von der Registrierung bis zur Abmeldung haben wir mit einem neuen Kunden noch nicht geprüft.

Notieren Sie die Version, den getesteten Schritt und das Ergebnis. Geben Sie keine Passwörter, Autorisierungscodes, Sitzungscookies oder Tokens weiter.
