---
title: "Sicherheit von {{PRODUCT_NAME}} in Fakten"
summary: "Wie {{PRODUCT_NAME}} Anmeldungen, Sitzungen und Sicherungen schützt, welche Dienstziele gelten und was fehlt: keine Zertifikate und kein externer Penetrationstest."
slug: "sicherheit-fakten"
status: "published"
---

Diese Seite nennt die Sicherheitsregeln im Code und die festgehaltenen Entscheidungen. Sie sagt auch, was fehlt.

Diese Fakten wurden am {{date:2026-12-26}} am öffentlichen Produkt-Repository [{{PRODUCT_REPO}}](ext:productRepo) geprüft. Zu jeder Aussage steht die Quelle.

## Anmeldung

- **PKCE ist Pflicht.** Implicit Flow und Password Grant sind aus. Quelle: [`tests/id-06.test.mjs`](ext:productFile/tests/id-06.test.mjs), [`tests/headless.test.mjs`](ext:productFile/tests/headless.test.mjs).
- **Die Rücksprungadresse muss genau passen.** Anwendungen lesen sie aus ihren eigenen Einstellungen, nie aus Nutzereingaben. Quelle: [`README.md`](ext:productFile/README.md#L13).
- **Fehlversuche bremsen.** Nach 5 falschen Passwörtern wartet das Konto 5 Minuten, höchstens 15 Minuten. Quelle: [`tests/id-11.test.mjs`](ext:productFile/tests/id-11.test.mjs).
- **Administratoren brauchen einen zweiten Schritt.** Sie geben ein Passwort und einen Code der Authenticator-App ein. Quelle: [`README.md`](ext:productFile/README.md#L934).
- **Die Admin-Konsole antwortet nur erlaubten Netzen.** Ohne diese Einstellung erreicht sie nur der Server selbst. Quelle: [`Dockerfile`](ext:productFile/Dockerfile).

## Sitzungen

- **Sitzungscookies der Server-SDKs** sind Secure, HttpOnly und SameSite=Lax. Quelle: [`sdk/go/login.go`](ext:productFile/sdk/go/login.go#L102).
- **Der Browser-Client speichert kein Passwort** im Zustand der Oberfläche. Quelle: [`README.md`](ext:productFile/README.md#L1).

## Sicherung und Wiederherstellung

- **Verschlüsselte Sicherungen lassen sich zurückspielen.** Das Werkzeug nimmt mit AES-256-GCM versiegelte Sicherungen an. Quelle: [`README.md`](ext:productFile/README.md#L1275).
- **Die tägliche Live-Sicherung** richtet laut Eigentümer das Hosting-Panel ein. Das Team hat diese Sicherung noch nicht gesehen. Quelle: Entscheidung IP-S01, [`ip-s01-yuk-ve-kurtarma-hedefi.md`](ext:productFile/docs/kararlar/ip-s01-yuk-ve-kurtarma-hedefi.md).

## Dienstziele

Die Entscheidung IP-S01 vom {{date:2026-12-25}} legt diese Ziele fest. Quelle: [`ip-s01-yuk-ve-kurtarma-hedefi.md`](ext:productFile/docs/kararlar/ip-s01-yuk-ve-kurtarma-hedefi.md).

| Ziel | Wert | Gemessen |
| --- | --- | --- |
| Verfügbarkeit pro Monat | mindestens 99,5 % | noch nicht |
| Wiederherstellungszeit | höchstens 4 Stunden | Datenbank in 3,1 Sekunden zurückgespielt, im Test |
| Datenverlust | höchstens 24 Stunden | noch nicht |

## Vorfälle und Meldungen

- **Eine Übung für Sicherheitsvorfälle** fand am {{date:2026-12-25}} in der Testumgebung statt. Quelle: Entscheidung IP-B63, [`ip-b63-olay-mudahalesi-provasi.md`](ext:productFile/docs/kararlar/ip-b63-olay-mudahalesi-provasi.md).
- **Schwachstellen** melden Sie über das vertrauliche Formular im [Trust Center](page:trust#report).

## Was fehlt

- **Kein Zertifikat und kein externer Prüfbericht.** Quelle: Entscheidung IP-E11, [`ip-e11-kurumsal-hizmet-taahhudu.md`](ext:productFile/docs/kararlar/ip-e11-kurumsal-hizmet-taahhudu.md).
- **Kein externer Penetrationstest.** Quelle: Entscheidung IP-E11, [`ip-e11-kurumsal-hizmet-taahhudu.md`](ext:productFile/docs/kararlar/ip-e11-kurumsal-hizmet-taahhudu.md).

## Weitere Faktenblätter

<ul class="link-list" role="list">
<li><a href="resource:facts-what-is">Was ist {{PRODUCT_NAME}}?</a></li>
<li><a href="resource:facts-features">Funktionen von {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-specifications">Technische Daten von {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-architecture">So ist {{PRODUCT_NAME}} aufgebaut</a></li>
<li><a href="resource:facts-comparison">{{PRODUCT_NAME}}, Auth0 und Okta im Vergleich</a></li>
<li><a href="resource:facts-faq">Fragen und Antworten zu {{PRODUCT_NAME}}</a></li>
<li><a href="resource:facts-releases">Versionshinweise zu {{PRODUCT_NAME}}</a></li>
</ul>
