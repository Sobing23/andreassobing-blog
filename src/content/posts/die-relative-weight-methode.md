---
title: "Relative-Weight-Analyse: Welcher Kanal trägt wie viel zum Ergebnis bei?"
seoTitle: "Relative-Weight-Analyse: Methode, Beispiel, Grenzen"
slug: "die-relative-weight-methode"
date: 2024-05-10T13:32:02
updated: 2026-11-30T16:00:00
description: "Die Relative-Weight-Analyse verteilt die erklärte Varianz einer Regression auf korrelierte Einflussgrößen. Mit Rechenbeispiel, Grenzen und der Abgrenzung zu Wiegers."
image: "/wp-content/uploads/2026/11/relative-weight-titelbild.jpg"
category: "marketing"
vgwort: "https://vg08.met.vgwort.de/na/6e798248ac2a47118fb214d30a063f01"
wpId: 6367
---

Unter dem Namen „Relative Weight“ laufen zwei Methoden, die nichts miteinander zu tun haben. Die eine ist ein statistisches Verfahren, das zeigt, wie stark einzelne Einflussgrößen zu einem Ergebnis beitragen. Die andere ist ein Rechenschema, mit dem du Vorhaben in eine Reihenfolge bringst. Dieser Artikel behandelt die erste. Damit du nicht im falschen Text landest, steht die Abgrenzung gleich am Anfang.

## Zwei Methoden, ein Name

| | Relative-Weight-Analyse | Relative Weighting nach Wiegers |
| --- | --- | --- |
| Frage | Welche Einflussgröße erklärt wie viel vom Ergebnis? | Welches Vorhaben kommt zuerst? |
| Herkunft | Jeff W. Johnson, 2000, Statistik | Karl Wiegers, 1999, Anforderungsmanagement |
| Grundlage | gemessene Daten über viele Wochen oder Fälle | Schätzungen des Teams auf einer Skala von 1 bis 9 |
| Rechnung | Zerlegung von R² einer Regression | Wert geteilt durch Kosten und Risiko |
| Ergebnis | Anteil jeder Größe an der erklärten Varianz | Rangfolge der Vorhaben |
| Blickrichtung | zurück: was hat gewirkt | nach vorn: was tun wir als Nächstes |

Suchst du das Priorisierungsverfahren, bei dem Nutzen, Schaden bei Fehlen, Kosten und Risiko bewertet werden, dann findest du es in meinem Überblick über [Priorisierungsmethoden](/wie-du-die-richtigen-priorisierungs-frameworks-fuer-dein-marketing-auswaehlst/) im Abschnitt „Relative Weighting“. Alles Weitere hier dreht sich um die Statistik.

![Zwei Methoden mit ähnlichem Namen: die statistische Relative-Weight-Analyse und Relative Weighting nach Wiegers im Vergleich](/wp-content/uploads/2026/11/relative-weight-abgrenzung.jpg)

## Was die Relative-Weight-Analyse leistet

Stell dir vor, du willst wissen, welche Kanäle deinen Wochenumsatz treiben. Du rechnest eine multiple Regression mit den Ausgaben für Newsletter, Suchanzeigen, Social Ads und Display als Einflussgrößen. Das Modell erklärt einen Teil der Schwankungen im Umsatz, ausgedrückt im Bestimmtheitsmaß R². Die naheliegende Frage lautet: Wie viel davon geht auf welchen Kanal zurück?

Die Regressionskoeffizienten beantworten diese Frage schlecht, sobald die Einflussgrößen untereinander zusammenhängen. Im Marketing ist das der Normalfall. Wer in einer Woche mehr für Social Ads ausgibt, erhöht oft auch Display und Suche, weil alle drei an derselben Kampagne hängen. Die Regression kann dann nicht sauber trennen, welcher Kanal was bewirkt hat. Sie schreibt den gemeinsamen Anteil einem Kanal zu und lässt den anderen fast leer ausgehen. Koeffizienten werden instabil und können sogar das Vorzeichen wechseln.

Genau für diesen Fall hat Jeff W. Johnson im Jahr 2000 die Relative-Weight-Analyse vorgeschlagen. Sie verteilt R² so auf die Einflussgrößen, dass auch der gemeinsam erklärte Anteil nach einer festen Regel aufgeteilt wird. Die Gewichte sind nie negativ und ergeben zusammen genau R². Deshalb lassen sie sich als Anteile lesen: Dieser Kanal steht für 30 Prozent dessen, was das Modell erklärt.

Scott Tonidandel und James LeBreton haben das Verfahren 2011 als Ergänzung zur Regression empfohlen und später mit RWA-Web ein kostenloses Werkzeug dafür veröffentlicht. Wichtig ist das Wort Ergänzung. Die Analyse ersetzt die Regression nicht, sie macht deren Ergebnis lesbarer.

## So funktioniert die Rechnung

