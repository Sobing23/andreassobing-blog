---
title: "Aufbau einer E-Mail-Adresse: Lokaler Teil, @ und Domain erklärt"
seoTitle: "Aufbau einer E-Mail-Adresse: Teile, Regeln, Beispiele"
slug: "aufbau-der-e-mail-adresse"
date: 2022-12-12T14:50:44
updated: 2026-12-10T12:00:00
description: "Wie eine E-Mail-Adresse aufgebaut ist: lokaler Teil, @-Zeichen und Domain, welche Zeichen erlaubt sind, was Groß- und Kleinschreibung bedeutet, was Plus-Adressen und Rollenadressen sind und was das für Anmeldeformulare und Newsletter-Verteiler heißt."
image: "/wp-content/uploads/2022/12/cog-wheels-g5d1684b8f_6401.jpg"
category: "email-marketing"
vgwort: "https://vg06.met.vgwort.de/na/daf919495b42408eb419bbfa092116bf"
tags:
  - "E-Mail-Adresse"
  - "E-Mail-Marketing"
  - "Verteiler"
wpId: 4205
---

Jede E-Mail-Adresse besteht aus zwei Teilen, die durch das @-Zeichen getrennt sind: vorn der lokale Teil, hinten die Domain. Das klingt banal, hat aber Folgen für jeden, der einen Newsletter-Verteiler aufbaut. Fehler im Anmeldeformular, doppelte Kontakte und falsche Anreden haben oft mit dem Aufbau der Adresse zu tun.

<div class="video" data-provider="youtube" data-id="3HQnkRn_QzQ"></div>

## Die drei Bestandteile

![Aufbau einer E-Mail-Adresse am Beispiel anna.meier+news@beispiel-firma.de: Der lokale Teil anna.meier+news bestimmt das Postfach, das @-Zeichen trennt, die Domain beispiel-firma.de bestimmt den Mailserver. Der Zusatz +news ist eine Plus-Adresse, die im selben Postfach landet.](/wp-content/uploads/2026/12/aufbau-e-mail-adresse.jpg)

**Lokaler Teil.** Er steht vor dem @ und bezeichnet das Postfach beim jeweiligen Anbieter, etwa „anna.meier“. Erlaubt sind Buchstaben, Ziffern und einige Sonderzeichen wie Punkt, Bindestrich, Unterstrich und Pluszeichen. Der technische Standard RFC 5321 erlaubt bis zu 64 Zeichen.

**@-Zeichen.** Es trennt Postfach und Domain. Ray Tomlinson hat es 1971 für die erste E-Mail zwischen zwei Computern im ARPANET gewählt, weil es in Namen praktisch nie vorkam. Mehr dazu im Artikel über die [Entstehung der E-Mail](/die-entstehung-der-e-mail-und-dem-e-mail-marketing/).

**Domain.** Sie steht nach dem @ und sagt, welcher Mailserver für die Adresse zuständig ist, etwa „gmail.com“ oder „beispiel-firma.de“. Die Domain besteht aus dem Namen und der Endung, der Top-Level-Domain wie .de oder .com. Welcher Server die Mails tatsächlich annimmt, steht in einem Eintrag im DNS der Domain, dem MX-Eintrag.

## Was an der Adresse erkennbar ist

- **Freemail oder Firma.** Adressen bei Gmail, GMX, Web.de oder Outlook.com sind meist privat. Adressen mit eigener Firmendomain sind meist beruflich. Im B2B-Marketing hilft das bei der Segmentierung.
- **Persönlich oder Rolle.** Rollenadressen wie info@, kontakt@ oder vertrieb@ werden oft von mehreren Menschen gelesen. Eine persönliche Anrede passt dort schlecht.
- **Plus-Adressen.** Manche Anbieter, etwa Gmail, stellen Mails an „anna.meier+news@...“ in dasselbe Postfach zu wie an „anna.meier@...“. Nutzer setzen das bewusst ein, um Anmeldungen zu sortieren.

## Groß- und Kleinschreibung

Die Domain unterscheidet nicht zwischen Groß- und Kleinschreibung. Beim lokalen Teil dürfte sie laut Standard theoretisch eine Rolle spielen, in der Praxis ignorieren fast alle Anbieter sie. Für deinen Verteiler heißt das: Speichere Adressen einheitlich klein, sonst entstehen doppelte Kontakte wie „Anna.Meier@...“ und „anna.meier@...“.

## Was das für Anmeldeformulare bedeutet

1. **Einfach prüfen.** Ein @, davor etwas, danach eine Domain mit Punkt. Mehr ist im Formular kaum sinnvoll.
2. **Nicht zu streng sein.** Pluszeichen, Bindestriche und neue Endungen wie .berlin oder .shop sind gültig. Wer sie ablehnt, verliert Anmeldungen.
3. **Tippfehler vorschlagen.** Manche Tools erkennen „gmial.com“ und fragen: „Meintest du gmail.com?“ Die Entscheidung sollte beim Nutzer bleiben.
4. **Double-Opt-in nutzen.** Erst die Bestätigung über einen Link zeigt, dass die Adresse existiert und der Inhaber sie selbst eingetragen hat. In Deutschland ist das für Newsletter ohnehin der übliche Weg, um eine Einwilligung nachweisen zu können.
5. **Bounces auswerten.** Adressen, die dauerhaft nicht zustellbar sind, gehören aus dem Verteiler. Wie das geht, erklärt der Artikel über [Hard Bounces und Soft Bounces](/hard-bounces-und-soft-bounces/).

## Ein Beispiel

In einem Verteiler mit 8.000 Kontakten stecken bei einer Prüfung:

| Befund | Anzahl | Maßnahme |
| --- | --- | --- |
| doppelte Adressen durch Großschreibung | 140 | zusammenführen, Adressen klein speichern |
| Tippfehler bei Freemail-Domains | 35 | löschen, Formular mit Vorschlägen ergänzen |
| Rollenadressen | 410 | eigene Anrede ohne Namen |
| Plus-Adressen | 60 | unverändert lassen |

## Was ich davon halte

Der Aufbau der Adresse ist kein spannendes Thema, aber er wirkt sich direkt auf die Qualität des Verteilers aus. Viele Probleme mit Zustellbarkeit und Dubletten lassen sich mit einfachen Regeln vermeiden: tolerante Prüfung im Formular, einheitliche Speicherung und Double-Opt-in.

Ich würde vor allem vor zu strengen Prüfregeln warnen. Sie sehen nach Datenqualität aus, kosten aber echte Anmeldungen von Menschen, die eine ungewöhnliche, aber völlig gültige Adresse haben. Wie du den Verteiler insgesamt aufbaust, steht im Artikel zum [Aufbau des Verteilers](/der-richtige-aufbau-des-verteilers-fuer-deine-newsletter/).

Weitere Artikel findest du im Handbuch-Kapitel [E-Mail-Marketing](/thema/e-mail-marketing/).

*Quellen: IETF, [RFC 5321: Simple Mail Transfer Protocol](https://www.rfc-editor.org/rfc/rfc5321), 2008; IETF, [RFC 5322: Internet Message Format](https://www.rfc-editor.org/rfc/rfc5322), 2008.*
