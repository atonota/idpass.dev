---
title: "Verpflichtende Firmenanmeldung"
summary: "Ihre Beschäftigten melden sich nur über die Firmenanmeldung an, nie mit privaten Konten. Ausnahmen gibt es nur, wenn eine zweite Person sie freigibt."
slug: "verpflichtende-firmenanmeldung"
status: "published"
demo: true
---

## Ausgeschieden, aber nicht ausgesperrt

Freitag ist ihr letzter Arbeitstag. Die IT sperrt das Firmenkonto, der Laptop geht zurück, der Hausausweis liegt am Empfang. Am Montag meldet sie sich trotzdem wieder an: mit dem privaten Google-Konto, über das sie sich vor Monaten registriert hat. An dieses Konto kommt die IT nicht heran.

Diese Lücke kennt jedes Unternehmen, das steuern will, wie sich seine Beschäftigten anmelden. Dazu kommt ein leiseres Risiko: die Übernahme vorab angelegter Konten. Jemand legt mit Ihrer E-Mail-Adresse ein Konto an, bevor Sie es tun. Verknüpft ein System Konten allein über die E-Mail-Adresse, sitzt diese Person später in Ihrem Konto.

## Unser empfohlener Ansatz

### Firmenanmeldung vorschreiben

Ihre Organisation schreibt in {{PRODUCT_NAME}} die eigene Firmenanmeldung vor. Damit ist die Anmeldung mit einem privaten Social-Media-Konto für Ihre Beschäftigten gesperrt. Sperrt die IT ein Firmenkonto, soll damit auch der letzte Weg hinein verschlossen sein. Die Regel hängt an einer Rolle. Der Code, der diese Rolle aus der Mitgliedschaft vergibt, fehlt noch.

### Konten nie über die E-Mail-Adresse verknüpfen

{{PRODUCT_NAME}} verknüpft ein externes Konto über den Namen der Plattform und ihre unveränderliche Nutzernummer, nicht über die E-Mail-Adresse. Die Regel arbeitet in vier Schritten:

1. Meldet die Plattform keine bestätigte E-Mail-Adresse, lehnt das System die Anmeldung ab.
2. Gibt es noch kein Konto mit dieser E-Mail-Adresse, entsteht ein neues. Die Person kann die Adresse dabei nicht selbst eintippen.
3. Gibt es schon ein Konto, fragt das System nach. Die Person bestätigt die Verknüpfung.
4. Danach meldet sie sich mit dem Passwort des bestehenden Kontos erneut an.

Auch ein Link per E-Mail verknüpft keine Konten. Wer nur Ihre Adresse kennt, hat damit noch keinen Schlüssel in der Hand.

### Ausnahmen nur mit zweiter Person

Der Firmenanbieter muss bestätigte E-Mail-Adressen melden. Fehlt diese Regel, braucht er einen Ausnahmeeintrag in der Anwendungsschicht. Eine Person beantragt den Eintrag, eine zweite gibt ihn frei. Ein freigegebener Eintrag wird weder geändert noch gelöscht: Jede Änderung erzeugt einen neuen Eintrag, und der Verlauf bleibt nachvollziehbar. Social-Media-Plattformen erhalten nie eine Ausnahme. Die Domain im Eintrag muss der Organisation gehören.

## Welche Funktionen diese Lösung nutzt

<div data-embed="capabilities"></div>

## Wer geht, verlässt auch Ihre Anwendungen

Wer das Unternehmen verlässt, verlässt auch Ihre Anwendungen. Die Organisation sendet eine signierte Meldung. Das System schließt das Firmenkonto der Person und beendet ihre offenen Sitzungen. Die Firmenanmeldung mit Microsoft Entra ID ist ebenfalls bereit. Ein DNS-Eintrag weist nach, dass eine Domain Ihnen gehört. An einer eigenen Prüfung der E-Mail-Domain der Organisation arbeiten wir. Bis sie steht, verlangt ein Ausnahmeeintrag einen Nachweis. Die Hintergründe zur Verknüpfung lesen Sie im Beitrag [Warum eine E-Mail-Adresse allein keine Konten verknüpft](resource:email-linking).
