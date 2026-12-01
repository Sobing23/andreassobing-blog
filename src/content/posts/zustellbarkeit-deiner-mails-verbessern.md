---
title: "E-Mail-Zustellbarkeit verbessern: SPF, DKIM, DMARC, Reputation und Postfachanbieter"
seoTitle: "E-Mail-Zustellbarkeit verbessern: Checkliste und Tests"
slug: "zustellbarkeit-deiner-mails-verbessern"
date: 2022-12-05T10:50:26
updated: 2026-12-02T14:00:00
description: "So kommen deine Newsletter im Posteingang an: SPF, DKIM und DMARC, die Regeln von Google seit 2024, Absenderreputation, Shared oder dedizierte IP, die wichtigsten Postfachanbieter in Deutschland, Seed-Tests und typische Fehler."
image: "/wp-content/uploads/2022/12/mail-truck-gb5a05e97e_6401.jpg"
category: "email-marketing"
vgwort: "https://vg06.met.vgwort.de/na/f491616ee6df4d4d87a0a60cfb926dd2"
tags:
  - "E-Mail-Marketing"
  - "Zustellbarkeit"
  - "Deliverability"
wpId: 4188
---

Eine Mail kann noch so gut sein: Wenn sie im Spamordner landet, liest sie niemand. Zustellbarkeit wird trotzdem oft vernachlässigt, weil der Bericht des E-Mail-Werkzeugs „zugestellt“ anzeigt. Diese Zahl sagt aber nur, dass die Mail nicht abgewiesen wurde. Ob sie im Posteingang oder im Spamordner gelandet ist, steht dort nicht. Dieser Artikel zeigt, wovon die Zustellung abhängt und wie du sie prüfst und verbesserst.

<div class="video" data-provider="youtube" data-id="ENIk1KJV-5s"></div>

## Wovon die Zustellung abhängt

Über die Zustellung entscheiden die Spamfilter der Postfachanbieter. Sie bewerten drei Dinge: ob der Absender technisch nachweisen kann, dass er der ist, der er vorgibt zu sein, welchen Ruf er sich mit früheren Mails erworben hat, und wie die einzelne Mail aussieht. Die Checkliste folgt genau diesen drei Ebenen.

## Technik: SPF, DKIM und DMARC

| Verfahren | Was es tut | Wo es eingetragen wird |
| --- | --- | --- |
| SPF (Sender Policy Framework) | legt fest, welche Server im Namen deiner Domain versenden dürfen | DNS-Eintrag deiner Domain |
| DKIM (DomainKeys Identified Mail) | versieht jede Mail mit einer digitalen Signatur, die beweist, dass sie unverändert von deiner Domain stammt | DNS-Eintrag mit öffentlichem Schlüssel |
| DMARC | verknüpft SPF und DKIM mit der sichtbaren Absenderadresse und legt fest, was mit Mails passiert, die die Prüfung nicht bestehen | DNS-Eintrag mit Richtlinie |

Die meisten E-Mail-Werkzeuge haben eine Anleitung für die Einträge. Ob sie korrekt gesetzt sind, prüfst du mit Diensten wie der MX Toolbox oder direkt in Gmail: Dort zeigt „Original anzeigen“, ob SPF, DKIM und DMARC bestanden wurden.

**Seit Februar 2024 sind diese Verfahren Pflicht.** Google verlangt von Absendern, die mehr als 5.000 Mails pro Tag an Gmail-Konten schicken, SPF, DKIM und DMARC, eine gut sichtbare Abmeldung per Klick und eine Spamrate unter 0,3 Prozent in den Postmaster Tools. Wer das nicht erfüllt, riskiert, dass Mails abgelehnt oder als Spam eingestuft werden.

Weitere technische Punkte:

- **Eigene Versanddomain.** Eine Subdomain für Newsletter, etwa news.deinefirma.de, trennt den werblichen Versand von Transaktionsmails und Mails der Mitarbeitenden. Gerät der Newsletter in Schwierigkeiten, kommen Bestellbestätigungen trotzdem an.
- **Keine Freemail-Adresse als Absender.** Eine Adresse bei Gmail oder Web.de für den Newsletter scheitert an DMARC.
- **Keine No-reply-Adresse.** Antworten sind ein gutes Signal für die Filter, und Kunden ärgern sich, wenn sie nicht antworten können.

