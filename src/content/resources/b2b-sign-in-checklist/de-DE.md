---
title: "Checkliste: Anmeldung für B2B-SaaS"
summary: "Zwölf Prüfpunkte für den Moment, in dem der erste Geschäftskunde anklopft: Konten, Firmenanmeldung, Berechtigung und Schutz, knapp formuliert und zum Abhaken."
slug: "checkliste-anmeldung-fuer-b2b-saas"
status: "published"
demo: true
---

## Warum eine Checkliste

Ein Privatkunde will vor allem schnell hinein. Ein Geschäftskunde kommt mit einem Fragenkatalog. Er will seine eigene Firmenanmeldung mitbringen, Rollen selbst verteilen und bei der nächsten Prüfung Belege auf den Tisch legen. In Gesprächen mit 42 SaaS-Teams sind uns immer wieder dieselben Lücken begegnet. Oft fielen sie erst auf, als der erste große Vertrag schon unterschrieben war. Diese Liste sammelt sie, damit Sie sie vorher schließen.

## Konten und Plattformen

1. **Verknüpfen Sie Konten nie über die E-Mail-Adresse allein.** Sonst kann eine fremde Person, die die Adresse zuerst registriert, ein Konto übernehmen. Eine gleiche Adresse ist eben kein Ausweis. Die Hintergründe erklärt der Leitfaden [Warum eine E-Mail-Adresse allein keine Konten verknüpft](resource:email-linking).
2. **Lassen Sie nur Plattformen zu, die eine bestätigte E-Mail-Adresse melden.** Aus genau diesem Grund bleiben Facebook und X bei {{PRODUCT_NAME}} vorerst ausgeschaltet.
3. **Pflegen Sie die Plattformliste als Daten, nicht als Code.** Eine neue Plattform sollte eine neue Datei brauchen, keinen Umbau.

## Organisationen und Firmenanmeldung

4. **Lassen Sie jede Kundenorganisation ihre Firmenanmeldung vorschreiben.** Dann kann sich niemand aus der Belegschaft mit einem privaten Konto anmelden.
5. **Prüfen Sie, ob eine Domain wirklich zur Organisation gehört.** Ein öffentlicher E-Mail-Dienst ist keine Firmendomain, so seriös die Adresse auch klingen mag.
6. **Führen Sie „angemeldet, Mitgliedschaft ausstehend“ als eigenen Zustand.** So öffnet sich keine Tür, bevor die Mitgliedschaft feststeht.

## Berechtigung

7. **Trennen Sie Anmeldung und Berechtigung.** Die Anmeldung klärt, wer jemand ist. Ob diese Person handeln darf, ist eine zweite Frage.
8. **Prüfen Sie jede geschützte Anfrage auf dem Server neu.** Eine Rolle im Token ist eine Momentaufnahme. Verlassen Sie sich nicht auf eine alte.
9. **Lassen Sie eine fehlende Regel nie eine Aktion öffnen.** Wo keine Regel steht, muss die Aktion stoppen, statt durchzurutschen.

## Anmeldeverfahren und Schutz

10. **Nutzen Sie PKCE und exakte Rücksprungadressen.** Eine Adresse, die nur ähnlich aussieht, darf nicht reichen.
11. **Geben Sie allen dieselbe Antwort, wenn jemand einen Anmeldelink anfordert.** Der Satz „Prüfen Sie Ihr E-Mail-Postfach.“ verrät nicht, ob ein Konto existiert. Genau darin liegt seine Aufgabe.
12. **Verlangen Sie für Administratorinnen und Administratoren einen Passkey oder Hardwareschlüssel.** Planen Sie die Kontowiederherstellung als eigene Prüfung. Wer sie kapert, braucht kein Passwort mehr.

## Wie {{PRODUCT_NAME}} hilft

{{PRODUCT_NAME}} bündelt diese Punkte in einer gemeinsamen Anmeldung, damit nicht jedes Team sie neu erfinden muss. Zur Ehrlichkeit gehört: Das Produkt ist noch nicht in Betrieb. Einige Regeln sind gebaut und lokal getestet, andere sind geplant. Wo jede Funktion steht, zeigt die [Produktseite](product:idp-pass). Wie SaaS-Anbieter das Produkt einsetzen können, lesen Sie unter [Lösungen für SaaS-Anbieter](solution:saas-providers).
