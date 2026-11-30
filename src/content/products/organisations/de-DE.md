---
title: "{{PRODUCT_NAME}} Organisations"
summary: "Mitgliedschaften, Rollen und Firmenanmeldung für jede Kundenorganisation. Nach der Anmeldung entscheidet das Modul über jede einzelne Aktion."
slug: "organisations"
status: "published"
demo: true
---

## Anmeldung ist keine Berechtigung

Eine Person hat sich angemeldet. Darf sie jetzt eine Bestellung aufgeben, jemanden einladen oder eine Rechnung freigeben? Viele Anwendungen lesen die Antwort aus einer Rolle im Anmeldetoken. Diese Rolle kann längst veraltet sein.

{{PRODUCT_NAME}} Organisations beantwortet die Frage bei jeder Aktion neu. Der Frappe-Teil des Produkts kennt die Mitgliedschaft einer Person in jeder Organisation und ihre Rolle dort. Fehlt die Mitgliedschaft, bleibt die Aktion geschlossen.

<div data-embed="capabilities"></div>

## So entscheidet das Modul

Für jede Aktion stellt das Modul drei Fragen:

1. Gilt diese Prüfung für diese Aktion?
2. Wenn ja, ist sie verpflichtend?
3. Was sagt der aktuelle Nachweis?

Den Nachweis sammelt der Server aus seinen eigenen Einträgen. Rollen und Nachweise aus dem Browser liest er nicht. Ein Nachweis ohne Ablaufzeit gilt nicht. Ist eine Regel noch leer, lautet das Ergebnis „Konfiguration erforderlich“. Frappe legt dann eine Aufgabe für die Rolle „System Manager“ an.

Die Grundidee erklärt der Beitrag [Anmeldung ist keine Berechtigung](resource:signing-in-not-permission).

## Firmenanmeldung pro Organisation

Ihre Kunden können für ihre Organisation die eigene Firmenanmeldung vorschreiben. Ihre Beschäftigten melden sich dann nicht mit einem privaten Konto an. Der Firmenanbieter muss bestätigen, dass eine E-Mail-Adresse geprüft ist. Fehlt diese Regel, braucht er einen freigegebenen Ausnahmeeintrag. Eine Person beantragt den Eintrag, eine zweite Person gibt ihn frei. Mehr dazu in der Lösung [Verpflichtende Firmenanmeldung](solution:company-enforced-sign-in).

## Preise

Organisations ergänzt einen Plan von {{PRODUCT_NAME}}. Alle Preise verstehen sich pro Monat in Euro zuzüglich Umsatzsteuer.

<div data-embed="pricing"></div>

## Häufige Fragen

<details>
<summary>Kann ich Organisations heute schon nutzen?</summary>

Noch nicht. {{PRODUCT_NAME}} ist noch nicht in Betrieb. Die Entscheidung über Aktionen ist an Frappe angebunden und hat die lokalen Tests bestanden. Im Live-Betrieb wurde sie noch nicht geprüft.

</details>

<details>
<summary>Was passiert, wenn eine Mitgliedschaft noch fehlt?</summary>

Das Modul hält diesen Zustand getrennt fest. Ein Beispiel: Die Firmenanmeldung ist abgeschlossen, aber die Mitgliedschaft ist noch nicht eingetroffen. Dann lautet das Ergebnis „Dienstergebnis ausstehend“. Bis dahin bleibt die Aktion geschlossen.

</details>

<details>
<summary>Kann ein begrenztes Recht doppelt vergeben werden?</summary>

Nein. Ein begrenztes Recht wird nur einmal verbraucht. Zwei gleichzeitige Anfragen können zum Beispiel den letzten freien Lizenzplatz nicht zweimal belegen.

</details>

<details>
<summary>Was geschieht, wenn sich eine Regel während einer Aktion ändert?</summary>

Dann wird ein älteres Ergebnis „bereit“ ungültig. Das Modul prüft die Aktion mit der neuen Regel erneut.

</details>

<details>
<summary>Prüft das Modul, ob eine Domain zur Organisation gehört?</summary>

Diese DNS-Prüfung ist geplant. Der Code dafür ist noch nicht geschrieben. Bis dahin verlangt ein Ausnahmeeintrag einen Nachweis. Öffentliche E-Mail-Dienste werden nie als Firmendomain akzeptiert.

</details>
