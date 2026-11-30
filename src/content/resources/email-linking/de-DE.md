---
title: "Warum eine E-Mail-Adresse allein keine Konten verknüpft"
summary: "Eine gleiche E-Mail-Adresse ist kein Beweis. Dieser Leitfaden erklärt die Übernahme vor der Kontoanlage und die fünf Regeln, mit denen {{PRODUCT_NAME}} sie verhindert."
slug: "warum-e-mail-allein-keine-konten-verknuepft"
status: "published"
---

## Das Problem mit der gleichen E-Mail-Adresse

Viele Systeme verknüpfen Konten, sobald die E-Mail-Adresse übereinstimmt. Das klingt bequem. Es ist aber gefährlich. Eine E-Mail-Adresse sagt nur, wohin eine Nachricht geht. Sie beweist nicht, dass die Person das Postfach besitzt.

{{PRODUCT_NAME}} verknüpft ein externes Konto deshalb nie über die E-Mail-Adresse. Ein externes Konto ist zum Beispiel ein Konto bei Google. Die Verknüpfung entsteht über den Namen der Plattform und die feste Nummer, die die Plattform der Person gibt.

## Die Übernahme vor der Kontoanlage

Fachleute nennen diesen Angriff „Pre-Account Takeover“. Eine fremde Person legt mit Ihrer E-Mail-Adresse ein Konto an, bevor Sie selbst eines haben. Später melden Sie sich zum Beispiel mit Google an. Verknüpft das System beide Konten nur wegen der gleichen Adresse, erhält die fremde Person Zugang zu Ihrem Konto.

## Die fünf Regeln

Keycloak setzt die Regel in einem eigenen Anmeldeablauf um:

1. Die Plattform muss melden, dass die E-Mail-Adresse bestätigt ist. Sonst lehnt das System die Anmeldung ab und legt kein Konto an.
2. Gibt es noch kein Konto mit dieser E-Mail-Adresse, entsteht ein neues Konto. Die Person kann die E-Mail-Adresse dabei nicht selbst eintippen.
3. Gibt es schon ein Konto mit dieser E-Mail-Adresse, fragt Keycloak die Person. Die Person bestätigt die Verknüpfung.
4. Danach meldet sich die Person erneut mit dem Passwort des bestehenden Kontos an.
5. Eine gleiche E-Mail-Adresse allein schafft nie eine Verknüpfung. Auch ein Link per E-Mail schafft keine.

## Personen ohne Passwort

Wer kein Passwort hat, kann auf diesem Weg kein Konto verknüpfen. Diese Person fügt ihrem Konto zuerst ein Passwort hinzu. Diese Einschränkung ist bewusst gewählt. Denn Schritt 4 verlangt das Passwort des bestehenden Kontos.

## Auch Firmenanbieter müssen bestätigen

Ein Firmenanbieter ist das eigene Anmeldesystem einer Organisation. Auch er muss melden, dass die E-Mail-Adresse bestätigt ist. Ein Anbieter ohne diese Meldung ist offen für die Übernahme vor der Kontoanlage.

Ein Prüfbefehl kontrolliert jeden Firmenanbieter. Er meldet in diesen Fällen einen Fehler:

- Der Anbieter vertraut E-Mail-Adressen ohne Prüfung.
- Es gibt weder eine E-Mail-Regel noch eine freigegebene Ausnahme.
- Die Ausnahme ist abgelaufen.

Eine Person beantragt die Ausnahme. Eine andere Person gibt sie frei. Soziale Plattformen erhalten nie eine Ausnahme.

Eine Organisation kann ihre Firmenanmeldung auch vorschreiben. Mehr dazu lesen Sie unter [Firmenanmeldung vorschreiben](solution:company-enforced-sign-in).

## Stand

Die Regel zur Verknüpfung hat die lokalen Tests bestanden. Auf einem Live-Server wurde sie noch nicht geprüft. Die Prüfung der Firmenanbieter und das Ausnahmeregister sind geschrieben und lokal getestet. Es fehlen noch die DNS-Prüfung der Firmendomain und der Code, der die nötige Rolle vergibt. Facebook und X bleiben ausgeschaltet. Diese beiden Plattformen melden nicht, ob die E-Mail-Adresse bestätigt ist.

<div data-embed="capabilities"></div>
