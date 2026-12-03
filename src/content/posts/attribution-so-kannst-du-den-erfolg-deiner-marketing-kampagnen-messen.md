---
title: "Attribution im Marketing: Welcher Kanal hat den Erfolg gebracht?"
seoTitle: "Attribution im Marketing: Modelle, GA4 und Grenzen"
slug: "attribution-so-kannst-du-den-erfolg-deiner-marketing-kampagnen-messen"
date: 2023-04-19T14:15:37
updated: 2026-12-04T01:10:00
description: "Attribution im Marketing erklärt: regelbasierte Modelle von Last Click bis positionsbasiert mit Rechenbeispiel, datengetriebene Attribution in Google Analytics 4, Grenzen durch Datenschutz und fehlende Daten, Inkrementalitätstests und Marketing-Mix-Modelle sowie typische Fehler."
image: "/wp-content/uploads/2023/04/tablet-g191008a50_6401.jpg"
category: "marketing"
vgwort: "https://vg06.met.vgwort.de/na/fcb174fd127b4072bc60201dabbca6ab"
tags:
  - "Attribution"
  - "Webanalyse"
  - "Marketing-Controlling"
wpId: 4471
---

Bevor jemand kauft, kommt er oft mehrfach mit einer Marke in Kontakt: Er sieht eine Anzeige in sozialen Medien, liest einen Blogartikel, bekommt einen Newsletter und klickt schließlich auf eine Suchanzeige. Welcher dieser Kontakte hat den Kauf ausgelöst? **Attribution** ist der Versuch, diese Frage zu beantworten und den Erfolg auf die beteiligten Kanäle zu verteilen. Davon hängt ab, wohin das Budget fließt.

## Die regelbasierten Modelle

| Modell | Verteilung | Stärke | Schwäche |
| --- | --- | --- | --- |
| **Last Click** | 100 % an den letzten Kontakt | einfach, zeigt den Abschluss | übersieht alles, was vorher Interesse geweckt hat |
| **First Click** | 100 % an den ersten Kontakt | zeigt, was Aufmerksamkeit erzeugt | übersieht, was zum Abschluss geführt hat |
| **Linear** | gleichmäßig auf alle Kontakte | berücksichtigt alle Kanäle | jeder Kontakt zählt gleich, egal wie wichtig |
| **Zeitverlauf** | spätere Kontakte bekommen mehr | betont die Nähe zum Kauf | benachteiligt frühe Kanäle |
| **Positionsbasiert** | meist je 40 % an ersten und letzten, 20 % an die übrigen | würdigt Einstieg und Abschluss | die Gewichte sind willkürlich festgelegt |

## Ein Rechenbeispiel

Eine Kundin kauft für 100 Euro. Vorher hatte sie vier Kontakte: Social-Media-Anzeige, Blogartikel, Newsletter, Suchanzeige.

| Kanal | Last Click | First Click | Linear | Positionsbasiert |
| --- | --- | --- | --- | --- |
| Social-Media-Anzeige | 0 € | 100 € | 25 € | 40 € |
| Blogartikel | 0 € | 0 € | 25 € | 10 € |
| Newsletter | 0 € | 0 € | 25 € | 10 € |
| Suchanzeige | 100 € | 0 € | 25 € | 40 € |

Je nach Modell wirkt die Suchanzeige wie der einzige Held oder wie einer von vier Beteiligten. Wer nur Last Click betrachtet, würde vermutlich das Budget für Social Media kürzen, obwohl dieser Kanal den ersten Kontakt hergestellt hat.

## Datengetriebene Attribution in Google Analytics 4

Google Analytics 4 verwendet standardmäßig die **datengetriebene Attribution**. Dabei berechnet ein Modell aus den Daten des eigenen Kontos, welchen Beitrag die einzelnen Kontakte vermutlich geleistet haben. Daneben steht noch Last Click zur Verfügung. Die Modelle First Click, Linear, Zeitverlauf und positionsbasiert hat Google im Herbst 2023 aus Google Analytics 4 und Google Ads entfernt. Universal Analytics, die Vorgängerversion, hat bereits im Juli 2023 die Datenverarbeitung eingestellt.

Die datengetriebene Attribution ist genauer als feste Regeln, bleibt für Nutzer aber eine Blackbox. Und sie kann nur verteilen, was sie messen kann.

## Die Grenzen jeder Attribution

