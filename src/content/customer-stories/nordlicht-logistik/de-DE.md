---
title: "Nordlicht Logistik: eine Firmenanmeldung für drei Portale"
summary: "Nordlicht Logistik hat in einem Pilotprojekt die Anmeldung für drei Kundenportale vereint. Die eigenen Beschäftigten melden sich dabei nur noch über die Firmenanmeldung an."
slug: "nordlicht-logistik"
status: "published"
demo: true
date: "2026-10-14"
---

## Das Unternehmen

Die Nordlicht Logistik GmbH organisiert Transporte und Lager für Händler in Norddeutschland und Skandinavien. 1.250 Beschäftigte arbeiten in Disposition, Lager und Kundenservice. Kunden, Frachtführer und Lagerpartner nutzen drei eigene Portale.

## Das Problem

Jedes Portal hatte eigene Konten, eigene Passwörter und eigene Rollen. Viele Beschäftigte meldeten sich mit privaten Google-Konten an. Verließ eine Person das Unternehmen, blieb ihr Zugang zu den Portalen oft bestehen. Bei der letzten Prüfung konnte die IT nicht belegen, wer welche Aktion freigeben durfte.

## Das Vorgehen

Nordlicht startete am {{date:2026-08-03}} ein Pilotprojekt in einer Testumgebung. Im [Integrations-Onboarding](service:onboarding) wurden die drei Portale als OIDC-Clients an {{PRODUCT_NAME}} angebunden. Kunden und Partner melden sich weiter mit Passwort oder einem bekannten Konto an.

Für die eigenen Beschäftigten schreibt Nordlicht mit [{{PRODUCT_NAME}} Organisations](product:organisations) die Firmenanmeldung vor. Der Firmenanbieter von Nordlicht meldet bestätigte E-Mail-Adressen. Ein Ausnahmeeintrag war deshalb nicht nötig. Die nötige Rolle wurde im Pilot von Hand vergeben, weil der Code dafür noch fehlt. Zum Abschluss prüfte die [Konfigurations- und Sicherheitsprüfung](service:security-review) alle Clients und Regeln.

## Die Ergebnisse

Die Zahlen stammen aus dem Pilotprojekt über acht Wochen.

<div data-embed="stats"></div>

## Stimme aus dem Projekt

<div data-embed="testimonials"></div>

Mehr über diesen Anwendungsfall lesen Sie in der Lösung [Verpflichtende Firmenanmeldung](solution:company-enforced-sign-in).
