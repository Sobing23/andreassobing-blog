---
title: "E-Mail-Tracking mit Google Analytics 4: Newsletter richtig auswerten"
seoTitle: "E-Mail-Tracking mit Google Analytics 4: So geht's"
slug: "e-mail-tracking-mit-google-analytics"
date: 2022-11-14T22:16:41
updated: 2026-12-09T17:30:00
description: "So wertest du Newsletter in Google Analytics 4 aus: UTM-Parameter für E-Mail-Links, die Channelgruppe E-Mail, Schlüsselereignisse, die passenden Berichte und die Grenzen durch Einwilligung, Apple Mail und uneinheitliche Benennung."
image: "/wp-content/uploads/2022/11/train-track-g303cfd892_6401.jpg"
category: "email-marketing"
vgwort: "https://vg06.met.vgwort.de/na/9d31b417514e4253a46242f8556f2a8f"
tags:
  - "E-Mail-Marketing"
  - "Google Analytics"
  - "Tracking"
wpId: 4099
---

Dein E-Mail-Tool zeigt dir Zustellungen, Öffnungen und Klicks. Was danach auf deiner Website passiert, sieht es meist nicht: Hat der Leser gekauft, sich angemeldet, eine Anfrage geschickt? Diese Lücke schließt ein Analysetool wie Google Analytics 4. Dieser Artikel zeigt, wie du Newsletter-Klicks sauber in GA4 bringst, welche Berichte dir weiterhelfen und wo die Grenzen liegen.

<div class="video" data-provider="youtube" data-id="zfCu8UDClDI"></div>

Das Video stammt aus der Zeit von Universal Analytics. Die UTM-Parameter funktionieren unverändert, die Auswertung läuft heute in Google Analytics 4. Universal Analytics hat am 1. Juli 2023 die Datenverarbeitung eingestellt.

## So funktioniert es

![Ablauf des E-Mail-Trackings mit Google Analytics 4: 1 Link mit UTM-Parametern für Quelle, Medium und Kampagne, 2 GA4 ordnet die Sitzung mit dem Medium email der Channelgruppe E-Mail zu, 3 Kauf oder Anmeldung als Schlüsselereignis, 4 Bericht mit Sitzungen, Schlüsselereignissen und Umsatz je Kampagne. Grenzen: Einwilligung im Cookie-Banner, keine Öffnungen in GA4, uneinheitliche Schreibweise.](/wp-content/uploads/2026/12/e-mail-tracking-ga4-ablauf.jpg)

Der Kern sind die **UTM-Parameter**: kleine Zusätze an jedem Link im Newsletter. Klickt ein Leser, liest GA4 die Parameter aus und weiß, woher der Besuch kommt.

| Parameter | Bedeutung | Beispiel |
| --- | --- | --- |
| `utm_source` | Wer schickt den Besucher? | newsletter |
| `utm_medium` | Über welchen Kanal? | email |
| `utm_campaign` | Welche Kampagne? | 2026-12_weihnachten |
| `utm_content` | Welcher Link in der Mail? | button-oben |

Ein vollständiger Link sieht dann so aus:

`https://www.example.com/angebot/?utm_source=newsletter&utm_medium=email&utm_campaign=2026-12_weihnachten&utm_content=button-oben`

Die meisten E-Mail-Tools hängen die Parameter automatisch an, wenn du sie in den Kampagneneinstellungen hinterlegst. Wie du für dein ganzes Team eine einheitliche Benennung festlegst, steht im Artikel zu [UTM-Parametern](/utm-parameter-kampagnen-tracking/).

## Damit GA4 die Mails als E-Mail erkennt

GA4 sortiert Besuche automatisch in Kanäle, die sogenannte Standard-Channelgruppe. In den Kanal **E-Mail** kommt ein Besuch laut Google nur, wenn Quelle oder Medium genau „email“, „e-mail“, „e_mail“ oder „e mail“ lautet.

Daraus folgt eine einfache Regel: Setze `utm_medium=email`, immer klein geschrieben. Wer stattdessen „Newsletter“ oder „mailing“ als Medium nutzt, findet seine Klicks in GA4 unter „Unassigned“ oder einem anderen Kanal wieder und vergleicht später Äpfel mit Birnen.

## Ziele festlegen: Schlüsselereignisse

Ein Klick allein sagt wenig. Interessant ist, was danach passiert. In GA4 markierst du dafür wichtige Aktionen als **Schlüsselereignis**, früher Conversion genannt. Typische Beispiele:

- Kauf im Shop (in GA4 das Ereignis „purchase“)
- Anmeldung zu einem Webinar oder einer Demo
- Absenden eines Kontaktformulars
- Download eines Leitfadens

Shops, die GA4 mit E-Commerce-Daten eingerichtet haben, sehen zusätzlich den Umsatz je Kampagne.