Du musst die Mathematik nicht selbst ausführen, solltest aber wissen, was passiert.

1. Aus den zusammenhängenden Einflussgrößen wird ein Satz neuer Größen gebildet, die untereinander nicht mehr zusammenhängen und den ursprünglichen so ähnlich wie möglich sind.
2. Das Ergebnis, etwa der Umsatz, wird auf diese neuen Größen regressiert. Weil sie unabhängig sind, lässt sich die erklärte Varianz hier eindeutig aufteilen.
3. Die Anteile werden auf die ursprünglichen Größen zurückgerechnet. Jede bekommt ein Gewicht.
4. Die Gewichte werden durch R² geteilt. So erhältst du Prozentanteile, die zusammen 100 ergeben.

Eine verwandte Methode ist die Dominanzanalyse. Sie rechnet alle denkbaren Teilmodelle durch und mittelt, was jede Größe zusätzlich erklärt. Die Ergebnisse beider Verfahren liegen in der Regel sehr nah beieinander. Bei vielen Einflussgrößen wird die Dominanzanalyse aber aufwendig, weil sich die Zahl der Modelle mit jeder Größe verdoppelt. Die Relative-Weight-Analyse kommt ohne diesen Aufwand aus.

## Ein Rechenbeispiel

Das folgende Beispiel ist konstruiert, die Zahlen sind aber tatsächlich nach Johnsons Verfahren gerechnet. Ein Onlinehändler betrachtet vier Kanäle. Suchanzeigen, Social Ads und Display hängen untereinander deutlich zusammen, mit Korrelationen zwischen 0,5 und 0,65. Der Newsletter läuft weitgehend unabhängig davon. Das Modell erklärt 43 Prozent der Umsatzschwankungen.

| Kanal | Korrelation mit dem Umsatz | Regressionskoeffizient (Beta) | Anteil an der erklärten Varianz |
| --- | --- | --- | --- |
| Suchanzeigen | 0,55 | 0,31 | 34,5 % |
| Newsletter | 0,45 | 0,30 | 29,6 % |
| Social Ads | 0,50 | 0,21 | 23,5 % |
| Display | 0,40 | 0,05 | 12,4 % |

![Rechenbeispiel mit vier Kanälen: Regressionskoeffizienten und Anteile an der erklärten Varianz nach der Relative-Weight-Analyse im Vergleich](/wp-content/uploads/2026/11/relative-weight-beispiel.jpg)

Zwei Dinge fallen auf. Display hat ein Beta von 0,05. Wer nur auf die Koeffizienten schaut, hält den Kanal für wirkungslos und streicht ihn. Die Analyse weist ihm aber gut zwölf Prozent der erklärten Varianz zu. Der Grund: Display hängt eng mit Social Ads und Suche zusammen, und die Regression hat den gemeinsamen Anteil fast vollständig den beiden anderen gutgeschrieben.

Zweitens liegen Newsletter und Suchanzeigen beim Beta fast gleichauf. In den Anteilen hat die Suche einen klaren Vorsprung, weil sie zusätzlich an dem beteiligt ist, was die drei bezahlten Kanäle gemeinsam erklären.

Das Beispiel zeigt auch, was die Analyse nicht sagt. Zwölf Prozent für Display heißt nicht, dass zwölf Prozent des Umsatzes von Display stammen. Es heißt, dass Display zwölf Prozent dessen erklärt, was das Modell an Schwankungen erklärt. Und das Modell erklärt hier weniger als die Hälfte.

## Vorgehen in fünf Schritten

1. **Frage und Modell festlegen.** Bestimme vorab das Ergebnis und die Einflussgrößen. Die Analyse ist kein Verfahren, um Variablen auszuwählen. Sie bewertet die Größen, die du hineingibst.
2. **Daten sammeln.** Du brauchst viele Beobachtungen. Als Faustregel nennt die Dokumentation des R-Pakets rwa mindestens 10 bis 15 Beobachtungen je Einflussgröße und insgesamt mehr als 100. Bei Wochendaten sind das rund zwei Jahre.
3. **Regression rechnen und prüfen.** Erklärt das Modell kaum etwas, sind auch die Anteile wenig wert. Ein hoher Anteil an einem winzigen R² ist ein kleiner Befund.
4. **Gewichte berechnen.** Das geht mit RWA-Web im Browser oder in R mit den Paketen rwa und relaimpo. Lass dir Konfidenzintervalle per Bootstrapping ausgeben.
5. **Ergebnis einordnen.** Prüfe, ob sich die Gewichte wirklich unterscheiden. Überlappen die Intervalle zweier Kanäle, ist die Rangfolge zwischen ihnen nicht gesichert.

Die Grundlagen dazu findest du in meinen Beiträgen zu [Statistik in der Marktforschung](/die-macht-der-zahlen-statistik-in-der-marktforschung/) und zu [Varianz und Standardabweichung](/varianz-und-standardabweichung-warum-diese-statistischen-kennzahlen-wichtig-sind/).

