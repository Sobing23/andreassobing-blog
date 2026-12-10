---
title: "Varianz und Standardabweichung einfach erklärt, mit Beispiel aus dem Marketing"
seoTitle: "Varianz und Standardabweichung einfach erklärt"
slug: "varianz-und-standardabweichung-warum-diese-statistischen-kennzahlen-wichtig-sind"
date: 2023-08-31T15:21:49
updated: 2026-12-10T20:00:00
description: "Varianz und Standardabweichung Schritt für Schritt: was Streuung bedeutet, die Formeln, ein Rechenbeispiel mit zwei Onlineshops, der Unterschied zwischen Stichprobe und Grundgesamtheit, wofür du die Kennzahlen im Marketing brauchst und wer die Begriffe geprägt hat."
image: "/wp-content/uploads/2023/08/digital-marketing-1433427_6401.jpg"
category: "marketing"
vgwort: "https://vg09.met.vgwort.de/na/978d7e1d06754416bebc2277f95096a7"
tags:
  - "Statistik"
  - "Standardabweichung"
  - "Varianz"
wpId: 5272
---

Zwei Onlineshops verkaufen im Schnitt 100 Artikel am Tag. Beim einen schwanken die Verkäufe kaum, beim anderen geht es zwischen 50 und 150 hin und her. Der Durchschnitt ist gleich, das Geschäft ist es nicht. Varianz und Standardabweichung messen genau diesen Unterschied: wie stark Werte um ihren Durchschnitt streuen.

## Die Begriffe

**Varianz:** der Durchschnitt der quadrierten Abweichungen vom Mittelwert. Durch das Quadrieren zählen große Abweichungen stärker, und positive und negative Abweichungen heben sich nicht auf.

**Standardabweichung:** die Wurzel aus der Varianz. Sie hat dieselbe Einheit wie die Daten, also Artikel, Euro oder Klicks, und ist deshalb leichter zu deuten.

Den Begriff Standardabweichung prägte der Statistiker Karl Pearson 1893, den Begriff Varianz Ronald Fisher 1918.

## Die Formeln

Für eine Stichprobe mit n Werten:

**Varianz s² = Summe aller (Wert − Mittelwert)² ÷ (n − 1)**

**Standardabweichung s = Wurzel aus s²**

Geteilt wird durch n − 1 statt n, wenn die Werte eine Stichprobe aus einer größeren Gesamtheit sind. Das gleicht aus, dass eine Stichprobe die Streuung sonst etwas unterschätzt. Liegen alle Werte vor, etwa alle Verkäufe eines Monats, kann man durch n teilen. Bei kleinen Datenmengen macht das einen spürbaren Unterschied, bei großen kaum.

## Ein Rechenbeispiel

![Zwei Onlineshops mit durchschnittlich 100 Verkäufen am Tag: Shop A schwankt zwischen 80 und 120 und hat eine Standardabweichung von rund 16, Shop B schwankt zwischen 50 und 150 und hat eine Standardabweichung von rund 45.](/wp-content/uploads/2026/12/standardabweichung-zwei-shops.jpg)

Verkäufe an fünf Tagen:

| Tag | Shop A | Abweichung² | Shop B | Abweichung² |
| --- | --- | --- | --- | --- |
| 1 | 100 | 0 | 60 | 1.600 |
| 2 | 120 | 400 | 140 | 1.600 |
| 3 | 80 | 400 | 100 | 0 |
| 4 | 110 | 100 | 150 | 2.500 |
| 5 | 90 | 100 | 50 | 2.500 |
| **Summe** | 500 | 1.000 | 500 | 8.200 |

Beide Mittelwerte liegen bei 100.

- **Shop A:** Varianz 1.000 ÷ 4 = 250, Standardabweichung rund 16
- **Shop B:** Varianz 8.200 ÷ 4 = 2.050, Standardabweichung rund 45

Shop B ist fast dreimal so unberechenbar. Für Lager, Personal und Planung ist das ein großer Unterschied.

## Wofür du das im Marketing brauchst

- **Planung:** Wer die Streuung kennt, plant Lager und Personal mit Puffer statt nur mit dem Durchschnitt.
- **Auffälligkeiten erkennen:** Ein Tag, der mehr als zwei Standardabweichungen vom Mittelwert entfernt liegt, verdient einen genaueren Blick.
- **Tests bewerten:** Ob der Unterschied in einem [A/B-Test](/a-b-test-im-e-mail-marketing/) echt oder Zufall ist, hängt von der Streuung ab. Bei starker Streuung braucht man mehr Daten.
- **Kampagnen vergleichen:** Zwei Kampagnen mit gleichem Durchschnitt können sehr unterschiedlich zuverlässig sein.
- **Umfragen auswerten:** Eine niedrige Standardabweichung bei einer Bewertungsfrage zeigt, dass sich die Befragten einig sind.

## Eine Faustregel

Bei Daten, die ungefähr normalverteilt sind, liegen etwa 68 Prozent der Werte innerhalb einer Standardabweichung um den Mittelwert und etwa 95 Prozent innerhalb von zwei. Viele Marketingdaten sind allerdings nicht normalverteilt, etwa Umsätze pro Kunde, bei denen wenige Kunden sehr viel kaufen. Dann ist die Regel nur ein grober Anhaltspunkt.

## Was ich davon halte

Ich würde zu jedem Durchschnitt die Standardabweichung mitschauen. Ein Durchschnitt allein verschweigt, wie zuverlässig er ist, und viele Fehlentscheidungen entstehen, weil Schwankungen für Trends gehalten werden.

In Tabellenprogrammen geht das schnell: In Excel und Google Sheets berechnet STABW.S die Standardabweichung einer Stichprobe. Für größere Auswertungen gibt es Statistikprogramme wie [SPSS](/einfuehrung-in-datenanalysetools-dein-leitfaden-zu-spss/).

Weitere Artikel findest du im Handbuch-Kapitel [Marktforschung](/thema/marktforschung/).

*Quellen: MacTutor History of Mathematics, [Karl Pearson](https://mathshistory.st-andrews.ac.uk/Biographies/Pearson/); Ronald A. Fisher, The Correlation between Relatives on the Supposition of Mendelian Inheritance, 1918; Ludwig Fahrmeir u. a., Statistik: Der Weg zur Datenanalyse, Springer.*
