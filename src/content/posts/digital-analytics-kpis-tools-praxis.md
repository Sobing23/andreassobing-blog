---
title: "Digital Analytics: Kennzahlen, Tracking und Datenschutz"
seoTitle: "Digital Analytics: Kennzahlen, Tracking, Datenschutz"
slug: "digital-analytics-kpis-tools-praxis"
date: 2025-09-08T09:45:42
updated: 2026-12-10T19:00:00
description: "Digital Analytics praxisnah erklärt: was du in Web, App und offline messen kannst, die wichtigsten Kennzahlen mit Formeln, was sich mit Google Analytics 4 geändert hat, Einwilligung nach TDDDG und Consent Mode, Alternativen zu Google, eine Checkliste für sauberes Tracking und typische Fehler."
image: "/wp-content/uploads/2025/09/trading-4453011_640.jpg"
category: "marketing"
vgwort: "https://vg06.met.vgwort.de/na/0cba06d51f074919860bd83f06b2c6b8"
tags:
  - "Digital Analytics"
  - "Web Analytics"
  - "Google Analytics"
  - "Tracking"
wpId: 6892
---

Digital Analytics zeigt, was Menschen auf Websites, in Apps und in Kampagnen tun, und ob das Marketing wirkt. Wer misst, kann Budget dorthin verschieben, wo es etwas bringt. Wer schlecht misst, trifft Entscheidungen auf falscher Grundlage. Deshalb ist sauberes Tracking wichtiger als jede einzelne Kennzahl.

## Was gemessen wird

**Web.** Ein Skript auf der Website erfasst Seitenaufrufe und Ereignisse wie Klicks, Formulare oder Käufe. Kampagnen werden über [UTM-Parameter](/utm-parameter-kampagnen-tracking/) in den Links zugeordnet.

**Apps.** Hier gibt es keine Links im klassischen Sinn. Gemessen wird über Ereignisse in der App und über Kohorten: Wie verhalten sich Nutzer, die im selben Zeitraum oder über denselben Kanal gekommen sind?

**Offline.** Fernsehen, Plakate oder Radio lassen sich über eigene Codes, eigene Webadressen oder den Vergleich von Ausstrahlungszeiten mit Besuchsspitzen auf der Website messen.

## Die wichtigsten Kennzahlen

![Kennzahlen entlang des Wegs vom Kontakt zum Kauf: Impressionen und Sichtbarkeit, Klicks und Klickrate, Sitzungen und Interaktionsrate, Conversions und Conversion Rate, Umsatz und ROAS.](/wp-content/uploads/2026/12/digital-analytics-kennzahlen.jpg)

| Kennzahl | Formel |
| --- | --- |
| Klickrate (CTR) | Klicks ÷ Impressionen |
| Conversion Rate | Conversions ÷ Sitzungen |
| Kosten pro Klick (CPC) | Kosten ÷ Klicks |
| Kosten pro Conversion (CPA) | Kosten ÷ Conversions |
| ROAS | Umsatz ÷ Werbekosten |
| Interaktionsrate | Sitzungen mit Interaktion ÷ alle Sitzungen |

**Sichtbarkeit.** Eine Impression heißt nicht, dass jemand die Anzeige gesehen hat. Nach dem Standard des Media Rating Council gilt eine Display-Anzeige als sichtbar, wenn mindestens die Hälfte ihrer Fläche mindestens eine Sekunde im sichtbaren Bereich war, bei Videos zwei Sekunden.

**Nutzer.** Ohne Anmeldung zählen Tools meist Geräte und Browser, nicht Personen. Wer am Handy und am Laptop kommt, zählt doppelt.

Ab welchem ROAS sich eine Kampagne lohnt, steht im Artikel zu [ROAS, CPA und TKP](/roas-cpa-tkp-werbekennzahlen/).

## Was sich mit Google Analytics 4 geändert hat

Google hat Universal Analytics am 1. Juli 2023 eingestellt. Seitdem gibt es nur noch Google Analytics 4. Die wichtigsten Unterschiede:

