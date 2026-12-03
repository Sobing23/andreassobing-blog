#!/usr/bin/env python3
"""
Prüft die gebaute Seite gegen den WordPress-Export.

Aufruf:
    python3 -I check_site.py <dist-ordner> <report.json> <zaehlmarken.csv>

Prüfungen:
  1. Jede alte Adresse (Beiträge + Seiten) existiert in der neuen Seite (oder ist bewusst umgeleitet)
  2. VG-Wort: jede öffentliche Zählmarke ist im Artikel eingebaut, keine private Zählmarke im Code
  3. Interne Links zeigen auf existierende Seiten
  4. Bildverweise unter /wp-content/uploads/ (Liste der benötigten Dateien; Existenz, sobald Bilder da sind)
"""
import csv
import json
import re
import sys
from collections import Counter
from pathlib import Path
from urllib.parse import unquote, urlparse

REDIRECTED = {"cookie-richtlinie-eu": "/datenschutz/", "e-mail-marketing-guide": "/thema/e-mail-marketing/", "youtube": "/videos/", "die-4ps-fuer-deinen-marketing-mix": "/die-4ps-des-marketings-ein-umfassender-leitfaden-fuer-einsteiger/", "4ps-marketing-beispiele": "/die-4ps-des-marketings-ein-umfassender-leitfaden-fuer-einsteiger/", "das-aidas-modell-die-weiterentwicklung-eines-bekannten-modells": "/die-aida-formel-dein-schluessel-zum-erfolgreichen-marketing/", "mit-dem-jobs-to-be-done-modell-kundenbeduerfnisse-besser-verstehen": "/jobs-to-be-done-jtbd-fuer-die-kundenbeduerfnisse/", "phasen-der-customer-journey": "/die-customer-journey/", "kaufentscheidungsprozess-so-ticken-kunden": "/der-kaufentscheidungsprozess/", "mit-dem-aaker-modell-baust-du-eine-starke-marke-auf": "/aakers-5-dimensionen-modell/", "das-kapferer-identitaetsprisma": "/das-identitaetsprisma-von-kapferer/", "marktpositionierung-konkurrenz-schlagen": "/marktpositionierung-erfolg-planen/", "warum-du-eine-mission-und-vision-fuer-dein-unternehmen-benoetigst": "/mission-vs-vision-der-wegweiser-fuer-dein-unternehmen/", "die-kunst-einer-wirkungsvollen-vision-und-mission": "/mission-vs-vision-der-wegweiser-fuer-dein-unternehmen/", "wie-du-ein-effektives-unternehmensleitbild-erstellst": "/wieso-du-ein-unternehmensleitbild-benoetigst/", "das-7-s-modell-ein-umfassender-blick-auf-unternehmenserfolg": "/das-mckinsey-7-s-modell/", "balanced-scorecard-fuer-nachhaltigen-erfolg": "/balanced-scorecard-einfach-erklaert/", "warum-das-moderne-betriebsmodell-nutzen": "/warum-du-ein-modernes-betriebsmodell-fuer-dein-unternehmen-brauchst/", "okr-connected-strategic-implementation-stack": "/der-connected-strategic-stack/", "okrs-im-change-management": "/okr-im-change-management/", "preiselastizitaet-der-nachfrage": "/preiselastizitaet-der-nachfrage-ein-muss-fuer-jedes-marketing/", "diminishing-returns-das-gesetz-der-abnehmenden-ertraege-erklaert": "/ertragsgesetz-grundlagen-und-praktische-bedeutung/", "customer-lifecycle-clc": "/der-customer-life-cycle-im-ueberblick/", "wie-du-den-customer-lifetime-value-erhoehst": "/customer-lifetime-value-der-wert-deiner-kunden/", "ctr-vs-ctor": "/ctr-vs-cto-im-e-mail-marketing/", "click-to-open-rate-ctor-fuer-erfolgreiches-e-mail-marketing": "/ctr-vs-cto-im-e-mail-marketing/", "die-bedeutung-der-e-mail-personalisierung": "/e-mail-personalisierung-wie-du-deine-kunden-wirklich-erreichst/", "was-du-ueber-personalisierte-e-mails-wissen-musst": "/e-mail-personalisierung-wie-du-deine-kunden-wirklich-erreichst/", "warum-du-eine-pillar-page-auf-deiner-webseite-brauchst": "/effektive-inhalte-mit-pillar-seiten/", "kotters-8-schritte-modell-zur-steuerung-der-marketingveraenderungen": "/kotters-8-stufen-modell/", "kurt-lewins-phasenmodell": "/lewins-3-stufen-modell/", "zeitfresser-meeting-und-9-gegenmassnahmen": "/tipps-fuer-effektive-meetings/", "nachteile-der-okr-methode": "/vorteile-von-okr/", "smart-ziele-und-okrs": "/die-fuenf-kriterien-von-smart-zielen/", "okrs-und-strategie-eine-symbiotische-beziehung": "/okrs-strategie-zum-leben-erwecken/", "verteilerliste-auf-der-webseite-aufbauen": "/der-richtige-aufbau-des-verteilers-fuer-deine-newsletter/", "warenkorbabbruch-mit-simplen-mails-senken": "/warenkorbabbruch-verhindern-und-conversions-steigern/", "die-kunst-der-priorisierung-im-produktmanagement-ice-und-gist": "/wie-du-die-richtigen-priorisierungs-frameworks-fuer-dein-marketing-auswaehlst/", "wie-das-pareto-prinzip-dein-marketing-veraendert": "/das-pareto-prinzip-in-der-kundensegmentierung-anwenden/", "daten-fuer-die-segmentrierung": "/segmentierung-vorgehen-und-vorteile/", "deepl-write-dein-neuer-partner-fuer-effektives-content-erstellung": "/deepl-write-das-beste-kostenlose-tool-zum-umformulieren-und-verbessern-deiner-texte/", "dein-einstieg-in-chatgpt-anmeldung-und-nutzung-leicht-gemacht": "/was-ist-chatgpt/", "was-sind-denn-wirklich-okrs": "/was-sind-okrs/", "ein-umfassender-okr-leitfaden": "/was-sind-okrs/", "okrs-der-schluessel-zu-effektiver-zielsetzung-und-ergebnismessung": "/was-sind-okrs/", "okr-hilft-dir-bei-der-formulierung-der-unternehmensziele": "/was-sind-okrs/", "crm-die-macht-des-customer-relationship-management": "/crm-verstehen-was-ist-customer-relationship-management/", "kuenstliche-intelligenz-machine-learning-und-deep-learning-was-ist-der-unterschied": "/was-ist-eine-ki-kuenstliche-intelligenz/", "e-mail-marketing-2022": "/wie-du-unwiderstehliche-lead-magneten-fuer-dein-marketing-erstellst/", "e-mail-design-trends-2022-fuer-dein-marketing": "/wie-sieht-der-aufbau-des-newsletter-aus/", "wie-du-gewinnbringende-okrs-schreibst": "/effektive-okrs-schreiben/", "nuetzliche-okrs-wie-du-ziele-und-schluesselergebnisse-effektiv-einsetzt": "/effektive-okrs-schreiben/", "wie-man-okrs-erfolgreich-in-4-effektiven-schritten-implementiert": "/okr-erfolgreich-einfuehren/", "weitere-fragen-und-antworten-zu-okrs": "/haeufige-fragen-und-antworten-zu-okr/", "das-evolutionaere-okr-reifemodell": "/mit-evolutionaeren-okrs-arbeiten-ein-umfassender-leitfaden/", "mit-dem-operating-model-organisierst-du-dein-unternehmen-richtig-okr": "/warum-du-ein-modernes-betriebsmodell-fuer-dein-unternehmen-brauchst/", "ki-marketing-ein-tiefer-einblick": "/kuenstliche-intelligenz-fuer-dein-marketing/", "wasserfall-macht-mehr-aus-deinem-content": "/wasserfall-prinzip-macht-mehr-aus-deinem-content/", "mailstrecke-nach-dem-kauf": "/mehrstufige-e-mail-kampagnen/", "kampagnen-und-automatisierungen": "/mehrstufige-e-mail-kampagnen/", "mailkampagnen-fuer-black-friday-und-cyber-monday": "/e-mail-kampagnen-zu-weihnachten/", "silvester-mailkampagnen": "/e-mail-kampagnen-zu-weihnachten/", "e-mail-kampagnen-zu-ostern": "/e-mail-kampagnen-zu-weihnachten/", "e-mail-kampagnen-zum-muttertag-und-halloween": "/e-mail-kampagnen-zu-weihnachten/", "kampagnen-zur-einschulung": "/e-mail-kampagnen-zu-weihnachten/", "marketing-strategien-fuer-die-feiertage": "/e-mail-kampagnen-zu-weihnachten/", "wie-du-den-warenkorb-am-valentinstag-erhoehen-kannst": "/e-mail-kampagnen-zu-weihnachten/", "e-mail-kampagnen-zum-vatertag": "/e-mail-kampagnen-zu-weihnachten/", "optimierung-der-versandzeit-eine-case-study": "/e-mail-marketing-auf-dem-naechsten-level-wie-ich-den-selligent-e-mail-marketing-award-gewonnen-habe/", "open-time-marketing-der-schluessel-zu-personalisierter-kundenansprache": "/e-mail-marketing-auf-dem-naechsten-level-wie-ich-den-selligent-e-mail-marketing-award-gewonnen-habe/", "17-ideen-fur-trigger-mails-kostenloses-whitepaper": "/trigger-mails-sind-der-ausloeser-fuer-deinen-e-mail-erfolg/", "negative-trigger-im-e-mail-marketing": "/trigger-mails-sind-der-ausloeser-fuer-deinen-e-mail-erfolg/", "vorgehen-automatisierte-triggermails": "/trigger-mails-sind-der-ausloeser-fuer-deinen-e-mail-erfolg/", "oeffnungsrate-der-e-mails-steigern": "/kennzahlen-im-e-mail-marketing/", "warum-nicht-nur-die-oeffnungsrate-betrachtet-werden-sollte": "/kennzahlen-im-e-mail-marketing/", "mail-anbieter": "/zustellbarkeit-deiner-mails-verbessern/", "warum-sich-eine-dedizierte-ip-adresse-fuer-dein-e-mail-marketing-lohnen-kann": "/zustellbarkeit-deiner-mails-verbessern/", "so-kommen-deine-e-mails-bei-den-e-mail-clients-garantiert-an": "/zustellbarkeit-deiner-mails-verbessern/", "funf-fehler-die-man-bei-der-e-mail-zustellung-vermeiden-sollte": "/zustellbarkeit-deiner-mails-verbessern/", "10-tipps-fuer-bessere-e-mail-konversionen": "/23-tipps-um-deine-e-mail-klickrate-zu-verbessern/", "trotz-dsgvo-im-e-mail-marketing-wachsen": "/der-richtige-aufbau-des-verteilers-fuer-deine-newsletter/", "externe-quellen-fuer-neue-anmeldungen": "/der-richtige-aufbau-des-verteilers-fuer-deine-newsletter/", "mit-der-gestaltung-des-anmeldeformulars-mehr-leads-erhalten": "/der-richtige-aufbau-des-verteilers-fuer-deine-newsletter/", "was-du-ueber-das-double-opt-in-verfahren-wissen-musst": "/der-richtige-aufbau-des-verteilers-fuer-deine-newsletter/", "wie-kannst-du-die-vorhandenen-daten-aufbereiten": "/segmentierung-vorgehen-und-vorteile/", "welche-daten-besitzt-du-fuer-deine-verteilerliste": "/segmentierung-vorgehen-und-vorteile/", "optimale-bilder-fuer-deine-e-mails": "/was-ist-das-richtige-bild-text-verhaeltnis-in-e-mails/", "effektive-cold-e-mails-wie-du-antworten-von-beschaeftigten-erhaeltst": "/9-tipps-fuer-e-mail-antworten-beschaeftigter-leute/", "kennst-du-die-bounce-rate": "/hard-bounces-und-soft-bounces/", "das-richtige-e-mail-tool-finden": "/email-marketing-anbieter-vergleich/", "abmeldung-vom-newsletter": "/12-gruende-fuer-abmeldungen-und-wie-du-diese-verhindern-kannst/", "chatgpt-promptarten-erklaert-finde-den-richtigen": "/chatgpt-worauf-muss-man-bei-prompts-achten/", "der-ultimative-chatgpt-prompt-uebertrifft-alle-anderen": "/chatgpt-worauf-muss-man-bei-prompts-achten/", "die-besten-videos-erstellt-mit-sora-von-openai": "/revolution-text-to-video-die-einfuehrung-von-sora-durch-openai/", "die-vielseitigen-rollen-von-ki": "/kuenstliche-intelligenz-fuer-dein-marketing/", "content-outline-mit-chatgpt": "/perfekte-strukturierung-mit-chatgpt/", "einleitungen-leicht-gemacht-mit-chatgpt": "/perfekte-strukturierung-mit-chatgpt/", "mit-adobe-firefly-text-to-image-perfektionieren": "/adobe-firefly-generative-fill/", "chatgpt-leitfaeden-erstellen-wie-ein-profi": "/kreative-ideenfindung-mit-chat-gpt/", "wie-du-hochwertige-wachstumsexperimentideen-generierst": "/die-kultur-des-experimentierens/", "wie-coca-cola-marketing-experimente-als-superkraft-nutzt": "/die-kultur-des-experimentierens/", "verkaufspsychologie-wie-reaktanz-deine-kunden-beeinflusst": "/der-reaktanz-effekt-wie-du-widerstand-in-zustimmung-verwandelst/", "verstehen-deiner-zielgruppe-5-effektive-strategien": "/kundensegmentierung-und-zielgruppenbildung/", "ces-der-schluessel-zu-effizientem-kundenservice": "/csat-das-herzstueck-der-kundenzufriedenheit/", "wie-du-ein-erfolgreiches-abo-geschaeftsmodell-aufbaust": "/stabile-umsaetze-mit-recurring-revenue-modellen/", "die-besten-tools-zur-analyse-deiner-online-marketing-konkurrenz": "/wettbewerbsanalyse-strategien-methoden-und-beispiele/", "okrs-fuer-mitarbeiterengagement": "/okrs-und-die-employee-experience/", "maximiere-deine-produktivitaet-mit-time-blocking": "/zeitblockierung-zur-steigerung-der-produktivitaet/", "timeboxing-dein-schluessel-zu-effektiverem-zeitmanagement": "/zeitblockierung-zur-steigerung-der-produktivitaet/", "exploitation-vs-exploration-in-verbindung-mit-okr": "/das-exploration-exploitation-dilemma-im-alltag-und-business/", "was-sind-marketinginstrumente": "/marketing-mix-einfach-erklaert/", "okrs-vs-balanced-scorecard": "/balanced-scorecard-einfach-erklaert/", "warum-dein-unternehmen-eine-strategy-map-braucht": "/balanced-scorecard-einfach-erklaert/", "warum-du-einen-usp-benoetigst": "/uvp-hilft-dir-dich-von-der-konkurrenz-abzuheben/", "customer-journey-mapping-dein-wegweiser-zum-kundenverstaendnis": "/die-customer-journey/", "die-buyers-journey-ein-schluessel-zu-deinem-marketingerfolg": "/die-customer-journey/", "die-optimale-zufriedenheitsumfrage-fuer-deine-kunden": "/mit-der-zufriedenheitsumfrage-gewinnst-du-neue-erkenntnisse/", "scrum-steht-fuer-effektive-zusammenarbeit": "/scrum-methode-wie-startest-du/", "so-meisterst-du-affiliate-marketing": "/einfuehrung-in-das-affiliate-marketing/", "fuer-welche-umfelder-eignen-sich-okrs": "/vorteile-von-okr/", "die-essenz-des-growth-marketings-ein-umfassender-leitfaden": "/der-7-stufige-growth-marketing-prozess/", "zero-click-content-meistern": "/generative-engine-optimization-geo-sichtbarkeit-in-ki/", "suchen-und-gefunden-werden-google-einfuhrung-in-seo": "/grundlagen-der-suchmaschinenoptimierung/", "mit-der-van-westendorp-methode-die-zahlungsbereitschaft-ermitteln": "/van-westendorp-price-sensitivity-meter-nutzen/", "wie-du-in-5-schritten-eine-erfolgreiche-marke-aufbaust": "/branding-checkliste-in-4-schritten-zur-erfolgreichen-markenstrategie/", "das-a-und-o-des-brandings": "/branding-checkliste-in-4-schritten-zur-erfolgreichen-markenstrategie/", "rot-gegen-gruen-welche-schaltflaechenfarbe-ist-der-gewinner": "/die-psychologie-der-farben/", "farblehre": "/die-psychologie-der-farben/", "produkt-differenzierung-strategien-beispiele-vorteile": "/produkt-positionierung-strategien-beispiele-und-erfolgsfaktoren/", "kreativitaetstechnik-scamper": "/die-scamper-methode-kreativitaet-trifft-strategie/", "content-recycling-so-nutzt-du-deinen-content-optimal-aus": "/wasserfall-prinzip-macht-mehr-aus-deinem-content/", "human-centered-design-produkte-die-den-kundenbeduerfnissen-entsprechen": "/wie-funktioniert-design-thinking/", "10-tipps-fuer-eine-unvergessliche-praesentation": "/zehn-tipps-fuer-deine-praesentation-im-stil-der-ted-talks/", "erfolgreiche-vortraege-halten": "/zehn-tipps-fuer-deine-praesentation-im-stil-der-ted-talks/", "demand-gen-dein-leitfaden-zur-nachfragesteigerung-im-marketing": "/die-evolution-der-demand-generation-der-neue-weg-im-b2b-marketing/", "die-drei-grundregeln-der-lesbarkeit": "/wie-schreibe-ich-bessere-texte/", "marktgleichgewicht-das-fundament-der-marktwirtschaft": "/angebot-und-nachfrage/", "direkt-zum-kunden-das-erfolgsrezept-von-direct-to-consumer-d2c": "/direktvertrieb-vs-indirekter-vertrieb-welcher-vertriebsweg-ist-der-richtige-fuer-dich/", "steve-jobs-und-das-prinzip-der-konzentration-weniger-ist-mehr": "/steve-jobs-ein-visionaer-und-sein-reality-distortion-field/", "warum-eine-gute-user-experience-zu-mehr-conversions-fuehrt": "/user-experience-ux-warum-sie-so-wichtig-ist/", "strategie-fuer-rabatte-mehr-als-nur-preisnachlaesse": "/rabatt-und-sonderangebotsstrategien/", "osborn-checkliste": "/die-scamper-methode-kreativitaet-trifft-strategie/", "operatives-marketing-einfach-erklaert-deine-praxisanleitung-mit-beispielen": "/marketingmassnahmen-beispiele-der-effektive-weg-zu-mehr-sichtbarkeit-und-erfolg/", "dein-leitfaden-zur-definition-von-marketing-management": "/der-marketingprozess-und-seine-stufen/", "markenpositionierung-und-persoenlichkeit-wie-du-deine-marke-in-den-koepfen-deiner-kunden-verankerst": "/produkt-positionierung-strategien-beispiele-und-erfolgsfaktoren/", "chatgpt-prompts-erklaert-warum-sie-so-wichtig-sind": "/chatgpt-worauf-muss-man-bei-prompts-achten/", "das-spotify-modell-wie-du-dein-team-agil-machst-ohne-im-chaos-zu-versinken": "/agile-teamorganisation-wie-das-tribe-modell-die-arbeitswelt-revolutioniert/", "heterogenitaet-in-wirtschaft-und-marketing": "/homogenitaet-bedeutung-beispiele-und-anwendung/"}


