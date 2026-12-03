---
title: "E-Mail-Adressen verifizieren: So hältst du deinen Verteiler sauber"
seoTitle: "E-Mail-Adressen verifizieren: Ablauf, Tools, Regeln"
slug: "so-geht-die-e-mail-adressen-verifizierung"
date: 2022-10-28T15:56:39
updated: 2026-12-03T19:40:00
description: "Wie die Verifizierung von E-Mail-Adressen funktioniert: Prüfschritte von Syntax bis Postfach, Prüfung bei der Anmeldung und für bestehende Listen, Double-Opt-in, Anforderungen von Gmail und Yahoo, Datenschutz bei externen Diensten und typische Fehler."
image: "/wp-content/uploads/2022/10/Wie-kannst-du-E-Mail-adressen1.png"
category: "email-marketing"
vgwort: "https://vg09.met.vgwort.de/na/1d027ee40259418da539865a9e058187"
tags:
  - "E-Mail-Marketing"
  - "Zustellbarkeit"
  - "Datenqualität"
wpId: 4052
---

Ein Newsletter kann nur wirken, wenn er ankommt. Ungültige, vertippte oder längst aufgegebene Adressen führen zu Bounces, und eine hohe Bounce-Rate signalisiert Postfachanbietern, dass ein Absender seine Liste nicht pflegt. Die Folge: Auch Mails an gültige Adressen landen häufiger im Spam. Die **Verifizierung von E-Mail-Adressen** prüft, ob eine Adresse existiert und erreichbar ist, bevor du an sie sendest. Für die Qualität deiner Verteilerliste und die Zustellbarkeit ist es wichtig, nicht nur aktuelle, sondern vor allem korrekte Adressen zu haben.

<div class="video" data-provider="youtube" data-id="NiH1-5XcG1A"></div>

## Die Prüfschritte

Verifizierungsdienste prüfen eine Adresse meist in mehreren Stufen:

| Schritt | was geprüft wird | Beispiel für einen Fehler |
| --- | --- | --- |
| **Syntax** | Ist die Adresse formal korrekt? | „anna.mueller@@beispiel.de“, fehlender Punkt in der Domain |
| **Tippfehler** | Ähnelt die Domain einem bekannten Anbieter? | „gmial.com“ statt „gmail.com“ |
| **Domain** | Gibt es die Domain, und ist sie für den Mailempfang eingerichtet? | Domain ohne Mailserver |
| **Postfach** | Antwortet der Mailserver, dass dieses Postfach existiert? | Mitarbeiterin hat das Unternehmen verlassen |
| **Wegwerfadressen** | Stammt die Adresse von einem Dienst für kurzlebige Postfächer? | Adresse, die nach zehn Minuten verfällt |
| **Rollenadressen** | Ist es eine Sammeladresse wie info@ oder vertrieb@? | erreicht oft niemanden persönlich |
| **Catch-all** | Nimmt der Server Mails an jede beliebige Adresse an? | Ergebnis unsicher, Postfach nicht eindeutig prüfbar |
| **Risiko** | Ist die Adresse als Spamfalle oder für Beschwerden bekannt? | Adresse, die nur dazu dient, unsaubere Listen zu entlarven |

Das Ergebnis ist meist eine Einteilung in gültig, ungültig, riskant und unbekannt. Ungültige Adressen entfernst du, riskante prüfst du gesondert oder sendest an sie vorsichtiger.

## Wann du verifizieren solltest

**Bei der Anmeldung.** Am besten verhinderst du ungültige Adressen, bevor sie in die Liste kommen. Viele Formulare und E-Mail-Dienste bieten eine Prüfung in Echtzeit an, die etwa „gmial.com“ erkennt und eine Korrektur vorschlägt. Wie ein gutes Anmeldeformular aufgebaut ist, beschreibt der Artikel [Der richtige Aufbau des Verteilers](/der-richtige-aufbau-des-verteilers-fuer-deine-newsletter/).

**Für bestehende Listen.** Externe Dienstleister wie BriteVerify oder ZeroBounce prüfen ganze Listen: Du lädst die Adressen hoch und erhältst sie mit Bewertung zurück. Das lohnt sich vor allem:

