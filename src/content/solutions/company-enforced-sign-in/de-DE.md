---
title: "Verpflichtende Firmenanmeldung"
summary: "Ihre Beschäftigten melden sich nur über die Firmenanmeldung an, nicht mit privaten Konten. Ausnahmen gibt es nur mit Freigabe durch eine zweite Person."
slug: "verpflichtende-firmenanmeldung"
status: "published"
demo: true
---

## Für wen und welches Problem

Ein Unternehmen möchte steuern, wie sich seine Beschäftigten anmelden. Verlässt eine Person das Unternehmen, sperrt die IT ihr Firmenkonto. Hat sich die Person aber mit einem privaten Google-Konto angemeldet, bleibt ihr Zugang bestehen.

Ein zweites Risiko ist die Übernahme vorab angelegter Konten. Jemand legt mit Ihrer E-Mail-Adresse ein Konto an, bevor Sie es tun. Verknüpft ein System Konten allein über die E-Mail-Adresse, übernimmt diese Person später Ihr Konto.

## Unser empfohlener Ansatz

### Firmenanmeldung vorschreiben

Ihre Organisation schreibt in {{PRODUCT_NAME}} die eigene Firmenanmeldung vor. Dann ist die Anmeldung mit einem privaten Social-Media-Konto für Ihre Beschäftigten gesperrt. Die Regel hängt an einer Rolle. Der Code, der diese Rolle aus der Mitgliedschaft vergibt, fehlt noch.

### Konten nie über die E-Mail-Adresse verknüpfen

{{PRODUCT_NAME}} verknüpft ein externes Konto über den Namen der Plattform und ihre unveränderliche Nutzernummer. Die Regel arbeitet so:

1. Meldet die Plattform keine bestätigte E-Mail-Adresse, lehnt das System die Anmeldung ab.
2. Gibt es kein Konto mit dieser E-Mail-Adresse, entsteht ein neues Konto. Die Person kann die Adresse nicht selbst eintippen.
3. Gibt es schon ein Konto, fragt Keycloak nach. Die Person bestätigt die Verknüpfung.
4. Danach meldet sie sich mit dem Passwort des bestehenden Kontos erneut an.

Auch ein Link per E-Mail verknüpft keine Konten.

### Ausnahmen nur mit zweiter Person

Der Firmenanbieter muss bestätigte E-Mail-Adressen melden. Fehlt diese Regel, braucht er einen Ausnahmeeintrag in Frappe. Eine Person beantragt den Eintrag, eine zweite Person gibt ihn frei. Ein freigegebener Eintrag wird weder geändert noch gelöscht. Für eine Änderung entsteht ein neuer Eintrag. Social-Media-Plattformen erhalten nie eine Ausnahme. Die Domain im Eintrag muss der Organisation gehören.

## Welche Funktionen diese Lösung nutzt

<div data-embed="capabilities"></div>

## Was noch fehlt

Die DNS-Prüfung der Domain ist noch geplant. Bis dahin verlangt ein Ausnahmeeintrag einen Nachweis. Die Hintergründe zur Verknüpfung lesen Sie im Beitrag [Warum eine E-Mail-Adresse keine Konten verknüpft](resource:email-linking).