def page_exists(dist, path):
    path = unquote(path.split("#")[0].split("?")[0])
    if not path or path == "/":
        return (dist / "index.html").exists()
    p = dist / path.lstrip("/")
    return (p / "index.html").exists() or (p.is_file())


def main(dist, report_file, csv_file):
    dist = Path(dist)
    report = json.load(open(report_file, encoding="utf-8"))["items"]
    ergebnis = {}

    # 1. Alte Adressen
    fehlend = []
    for it in report:
        slug = it["slug"]
        if slug == "index":
            ok = (dist / "index.html").exists()
        elif slug in REDIRECTED:
            ok = (dist / slug / "index.html").exists()
        else:
            ok = (dist / slug / "index.html").exists()
        if not ok:
            fehlend.append(it["link"])
    ergebnis["adressen_geprueft"] = len(report)
    ergebnis["adressen_fehlend"] = fehlend

    # 2. VG-Wort
    csv.field_size_limit(sys.maxsize)
    rows = list(csv.DictReader(open(csv_file, encoding="utf-8"), delimiter=";"))
    private = {r["Private Zählmarke"].strip() for r in rows if r["Private Zählmarke"].strip()}
    erwartet = {}
    for r in rows:
        if r["Link"].strip() and r["Seite gelöscht"] == "0":
            slug = urlparse(r["Link"].strip()).path.strip("/") or "index"
            erwartet[slug] = r["Öffentliche Zählmarke"].strip()

    html_files = list(dist.rglob("*.html"))
    alle_texte = {}
    for f in html_files:
        alle_texte[f] = f.read_text(encoding="utf-8", errors="replace")
    gesamt = "\n".join(alle_texte.values())

    vg_fehlt = []
    for slug, pub in erwartet.items():
        f = dist / ("index.html" if slug == "index" else f"{slug}/index.html")
        if slug in REDIRECTED or slug == "index":
            continue  # Startseite und Cookie-Seite gibt es in der alten Form nicht mehr
        if not f.exists() or pub not in alle_texte.get(f, ""):
            vg_fehlt.append(slug)
    ergebnis["vgwort_erwartet"] = len([s for s in erwartet if s not in REDIRECTED and s != "index"])
    ergebnis["vgwort_fehlt"] = vg_fehlt
    ergebnis["vgwort_nicht_mehr_genutzt"] = [s for s in erwartet if s in REDIRECTED or s == "index"]
    ergebnis["private_zaehlmarken_im_code"] = sum(1 for p in private if p in gesamt)

    # 3. Interne Links
    kaputt = Counter()
    quelle = {}
    for f, text in alle_texte.items():
        for href in re.findall(r'href="(/[^"]*)"', text):
            if href.startswith(("//", "/pagefind/", "/_astro/")) or href in ("/rss.xml", "/sitemap-index.xml", "/favicon.png", "/wp-ids.json"):
                continue
            if href.startswith("/wp-content/"):
                continue
            if not page_exists(dist, href):
                kaputt[href] += 1
                quelle.setdefault(href, str(f.relative_to(dist).parent))
    ergebnis["interne_links_kaputt"] = [{"link": k, "anzahl": v, "z_b_in": quelle[k]} for k, v in kaputt.most_common()]

    # 4. Bilder
    bilder = set(re.findall(r'(/wp-content/uploads/[^"\s\')]+)', gesamt))
    vorhanden = [b for b in bilder if (dist / unquote(b).lstrip("/")).exists()]
    ergebnis["bilder_referenziert"] = len(bilder)
    ergebnis["bilder_vorhanden"] = len(vorhanden)
    ergebnis["bilder_fehlend_liste"] = sorted(bilder - set(vorhanden))

    print(json.dumps({k: (v if not isinstance(v, list) or len(v) < 40 else f"{len(v)} Einträge") for k, v in ergebnis.items()},
                     ensure_ascii=False, indent=1))
    Path("check_result.json").write_text(json.dumps(ergebnis, ensure_ascii=False, indent=1), encoding="utf-8")


if __name__ == "__main__":
    main(*sys.argv[1:4])
