---
title: "Anmeldung ist keine Berechtigung"
summary: "Wer eine Person ist und was sie tun darf, sind zwei getrennte Fragen. Dieser Leitfaden zeigt, wie {{PRODUCT_NAME}} beide beantwortet."
slug: "anmeldung-ist-keine-berechtigung"
status: "published"
---

## Zwei getrennte Fragen

Jede Anwendung muss zwei Fragen beantworten. Die erste Frage lautet: Wer ist diese Person? Die zweite Frage lautet: Darf diese Person diese Aktion jetzt ausführen? Viele Systeme vermischen beide Fragen. Dann gilt eine Anmeldung schnell als Erlaubnis für alles.

{{PRODUCT_NAME}} trennt die Fragen. Keycloak beantwortet die erste Frage. Der Frappe-Teil des Produkts beantwortet die zweite. Keycloak ist ein quelloffener Anmeldeserver. Frappe ist das Anwendungsgerüst der Plattform.

## Wer was übernimmt

| Aufgabe | Zuständig |
| --- | --- |
| Anmeldung, Anmeldeverfahren und Sitzungen | Keycloak |
| Anmeldung über Plattformen wie Google | Keycloak |
| Mitgliedschaft und Rolle | Frappe |
| Entscheidung über eine Aktion | Frappe |
| Protokoll der Versuche und Entscheidungen | Frappe |

## Beispiele aus dem Alltag

- Eine Person ist angemeldet, aber nicht Mitglied der Organisation. Sie kann dort keine Bestellung aufgeben.
- Ein Gast darf ein offenes Formular absenden. Eine Testphase starten darf aber nur ein bestätigtes Konto.
- Die Firmenanmeldung ist abgeschlossen, die Mitgliedschaft aber noch nicht gemeldet. Frappe führt diesen Zustand als „Ergebnis des Dienstes wird erwartet“.
- Ein begrenztes Recht wird nur einmal verbraucht. Der letzte Lizenzplatz kann nicht über zwei Anfragen zweimal vergeben werden.
- Eine Regel ändert sich während einer Aktion. Dann wird ein altes „bereit“ ungültig.

## Drei Fragen bei jeder Aktion

Frappe stellt bei jeder Aktion drei Fragen:

1. Gilt diese Prüfung für diese Aktion?
2. Wenn ja: Ist die Prüfung verpflichtend?
3. Was sagt der aktuelle Nachweis?

Eine unbekannte Pflichtbedingung öffnet nie eine Aktion. Jede Aktion braucht mindestens eine Pflichtprüfung. Eine Aktion ohne Prüfung wird abgelehnt. Ein Nachweis ohne Ablaufzeit gilt nicht.

## Der Server sammelt die Nachweise selbst

Der Server sammelt die Nachweise aus seinen eigenen Daten. Rollen und Nachweise aus dem Browser liest er nie. Der Server prüft jede geschützte Anfrage neu. Er verlässt sich nicht auf eine alte Rolle im Token. Ein Token ist der kurze Nachweis, den die Anwendung nach der Anmeldung erhält.

## Stand

Die Entscheidung ist an Frappe angebunden. Im Frappe-Teil gibt es dafür zwei Endpunkte. Ein Endpunkt ist eine Adresse, die Programme aufrufen. Der erste Endpunkt sagt, ob eine Aktion jetzt erlaubt ist. Der zweite öffnet einen kostenpflichtigen Plan. Beide haben die lokalen Tests bestanden. Auf einem Live-Server wurden sie noch nicht geprüft.

<div data-embed="capabilities"></div>