- **Ereignisse statt Seitenaufrufe.** Alles ist ein Ereignis, auch ein Seitenaufruf.
- **Schlüsselereignisse.** Was früher Conversion hieß, heißt in Analytics seit 2024 Schlüsselereignis. In Google Ads bleibt der Begriff Conversion.
- **Interaktionsrate statt Absprungrate.** Eine Sitzung mit Interaktion dauert länger als zehn Sekunden, enthält ein Schlüsselereignis oder mindestens zwei Seitenaufrufe. Die Absprungrate ist in GA4 der Anteil der Sitzungen ohne Interaktion.
- **Kein „Enhanced E-Commerce“ mehr.** E-Commerce wird über empfohlene Ereignisse wie Produktansicht, Warenkorb und Kauf gemessen.

## Datenschutz und Einwilligung

Für Cookies und ähnliche Techniken, die nicht unbedingt nötig sind, braucht es in Deutschland nach § 25 TDDDG eine Einwilligung. Für die weitere Verarbeitung personenbezogener Daten gilt die DSGVO. Bei Google-Diensten kommt der Consent Mode hinzu: Er übermittelt Google, ob eine Einwilligung vorliegt. Für Werbung mit Nutzern im Europäischen Wirtschaftsraum verlangt Google seit 2024 die aktuelle Version.

Datensparsame Alternativen zu Google Analytics sind etwa Matomo, das auch auf eigenen Servern laufen kann, oder einfache Tools ohne Cookies. Ob sie ohne Einwilligung genutzt werden dürfen, hängt von der Konfiguration ab. Das ist keine Rechtsberatung.

## Checkliste für sauberes Tracking

1. **Ziele zuerst:** Was soll gemessen werden und welche Entscheidung hängt daran?
2. **UTM-Regeln:** feste Schreibweisen, Kleinbuchstaben, eine Liste für Quelle und Medium.
3. **Tag-Manager:** Ereignisse zentral verwalten statt Code verstreuen.
4. **Testen vor dem Start:** Testklicks, Testkäufe, Einwilligung an und aus.
5. **Keine personenbezogenen Daten senden:** keine E-Mail-Adressen oder Namen in Ereignissen und Links.
6. **Dashboards für Entscheidungen:** wenige Zahlen, die zu den Zielen passen.

## Typische Fehler

- **Unsaubere Parameter.** „Newsletter“, „newsletter“ und „E-Mail“ werden zu drei Kanälen.
- **Nur Klicks anschauen.** Eine hohe Klickrate ohne Conversions ist kein Erfolg.
- **Lücken durch fehlende Einwilligung ignorieren.** Wer ohne Einwilligung nicht misst, sieht nur einen Teil der Besucher. Zahlen sind deshalb eher Trends als exakte Werte.
- **Zu viel messen.** Hunderte Ereignisse, die niemand auswertet.

## Was ich davon halte

Digital Analytics ist für mich weniger eine Frage des Werkzeugs als der Disziplin. Ein einfaches Setup mit sauberen Parametern und wenigen, klaren Zielen ist mehr wert als ein komplexes, dem niemand traut.

Ich würde akzeptieren, dass die Zahlen nie vollständig sind. Einwilligungen, Werbeblocker und mehrere Geräte sorgen für Lücken. Wichtiger als die exakte Zahl ist, ob sich Trends in die richtige Richtung bewegen. Wie Kanäle in der Customer Journey zusammenwirken, zeigt der Artikel über [Attribution](/attribution-so-kannst-du-den-erfolg-deiner-marketing-kampagnen-messen/).

Weitere Artikel findest du im Handbuch-Kapitel [Growth Marketing](/thema/growth/).

*Quellen: Google Analytics Hilfe, [Make the switch to Google Analytics 4](https://support.google.com/analytics/answer/10759417) und [Dimensions and metrics](https://support.google.com/analytics/answer/12195621); Gesetz über den Datenschutz und den Schutz der Privatsphäre in der Telekommunikation und bei digitalen Diensten, [§ 25](https://www.gesetze-im-internet.de/ttdsg/__25.html); Media Rating Council, Viewable Ad Impression Measurement Guidelines.*