## Grenzen der Methode

**Sie zeigt keine Ursachen.** Die Gewichte beschreiben Zusammenhänge in den Daten. Tonidandel und LeBreton betonen selbst, dass sie keine kausalen Indikatoren sind und nicht ohne Weiteres vorgeben, was zu tun ist. Wenn du im Advent mehr wirbst und im Advent mehr verkaufst, bekommt die Werbung ein hohes Gewicht, auch wenn die Saison den Umsatz treibt.

**Zusammenhänge zwischen den Größen verschwinden nicht.** Die Analyse geht besser damit um als die Koeffizienten, löst das Problem aber nicht auf. Messen zwei Größen fast dasselbe, teilen sie sich ihren Beitrag, und jede wirkt für sich klein. Dann ist es sinnvoller, sie zusammenzufassen oder eine wegzulassen.

**Kleine Unterschiede bedeuten wenig.** Weil die Gewichte zusammen R² ergeben, hängen sie voneinander ab. Ob ein Kanal bei 23 oder 26 Prozent liegt, entscheidet oft der Zufall der Stichprobe.

**Das Modell ist einfach.** Die übliche Form unterstellt lineare Zusammenhänge. Dass Werbung nachwirkt oder dass der zehnte Euro weniger bringt als der erste, bildet sie nicht ab. Dafür ist [Marketing Mix Modeling](/marketing-mix-modeling/) gebaut.

**Sie ist umstritten.** Es gibt methodische Kritik an der mathematischen Herleitung. Für die Praxis heißt das: Nutze die Gewichte als Lesehilfe und nicht als exakte Messung.

## Wann sich die Analyse lohnt

Im Marketing passt die Methode gut zu Treiberanalysen. Typische Fragen sind: Welche Leistungsmerkmale hängen am stärksten mit der Kundenzufriedenheit zusammen? Welche Imagedimensionen mit der Kaufabsicht? Welche Eigenschaften eines Newsletters mit der Klickrate? Befragungsdaten liefern schnell genug Fälle, und die Merkmale hängen fast immer untereinander zusammen.

Für die Verteilung des Kanalbudgets ist sie nur ein erster Blick. Für einzelne Kundenpfade ist die [Attribution](/attribution-so-kannst-du-den-erfolg-deiner-marketing-kampagnen-messen/) zuständig, für die Wirkung von Budgets über die Zeit das Marketing Mix Modeling. Die sicherste Antwort auf die Frage, ob ein Kanal wirkt, gibt weiterhin ein Experiment, bei dem du ihn in einer Region oder für eine Gruppe abschaltest.

## Was ich davon halte

Die Relative-Weight-Analyse ist ein gutes Werkzeug für ein enges Einsatzfeld. Sie korrigiert einen Fehler, den ich für verbreitet halte: Koeffizienten einer Regression als Rangliste der Wichtigkeit zu lesen. Das Beispiel mit Display zeigt, wie leicht daraus eine falsche Streichung wird.

Skeptisch bin ich bei dem Versprechen, damit das Budget zu verteilen. Die Anteile sehen aus wie eine Antwort auf die Frage, wohin das Geld soll. Sie beschreiben aber nur, was in der Vergangenheit zusammen aufgetreten ist. Wer daraus ableitet, dass ein Kanal mit 35 Prozent Anteil auch 35 Prozent des Budgets bekommen sollte, verwechselt Beschreibung mit Empfehlung. Dazu kommt die Datenmenge. Zwei Jahre saubere Wochendaten ohne große Brüche bei Sortiment, Preisen und Tracking haben die wenigsten Teams.

Mein Rat: Nutze die Methode für Befragungen und Treiberanalysen, dort spielt sie ihre Stärke aus. Bei Kanälen nimm sie als Hinweis, welche Annahme du als Nächstes mit einem Test prüfen solltest.

*Quellen: Jeff W. Johnson, „A Heuristic Method for Estimating the Relative Weight of Predictor Variables in Multiple Regression“, Multivariate Behavioral Research 35 (1), 2000; Scott Tonidandel und James M. LeBreton, „[Relative Importance Analysis: A Useful Supplement to Regression Analysis](https://doi.org/10.1007/s10869-010-9204-3)“, Journal of Business and Psychology 26 (1), 2011; dieselben, „[RWA Web: A Free, Comprehensive, Web-Based, and User-Friendly Tool for Relative Weight Analyses](https://doi.org/10.1007/s10869-014-9351-z)“, Journal of Business and Psychology 30 (2), 2015; Dokumentation des R-Pakets [rwa](https://cran.r-project.org/web/packages/rwa/index.html); Karl Wiegers, „First Things First: Prioritizing Requirements“, 1999.*