- bevor du eine Liste nach langer Pause wieder anschreibst
- nach dem Umzug zu einem neuen E-Mail-Dienst
- wenn die Bounce-Rate auffällig steigt
- regelmäßig, etwa einmal im Jahr, bei großen Listen

**Laufend.** Viele E-Mail-Dienste entfernen Adressen nach einem Hard Bounce automatisch. Der Unterschied zwischen dauerhaften und vorübergehenden Zustellfehlern wird im Artikel [Hard Bounces und Soft Bounces](/hard-bounces-und-soft-bounces/) erklärt.

## Verifizierung und Double-Opt-in

Die technische Prüfung zeigt nur, ob ein Postfach existiert, nicht, ob die Person dort wirklich deinen Newsletter wollte. Dafür ist das **Double-Opt-in** da: Nach der Anmeldung kommt eine Mail mit Bestätigungslink, und erst nach dem Klick wird die Adresse eingetragen. In Deutschland ist das der übliche Weg, eine Einwilligung nachweisbar zu machen. Das ist keine Rechtsberatung. Beides ergänzt sich: Die Verifizierung fängt Tippfehler sofort ab, das Double-Opt-in bestätigt die Person.

## Warum das wichtiger geworden ist

Seit Februar 2024 stellen Google und Yahoo strengere Anforderungen an Absender, die viele Mails an ihre Nutzer schicken. Dazu gehören eine Authentifizierung der Absenderdomain mit SPF, DKIM und DMARC, eine Abmeldung mit einem Klick und eine niedrige Beschwerderate. Wer an viele ungültige Adressen sendet, verschlechtert seine Werte zusätzlich. Mehr dazu im Artikel [Zustellbarkeit verbessern](/zustellbarkeit-deiner-mails-verbessern/).

## Datenschutz bei externen Diensten

Wer eine Adressliste bei einem Verifizierungsdienst hochlädt, gibt personenbezogene Daten weiter. In der Regel ist dafür ein Vertrag zur Auftragsverarbeitung nach Artikel 28 DSGVO nötig, und du solltest prüfen, wo der Anbieter die Daten verarbeitet. Anbieter mit Sitz und Servern in der EU machen das einfacher. Das ist keine Rechtsberatung.

## Typische Fehler

- **Gekaufte Listen verifizieren.** Eine gültige Adresse bedeutet keine Einwilligung. Gekaufte Adressen gehören gar nicht in den Verteiler.
- **Riskante Adressen ungeprüft löschen.** Catch-all-Adressen bei Unternehmen können wertvolle Kontakte sein. Besser in einer eigenen Gruppe vorsichtig anschreiben.
- **Nur einmal prüfen.** Adressen veralten, etwa durch Jobwechsel. Inaktive Empfänger solltest du zusätzlich nach einer Weile gezielt reaktivieren oder entfernen.
- **Die Ursache übersehen.** Viele ungültige Adressen deuten oft auf ein Problem im Anmeldeformular hin, etwa fehlende Tippfehlerprüfung oder Spam-Anmeldungen durch Bots.

## Was ich davon halte

Die Verifizierung ist kein spannendes Thema, aber eines mit großer Wirkung. Ein sauberer Verteiler ist die Grundlage für alles andere im E-Mail-Marketing: Betreffzeilen und schöne Gestaltung helfen nichts, wenn die Mail im Spam landet.

Am meisten bringt aus meiner Sicht die Prüfung bei der Anmeldung. Sie kostet wenig und verhindert, dass Fehler überhaupt in die Liste kommen. Die Prüfung ganzer Listen würde ich gezielt einsetzen, etwa vor einem Neustart, statt sie als Routine zu verkaufen.

Weitere Artikel findest du im Handbuch-Kapitel [E-Mail-Marketing](/thema/e-mail-marketing/).

*Quellen: [Google: Richtlinien für E-Mail-Absender](https://support.google.com/a/answer/81126?hl=de); [Art. 28 DSGVO](https://dsgvo-gesetz.de/art-28-dsgvo/).*
