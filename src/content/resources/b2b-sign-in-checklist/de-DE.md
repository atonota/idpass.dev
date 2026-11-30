---
title: "Checkliste: Anmeldung für B2B-SaaS"
summary: "Zwölf Punkte, die Sie prüfen sollten, bevor Geschäftskunden sich in Ihrer SaaS-Anwendung anmelden."
slug: "checkliste-anmeldung-fuer-b2b-saas"
status: "published"
demo: true
---

## Warum eine Checkliste

Geschäftskunden stellen andere Fragen als Privatkunden. Sie wollen ihre eigene Firmenanmeldung nutzen. Sie wollen Rollen selbst steuern. Und sie wollen bei einer Prüfung Nachweise vorlegen. In Gesprächen mit 42 SaaS-Teams haben wir immer wieder dieselben Lücken gesehen. Diese Liste fasst sie zusammen.

## Konten und Plattformen

1. **Verknüpfen Sie Konten nie über die E-Mail-Adresse allein.** Sonst kann eine fremde Person ein Konto übernehmen. Mehr dazu im Leitfaden [Warum eine E-Mail-Adresse allein keine Konten verknüpft](resource:email-linking).
2. **Lassen Sie nur Plattformen zu, die eine bestätigte E-Mail-Adresse melden.** {{PRODUCT_NAME}} lässt Facebook und X deshalb vorerst ausgeschaltet.
3. **Pflegen Sie die Plattformliste als Daten, nicht als Code.** Eine neue Plattform sollte nur eine neue Datei brauchen.

## Organisationen und Firmenanmeldung

4. **Lassen Sie jede Kundenorganisation ihre Firmenanmeldung vorschreiben.** Dann können sich Beschäftigte nicht mit einem privaten Konto anmelden.
5. **Prüfen Sie, ob eine Domain wirklich zur Organisation gehört.** Öffentliche E-Mail-Dienste sind keine Firmendomain.
6. **Führen Sie „angemeldet, Mitgliedschaft ausstehend“ als eigenen Zustand.** So entsteht kein Zugriff, bevor die Mitgliedschaft feststeht.

## Berechtigung

7. **Trennen Sie Anmeldung und Berechtigung.** Eine Anmeldung allein erlaubt noch keine Aktion.
8. **Prüfen Sie jede geschützte Anfrage auf dem Server neu.** Verlassen Sie sich nicht auf eine alte Rolle im Token.
9. **Lassen Sie eine fehlende Regel nie eine Aktion öffnen.** Eine leere Regel muss die Aktion stoppen.

## Anmeldeverfahren und Schutz

10. **Nutzen Sie PKCE und exakte Rücksprungadressen.** Eine nur ähnliche Adresse darf nicht reichen.
11. **Geben Sie allen dieselbe Antwort auf eine Anfrage nach einem Anmeldelink.** Die Antwort „Prüfen Sie Ihr E-Mail-Postfach.“ verrät nicht, ob ein Konto besteht.
12. **Verlangen Sie für Administratorinnen und Administratoren einen Passkey oder Hardwareschlüssel.** Planen Sie die Kontowiederherstellung als eigene Prüfung.

## Wie {{PRODUCT_NAME}} hilft

{{PRODUCT_NAME}} bündelt diese Punkte in einer gemeinsamen Anmeldung. Das Produkt ist noch nicht in Betrieb. Einige Regeln sind gebaut und lokal getestet. Andere sind geplant. Den Stand jeder Funktion sehen Sie auf der [Produktseite](product:idp-pass). Wie SaaS-Anbieter das Produkt einsetzen können, lesen Sie unter [Lösungen für SaaS-Anbieter](solution:saas-providers).