## Die passenden Berichte

Drei Auswertungen reichen für den Anfang:

1. **Traffic-Akquisition:** Unter Berichte, Akquisition findest du den Kanal E-Mail im Vergleich mit Suche, Social Media und Direktzugriffen.
2. **Kampagnen vergleichen:** Wähle als Dimension die Sitzungskampagne, um einzelne Newsletter nebeneinander zu sehen: Sitzungen, Schlüsselereignisse und Umsatz.
3. **Links in einer Mail vergleichen:** Über `utm_content` als zusätzliche Dimension siehst du, ob der Button oben oder der Textlink unten mehr bringt.

Für Fragen, die über die Standardberichte hinausgehen, eignen sich die explorativen Datenanalysen in GA4, etwa ein Trichter vom Newsletter-Klick bis zum Kauf.

## Die Grenzen

- **Einwilligung.** Wer im Cookie-Banner ablehnt, erscheint in GA4 gar nicht oder nur als modellierter Wert. Die Zahlen in GA4 sind deshalb fast immer niedriger als die Klicks im E-Mail-Tool. Wichtig ist der Vergleich zwischen Kampagnen, nicht die absolute Zahl.
- **Öffnungen.** GA4 misst nur Besuche auf der Website, keine Öffnungen. Die kommen aus dem E-Mail-Tool und sind seit dem Datenschutz von Apple Mail stark überhöht. Warum, erklärt der Artikel [CTR vs. CTOR](/ctr-vs-cto-im-e-mail-marketing/). Das frühere Öffnungs-Tracking über Universal Analytics gibt es nicht mehr.
- **Apple-Schutz bei Links.** Seit iOS 17 entfernt Apple in Mail, Nachrichten und im privaten Surfen bestimmte Klick-Kennungen aus Links, etwa die von Google- und Facebook-Werbung. Standard-UTM-Parameter sind laut Analysen von Fachleuten nicht betroffen.
- **Zuordnung.** GA4 verteilt den Wert eines Kaufs je nach Einstellung auf mehrere Kontaktpunkte. Ein Newsletter, der einen Kauf angestoßen hat, der Tage später über die Google-Suche abgeschlossen wird, bekommt dann nur einen Teil des Werts. Mehr dazu im Artikel zur [Attribution](/attribution-so-kannst-du-den-erfolg-deiner-marketing-kampagnen-messen/).

## Typische Fehler

- **Uneinheitliche Schreibweise.** „Email“, „email“ und „E-Mail“ werden in GA4 getrennt gezählt. Einmal festlegen, immer klein schreiben.
- **Interne Links mit UTM-Parametern.** UTM-Parameter gehören nur an Links, die von außen auf die Website führen. Auf der eigenen Seite starten sie eine neue Zuordnung und verfälschen die Auswertung.
- **Weiterleitungen ohne Parameter.** Manche Kurzlinks oder Weiterleitungen verlieren die Parameter unterwegs. Ein Testklick vor dem Versand zeigt, ob sie ankommen.
- **Persönliche Daten im Link.** E-Mail-Adressen oder Namen gehören nicht in UTM-Parameter. Sie landen sonst in GA4, was Google untersagt und datenschutzrechtlich problematisch ist.

## Was ich davon halte

Die Verbindung von E-Mail-Tool und Analysetool ist für mich der wichtigste Schritt, um E-Mail-Marketing ernsthaft zu bewerten. Öffnungsraten sagen seit Apple Mail kaum noch etwas aus, Klickraten nur, dass jemand neugierig war. Erst in GA4 siehst du, ob ein Newsletter auch Anmeldungen, Anfragen oder Umsatz gebracht hat.

Gleichzeitig würde ich die Zahlen in GA4 nicht für vollständig halten. Durch Einwilligung, Werbeblocker und Zuordnungsmodelle fehlt immer ein Teil. Für Entscheidungen reicht das trotzdem, wenn du konsequent gleich misst und Kampagnen miteinander vergleichst statt einzelne Zahlen zu bewerten. Der größte Hebel ist dabei unspektakulär: eine einheitliche Benennung, die das ganze Team einhält.

Weitere Artikel findest du im Handbuch-Kapitel [E-Mail-Marketing](/thema/e-mail-marketing/).

*Quellen: [Google: Standard-Channelgruppen in GA4](https://support.google.com/analytics/answer/9756891?hl=de); [Google: Universal Analytics wurde durch GA4 ersetzt](https://support.google.com/analytics/answer/11583528); [Google: Kampagnen-URL-Builder](https://ga-dev-tools.web.app/ga4/campaign-url-builder/); Spam Resource, [Apple iOS 17 and LTP](https://www.spamresource.com/2023/10/apple-ios-17-and-ltp-how-does-it-affect.html), 2023.*