- **Fehlende Daten.** Ohne Einwilligung in Cookies werden viele Kontakte nicht erfasst. Wechsel zwischen Geräten, etwa vom Smartphone zum Laptop, bleiben oft unsichtbar.
- **Unsichtbare Kanäle.** Empfehlungen im Freundeskreis, ein Podcast, ein Plakat oder ein Gespräch auf einer Messe tauchen in keiner Klickstrecke auf.
- **Korrelation statt Ursache.** Attribution verteilt Käufe auf Kontakte, beweist aber nicht, dass ein Kontakt den Kauf verursacht hat. Wer ohnehin kaufen wollte und vorher auf eine Anzeige klickt, wird der Anzeige zugerechnet.
- **Eigene Messung der Plattformen.** Werbeplattformen rechnen sich Erfolge oft großzügig zu. Zusammengezählt ergeben die Werte aller Plattformen häufig mehr Käufe, als es tatsächlich gab.

## Ergänzende Methoden

| Methode | Frage | Vorgehen |
| --- | --- | --- |
| **Inkrementalitätstest** | Wie viele Käufe entstehen zusätzlich durch einen Kanal? | Eine Testgruppe sieht Werbung, eine Kontrollgruppe nicht. Der Unterschied ist die echte Wirkung. |
| **Marketing-Mix-Modell** | Welchen Beitrag leisten Kanäle über längere Zeiträume? | statistische Auswertung von Ausgaben und Umsätzen über Monate, ohne Daten einzelner Nutzer. Mehr dazu im Artikel [Marketing-Mix-Modelle](/marketing-mix-modeling/). |
| **Selbstauskunft** | Wie sind Kunden auf uns aufmerksam geworden? | ein Feld „Wie hast du von uns erfahren?“ im Formular oder Bestellprozess |

Wie groß der Unterschied zwischen zugeschriebenen und tatsächlich zusätzlichen Käufen sein kann, zeigt ein Experiment, das im Artikel [Retargeting](/retargeting-remarketing-grundlagen/) beschrieben ist.

## Kennzahlen im Zusammenhang

- **Conversion-Rate:** Anteil der Besucher, die eine gewünschte Aktion ausführen
- **Kosten pro Conversion** und **Return on Ad Spend**, siehe [ROAS, CPA und TKP](/roas-cpa-tkp-werbekennzahlen/)
- **Kundenakquisitionskosten** über alle Kanäle, siehe [CAC](/alles-ueber-kundenakquisitionskosten/)
- **[Customer Lifetime Value](/customer-lifetime-value-der-wert-deiner-kunden/):** Kunden aus verschiedenen Kanälen bringen oft sehr unterschiedliche Werte

## Typische Fehler

- **Nur Last Click betrachten** und so Kanäle kürzen, die Nachfrage überhaupt erst erzeugen.
- **Plattformzahlen addieren.** Jede Plattform rechnet sich den Erfolg zu, die Summe ist zu hoch.
- **Attribution für die Wahrheit halten.** Sie ist ein Modell, keine Messung der Ursache.
- **Nichts testen.** Ein einfacher Test, bei dem ein Kanal für eine Region oder eine Zeit pausiert wird, sagt oft mehr als jedes Modell.

## Was ich davon halte

Attribution ist nötig, um Budgets nicht blind zu verteilen, aber sie wird oft überschätzt. Jedes Modell erzählt eine andere Geschichte, und keines misst, was ohne den Kanal passiert wäre. Ich würde Attribution deshalb als eine von mehreren Perspektiven nutzen, nicht als Schiedsrichter.

Für kleinere Unternehmen halte ich eine Kombination für sinnvoll: die datengetriebene Attribution in Google Analytics als Orientierung, ein Feld „Wie hast du von uns erfahren?“ im Formular und gelegentlich ein einfacher Test, bei dem ein Kanal pausiert wird. Das ist günstiger als jedes aufwendige Modell und oft näher an der Wahrheit.

Weitere Artikel findest du im Handbuch-Kapitel [Growth](/thema/growth/).

*Quellen: [Google Ads Help: First click, linear, time decay, and position-based attribution models are going away](https://support.google.com/google-ads/answer/13427716); [Search Engine Land: Google confirms sunset details for 4 attribution models in Ads and Analytics](https://searchengineland.com/google-confirms-sunset-details-for-4-attribution-models-in-ads-and-analytics-433352).*