## Reputation: der Ruf als Absender

Jeder Absender hat bei den Anbietern einen Ruf, der sich aus seinen bisherigen Mails ergibt. Ihn verschlechtern Hard Bounces, Spambeschwerden, Mails an Spamfallen und Empfänger, die nie reagieren. Ihn verbessern Empfänger, die öffnen, klicken, antworten und die Mail aus dem Spamordner holen.

| Maßnahme | Warum |
| --- | --- |
| Double-Opt-in bei der Anmeldung | verhindert falsche und fremde Adressen, siehe [Verteiler aufbauen](/der-richtige-aufbau-des-verteilers-fuer-deine-newsletter/) |
| keine gekauften oder gemieteten Adressen | sie enthalten oft Spamfallen und Empfänger, die nie zugestimmt haben |
| Hard Bounces sofort entfernen | wiederholte Versuche an ungültige Adressen schaden direkt, siehe [Hard Bounces und Soft Bounces](/hard-bounces-und-soft-bounces/) |
| inaktive Empfänger reaktivieren oder entfernen | Spamfallen sind oft alte, aufgegebene Adressen |
| an aktive Segmente häufiger senden | gute Reaktionen stärken den Ruf |

Den Ruf einer IP-Adresse kannst du mit dem Sender Score von Validity prüfen, der von 0 bis 100 reicht: je höher, desto besser. Für Gmail liefern die Google Postmaster Tools Daten zur Domain- und IP-Reputation und zur Spamrate.

Eine zusätzliche Hilfe in Deutschland ist die Certified Senders Alliance von eco, dem Verband der Internetwirtschaft. Sie führt eine Liste von Versendern, die sich an verbindliche Regeln halten, und viele Anbieter von Newsletter-Software sind dort Mitglied.

### Shared oder dedizierte IP?

Die meisten E-Mail-Werkzeuge versenden standardmäßig über **geteilte IP-Adressen**. Der Ruf dieser IPs hängt dann auch vom Verhalten der anderen Kunden ab. Eine **dedizierte IP** gehört nur dir, und ihr Ruf hängt nur von deinen Mails ab.

Das klingt besser, als es für die meisten ist. Eine eigene IP braucht ein großes und regelmäßiges Versandvolumen, damit die Anbieter überhaupt einen Ruf bilden können, und sie muss langsam aufgewärmt werden. Für kleine und mittlere Verteiler ist eine gepflegte geteilte IP eines seriösen Anbieters meist die bessere Wahl. Eine dedizierte IP lohnt sich vor allem für große Versender mit sauberem Verteiler und Fachwissen im eigenen Haus.

## Postfachanbieter: Wo deine Empfänger lesen

<div class="video" data-provider="youtube" data-id="VuESnkUeVi4"></div>

In Deutschland sind die Postfächer von United Internet, also GMX und Web.de, besonders verbreitet. Viele Menschen nutzen ihre erste Mailadresse seit Jahren weiter. In den Verteilern, mit denen ich gearbeitet habe, machten die United-Internet-Adressen meist 40 bis 50 Prozent aus, Gmail 10 bis 15 Prozent, Telekom-Adressen knapp 10 Prozent und Microsoft-Adressen wie Outlook.de einige Prozent. Im B2B-Geschäft sieht das ganz anders aus, dort dominieren Firmendomains, deren eigene Filter entscheiden.

Für die Freemailer von United Internet, Telekom und Freenet gibt es mit trustedDialog ein Siegel, das geprüfte Absender im Posteingang kennzeichnet. Ob es sich lohnt, hängt davon ab, wie groß der Anteil dieser Anbieter in deinem Verteiler ist.

**So wertest du deinen Verteiler aus:**

