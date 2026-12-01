---
title: "{{PRODUCT_NAME}} Organisations"
summary: "Mitgliedschaften, Rollen und Firmenanmeldung für jede Kundenorganisation. Nach der Anmeldung entscheidet das Modul über jede einzelne Aktion, und zwar jedes Mal neu."
slug: "organisations"
status: "published"
demo: true
---

## Was ist {{PRODUCT_NAME}} Organisations?

{{PRODUCT_NAME}} Organisations ist das Modul für Mitgliedschaften, Rollen und Firmenanmeldung in Kundenorganisationen. Nach der Anmeldung entscheidet es über jede einzelne Aktion.

## Anmeldung ist keine Berechtigung

Dienstag, kurz nach neun. Eine Mitarbeiterin hat sich angemeldet, das Dashboard ist offen, der Kaffee dampft noch. Darf sie jetzt eine Bestellung aufgeben? Eine Kollegin einladen? Eine Rechnung über einen fünfstelligen Betrag freigeben?

Viele Anwendungen lesen die Antwort aus einer Rolle im Anmeldetoken. Nur wurde diese Rolle beim Anmelden ausgestellt und kann längst veraltet sein, etwa weil die Person seit gestern in einer anderen Abteilung arbeitet.

{{PRODUCT_NAME}} Organisations stellt die Frage bei jeder Aktion neu. Die Anwendungsschicht des Produkts kennt die Mitgliedschaft einer Person in jeder Organisation und ihre Rolle dort. Fehlt die Mitgliedschaft, bleibt die Aktion geschlossen. Es zählt also nicht ein alter Stempel im Token, sondern der Stand im Moment der Aktion.

<div data-embed="capabilities"></div>

## So entscheidet das Modul

Vor jeder Aktion stellt das Modul drei Fragen, immer in derselben Reihenfolge:

1. Gilt diese Prüfung für diese Aktion?
2. Wenn ja: Ist sie verpflichtend?
3. Was sagt der aktuelle Nachweis?

Den Nachweis sammelt der Server aus seinen eigenen Einträgen. Rollen und Nachweise, die der Browser mitschickt, liest er gar nicht erst. Ein Nachweis ohne Ablaufzeit zählt nicht. Ist eine Regel noch leer, lautet das Ergebnis „Konfiguration erforderlich“. Die Anwendungsschicht legt dann eine Aufgabe für die Administratorrolle an. Eine Lücke in den Regeln wird so zur Aufgabe auf einem Schreibtisch statt zur offenen Tür.

Die Grundidee erklärt der Beitrag [Anmeldung ist keine Berechtigung](resource:signing-in-not-permission).

## Firmenanmeldung pro Organisation

Ihre Kunden können für ihre Organisation die eigene Firmenanmeldung vorschreiben. Deren Beschäftigte melden sich dann nicht mehr mit einem privaten Konto an. Der Firmenanbieter muss bestätigen, dass eine E-Mail-Adresse geprüft ist. Fehlt diese Regel, braucht er einen freigegebenen Ausnahmeeintrag. Dabei gilt das Vier-Augen-Prinzip: Eine Person beantragt den Eintrag, eine zweite gibt ihn frei. Mehr dazu in der Lösung [Verpflichtende Firmenanmeldung](solution:company-enforced-sign-in).

## Preise

Organisations ergänzt einen Plan von {{PRODUCT_NAME}}. Alle Preise verstehen sich pro Monat in Euro zuzüglich Umsatzsteuer.

<div data-embed="pricing"></div>

## Häufige Fragen

<details>
<summary>Kann ich Organisations heute schon nutzen?</summary>

Noch nicht. {{PRODUCT_NAME}} ist noch nicht in Betrieb. Die Entscheidung über Aktionen ist bereits an die Anwendungsschicht angebunden und hat die lokalen Tests bestanden. Im Live-Betrieb musste sie sich noch nicht bewähren.

</details>

<details>
<summary>Was passiert, wenn eine Mitgliedschaft noch fehlt?</summary>

Das Modul hält diesen Zwischenstand eigens fest. Ein Beispiel: Die Firmenanmeldung ist abgeschlossen, die Mitgliedschaft aber noch nicht eingetroffen. Dann lautet das Ergebnis „Dienstergebnis ausstehend“. Bis die Mitgliedschaft da ist, bleibt die Aktion geschlossen.

</details>

<details>
<summary>Kann ein begrenztes Recht doppelt vergeben werden?</summary>

Nein. Ein begrenztes Recht wird genau einmal verbraucht. Treffen zwei Anfragen gleichzeitig ein, kann zum Beispiel nur eine von ihnen den letzten freien Lizenzplatz belegen.

</details>

<details>
<summary>Was geschieht, wenn sich eine Regel während einer Aktion ändert?</summary>

Dann verliert ein älteres Ergebnis „bereit“ seine Gültigkeit. Das Modul prüft die Aktion mit der neuen Regel noch einmal.

</details>

<details>
<summary>Prüft das Modul, ob eine Domain zur Organisation gehört?</summary>

Diese DNS-Prüfung ist geplant, ihr Code ist noch nicht geschrieben. Bis dahin verlangt ein Ausnahmeeintrag einen Nachweis. Domains öffentlicher E-Mail-Dienste akzeptiert das Modul nie als Firmendomain.

</details>
