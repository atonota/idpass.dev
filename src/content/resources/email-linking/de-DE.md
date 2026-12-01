---
title: "Warum eine E-Mail-Adresse allein keine Konten verknüpft"
summary: "Dieselbe E-Mail-Adresse ist noch kein Beweis. Der Leitfaden erklärt, wie die Übernahme vor der Kontoanlage abläuft und mit welchen fünf Regeln {{PRODUCT_NAME}} ihr den Weg versperrt."
slug: "warum-e-mail-allein-keine-konten-verknuepft"
status: "published"
---

## Das Problem mit der gleichen E-Mail-Adresse

Viele Systeme verknüpfen Konten, sobald die E-Mail-Adresse übereinstimmt. Das wirkt bequem und ist doch gefährlich. Eine E-Mail-Adresse gleicht einer Hausanschrift, nicht einem Schlüssel: Sie sagt, wohin eine Nachricht geht. Sie beweist nicht, dass die Person das Postfach besitzt.

{{PRODUCT_NAME}} verknüpft ein externes Konto deshalb nie über die E-Mail-Adresse. Ein externes Konto ist zum Beispiel ein Konto bei Google. Die Verknüpfung hängt an zwei anderen Merkmalen: am Namen der Plattform und an der festen Nummer, die die Plattform der Person gibt.

## Die Übernahme vor der Kontoanlage

Fachleute nennen diesen Angriff „Pre-Account Takeover“. Er beginnt leise. Eine fremde Person legt mit Ihrer E-Mail-Adresse ein Konto an, bevor Sie selbst eines haben. Später melden Sie sich arglos an, zum Beispiel mit Google. Verknüpft das System beide Konten nur wegen der gleichen Adresse, sitzt die fremde Person plötzlich in Ihrem Konto.

## Die fünf Regeln

Die Identitätsschicht setzt die Regel in einem eigenen Anmeldeablauf um. Fünf Regeln bestimmen, was dort geschieht:

1. Die Plattform muss melden, dass die E-Mail-Adresse bestätigt ist. Fehlt diese Meldung, lehnt das System die Anmeldung ab und legt kein Konto an.
2. Gibt es noch kein Konto mit dieser E-Mail-Adresse, entsteht ein neues. Die Person kann die E-Mail-Adresse dabei nicht selbst eintippen.
3. Gibt es bereits ein Konto mit dieser E-Mail-Adresse, fragt das System nach. Die Person bestätigt die Verknüpfung.
4. Danach meldet sich die Person erneut an, mit dem Passwort des bestehenden Kontos.
5. Dieselbe E-Mail-Adresse allein schafft nie eine Verknüpfung. Auch ein Link per E-Mail schafft keine.

## Personen ohne Passwort

Wer kein Passwort hat, kann auf diesem Weg kein Konto verknüpfen. Diese Person fügt ihrem Konto zuerst ein Passwort hinzu. Das ist kein Versehen, sondern Absicht. Schritt 4 verlangt das Passwort des bestehenden Kontos, und ohne Passwort fehlt genau dieser Beweis.

## Auch Firmenanbieter müssen bestätigen

Ein Firmenanbieter ist das eigene Anmeldesystem einer Organisation. Für ihn gilt dieselbe Pflicht: Auch er muss melden, dass die E-Mail-Adresse bestätigt ist. Ein Anbieter ohne diese Meldung lässt der Übernahme vor der Kontoanlage die Tür offen.

Ein Prüfbefehl nimmt sich jeden Firmenanbieter vor. In diesen Fällen meldet er einen Fehler:

- Der Anbieter vertraut E-Mail-Adressen ohne Prüfung.
- Es gibt weder eine E-Mail-Regel noch eine freigegebene Ausnahme.
- Die Ausnahme ist abgelaufen.

Für jede Ausnahme gilt das Vier-Augen-Prinzip. Eine Person beantragt sie, eine andere gibt sie frei. Soziale Plattformen erhalten nie eine Ausnahme.

Eine Organisation kann ihre Firmenanmeldung auch vorschreiben. Mehr dazu lesen Sie unter [Firmenanmeldung vorschreiben](solution:company-enforced-sign-in).

## Stand

Die Regel zur Verknüpfung hat die lokalen Tests bestanden. Auf einem Live-Server wurde sie noch nicht geprüft. Die Prüfung der Firmenanbieter und das Ausnahmeregister sind geschrieben und lokal getestet. Zwei Bausteine fehlen noch: die DNS-Prüfung der Firmendomain und der Code, der die nötige Rolle vergibt. Facebook und X bleiben ausgeschaltet, denn diese beiden Plattformen melden nicht, ob die E-Mail-Adresse bestätigt ist.

<div data-embed="capabilities"></div>