1. Aktive Empfänger exportieren und in einer Tabelle den Teil nach dem @ abtrennen.
2. Zusammengehörige Domains bündeln: gmx.de, gmx.net und web.de zu United Internet, gmail.com und googlemail.com zu Google, outlook.de, hotmail.de und live.de zu Microsoft.
3. Zustellung und Klicks pro Gruppe vergleichen. Fällt eine Gruppe deutlich ab, liegt oft ein Problem bei genau diesem Anbieter vor.
4. Die Auswertung einmal im Jahr wiederholen, weil neue Anmeldequellen die Verteilung verschieben.

## Testen: Seeds und Vorschau

<div class="video" data-provider="youtube" data-id="TXqMXJQPKnw"></div>

**Darstellung.** Viele E-Mail-Werkzeuge haben eine Vorschau für verschiedene Postfächer und Geräte. Spezialisierte Dienste wie Litmus oder Email on Acid zeigen eine Mail in sehr vielen Programmen, sind aber deutlich teurer geworden.

**Ankunft.** Lege Testpostfächer bei den Anbietern an, die in deinem Verteiler am stärksten vertreten sind, und schicke jede Kampagne auch an sie. Prüfe, ob die Mail im Posteingang, im Spamordner oder in einem Werbe-Reiter landet, und halte das Ergebnis fest. Ein Test nur an die eigene Firmenadresse sagt wenig, weil Firmenserver anders filtern als die großen Freemailer.

## Inhalt: was die Filter an der Mail selbst prüfen

- eine Betreffzeile ohne übertriebene Werbesprache und Großbuchstaben, siehe [Die Betreffzeile](/die-betreffzeile-fuer-dein-e-mail-marketing/)
- ein ausgewogenes [Verhältnis von Bild und Text](/was-ist-das-richtige-bild-text-verhaeltnis-in-e-mails/), keine Mail, die nur aus einem Bild besteht
- funktionierende Links auf die eigene Domain, keine verkürzten Links
- ein regelmäßiger Versandrhythmus, damit Empfänger die Mails erwarten

## Typische Fehler

- **Auf „zugestellt“ vertrauen.** Die Zahl zählt auch Mails im Spamordner mit.
- **Zustellprobleme sind immer die der anderen.** Anbieter ändern ihre Filter laufend. Auch gute Absender sollten regelmäßig prüfen.
- **Probleme bei einem Anbieter ignorieren.** Landet die Mail bei GMX mehrfach im Spam, betrifft das schnell einen großen Teil des Verteilers.
- **Nur auf Umsatz schauen.** Eine Kampagne kann Umsatz bringen und trotzdem bei einem Teil der Empfänger nie ankommen. Der Umsatz könnte dann deutlich höher sein.

## Was ich davon halte

Zustellbarkeit ist das unbeliebteste Thema im E-Mail-Marketing, weil es nach Technik klingt und keine schönen Ergebnisse liefert. Dabei entscheidet es über alles andere: Jede Optimierung an Betreff, Inhalt oder Gestaltung ist wertlos für die Empfänger, bei denen die Mail im Spam landet.

Seit 2024 ist das Thema zudem keine Kür mehr. SPF, DKIM, DMARC und die Abmeldung per Klick sind für größere Versender Pflicht. Mein Rat für alle, die das noch nicht geprüft haben: einmal die Originalnachricht in Gmail öffnen und nachsehen, ob alle drei Prüfungen bestanden sind. Das dauert fünf Minuten und zeigt sofort, ob es ein Grundproblem gibt.

Weitere Artikel findest du im Handbuch-Kapitel [E-Mail-Marketing](/thema/e-mail-marketing/).

*Quellen: [Google: Richtlinien für E-Mail-Absender](https://support.google.com/a/answer/81126?hl=de); [Validity übernimmt Return Path](https://www.validity.com/news/validity-to-acquire-return-path/); [Telekom: Verkauf von t-online.de an Ströer](https://www.telekom.com/de/medien/medieninformationen/detail/deutsche-telekom-veraeussert-t-online-de-und-interactivemedia-an-stroeer-349204). Dieser Artikel fasst fünf frühere Beiträge des Blogs zu Zustellbarkeit, Postfachanbietern und IP-Adressen zusammen.*
