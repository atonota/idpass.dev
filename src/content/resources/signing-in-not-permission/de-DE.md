---
title: "Anmeldung ist keine Berechtigung"
summary: "Wer eine Person ist und was sie tun darf, sind zwei verschiedene Fragen. Dieser Leitfaden zeigt, wer sie bei {{PRODUCT_NAME}} beantwortet und warum eine Anmeldung allein keine Tür öffnet."
slug: "anmeldung-ist-keine-berechtigung"
status: "published"
---

## Zwei getrennte Fragen

Jede Anwendung muss zwei Fragen beantworten. Die erste lautet: Wer ist diese Person? Die zweite: Darf diese Person diese Aktion jetzt ausführen? Viele Systeme werfen beide Fragen in einen Topf. Dann wird aus einer Anmeldung schnell ein Generalschlüssel, der jede Tür öffnet.

{{PRODUCT_NAME}} hält die Fragen auseinander. Keycloak beantwortet die erste, der Frappe-Teil des Produkts die zweite. Keycloak ist ein quelloffener Anmeldeserver. Frappe ist das Anwendungsgerüst der Plattform.

## Wer was übernimmt

| Aufgabe | Zuständig |
| --- | --- |
| Anmeldung, Anmeldeverfahren und Sitzungen | Keycloak |
| Anmeldung über Plattformen wie Google | Keycloak |
| Mitgliedschaft und Rolle | Frappe |
| Entscheidung über eine Aktion | Frappe |
| Protokoll der Versuche und Entscheidungen | Frappe |

## Beispiele aus dem Alltag

- Eine Person ist angemeldet, aber nicht Mitglied der Organisation. Eine Bestellung kann sie dort nicht aufgeben.
- Ein Gast darf ein offenes Formular absenden. Eine Testphase starten darf dagegen nur ein bestätigtes Konto.
- Die Firmenanmeldung ist abgeschlossen, die Mitgliedschaft aber noch nicht gemeldet. Frappe führt diesen Zwischenzustand als „Ergebnis des Dienstes wird erwartet“.
- Ein begrenztes Recht wird nur einmal verbraucht. Der letzte Lizenzplatz kann nicht über zwei Anfragen zweimal vergeben werden.
- Eine Regel ändert sich, während eine Aktion läuft. Dann verliert ein altes „bereit“ seine Gültigkeit.

## Drei Fragen bei jeder Aktion

Bei jeder Aktion geht Frappe dieselben drei Fragen durch:

1. Gilt diese Prüfung für diese Aktion?
2. Wenn ja: Ist die Prüfung verpflichtend?
3. Was sagt der aktuelle Nachweis?

Daraus folgen vier harte Regeln. Eine unbekannte Pflichtbedingung öffnet nie eine Aktion. Jede Aktion braucht mindestens eine Pflichtprüfung. Eine Aktion ohne Prüfung wird abgelehnt. Ein Nachweis ohne Ablaufzeit gilt nicht.

## Der Server sammelt die Nachweise selbst

Der Server verlässt sich nur auf das, was er selbst weiß. Er sammelt die Nachweise aus seinen eigenen Daten. Rollen und Nachweise aus dem Browser liest er nie. Jede geschützte Anfrage prüft er neu, statt sich auf eine alte Rolle im Token zu verlassen. Ein Token ist der kurze Nachweis, den die Anwendung nach der Anmeldung erhält.

## Stand

Die Entscheidung ist an Frappe angebunden. Dafür gibt es im Frappe-Teil zwei Endpunkte. Ein Endpunkt ist eine Adresse, die Programme aufrufen. Der erste Endpunkt sagt, ob eine Aktion jetzt erlaubt ist. Der zweite öffnet einen kostenpflichtigen Plan. Beide haben die lokalen Tests bestanden. Auf einem Live-Server wurden sie noch nicht geprüft.

<div data-embed="capabilities"></div>
