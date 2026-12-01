---
title: "Nordlicht Logistik: drei Portale, eine Firmenanmeldung"
summary: "Drei Portale mit je eigenen Passwörtern und frühere Beschäftigte, die noch Zugang hatten: Nordlicht Logistik hat die Anmeldung im Pilot vereinheitlicht. Die eigenen Leute melden sich nur noch über die Firmenanmeldung an."
slug: "nordlicht-logistik"
status: "published"
demo: true
date: "2026-10-14"
---

## Das Unternehmen

Die Nordlicht Logistik GmbH organisiert Transporte und Lager für Händler in Norddeutschland und Skandinavien. 1.250 Beschäftigte arbeiten in Disposition, Lager und Kundenservice. Kunden, Frachtführer und Lagerpartner sind über drei eigene Portale angebunden.

## Das Problem

Über die Jahre war jedes Portal zu einer kleinen Insel geworden: eigene Konten, eigene Passwörter, eigene Rollen. Viele Beschäftigte meldeten sich mit privaten Google-Konten an. Verließ jemand das Unternehmen, blieb der Zugang zu den Portalen oft bestehen. Bei der letzten Prüfung kam dann die Frage, auf die niemand eine Antwort hatte: Wer durfte welche Aktion freigeben? Die IT konnte es nicht belegen.

## Das Vorgehen

Am {{date:2026-08-03}} startete Nordlicht ein Pilotprojekt in einer Testumgebung. Im [Integrations-Onboarding](service:onboarding) wurden die drei Portale als OIDC-Clients an {{PRODUCT_NAME}} angebunden. Für Kunden und Partner änderte sich wenig: Sie melden sich weiter mit Passwort oder einem bekannten Konto an.

Für die eigenen Leute zog Nordlicht dagegen eine klare Linie. Mit [{{PRODUCT_NAME}} Organisations](product:organisations) schreibt das Unternehmen die Firmenanmeldung vor. Weil der Identitätsanbieter von Nordlicht bestätigte E-Mail-Adressen meldet, war kein Ausnahmeeintrag nötig. Eine Lücke blieb: Die nötige Rolle vergab das Team im Pilot von Hand, weil der Code dafür noch fehlt. Zum Abschluss prüfte die [Konfigurations- und Sicherheitsprüfung](service:security-review) alle Clients und Regeln.

## Die Ergebnisse

Die Zahlen stammen aus acht Wochen Pilotbetrieb.

<div data-embed="stats"></div>

## Stimme aus dem Projekt

<div data-embed="testimonials"></div>

Mehr über diesen Anwendungsfall lesen Sie in der Lösung [Verpflichtende Firmenanmeldung](solution:company-enforced-sign-in).
