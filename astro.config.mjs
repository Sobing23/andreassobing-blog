// Astro-Konfiguration für andreassobing.de
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';
import externeLinks from './src/lib/externe-links.mjs';

// Alte WordPress-Adressen, die es so nicht mehr gibt
const redirects = {
  '/e-mail-marketing-guide': '/thema/e-mail-marketing/',
  '/youtube': '/videos/',
  '/glossar': '/das-grosse-marketing-glossar-die-wichtigsten-begriffe-einfach-erklaert/',
  '/feed': '/rss.xml',
  '/cookie-richtlinie-eu': '/datenschutz/',
  '/author/sobing': '/',
  '/category/unkategorisiert': '/archiv/',
  // Runde 5 Zusammenführung (Dezember 2026)
  '/das-spotify-modell-wie-du-dein-team-agil-machst-ohne-im-chaos-zu-versinken': '/agile-teamorganisation-wie-das-tribe-modell-die-arbeitswelt-revolutioniert/',
  '/heterogenitaet-in-wirtschaft-und-marketing': '/homogenitaet-bedeutung-beispiele-und-anwendung/',
  '/strategie-fuer-rabatte-mehr-als-nur-preisnachlaesse': '/rabatt-und-sonderangebotsstrategien/',
  '/osborn-checkliste': '/die-scamper-methode-kreativitaet-trifft-strategie/',
  '/operatives-marketing-einfach-erklaert-deine-praxisanleitung-mit-beispielen': '/marketingmassnahmen-beispiele-der-effektive-weg-zu-mehr-sichtbarkeit-und-erfolg/',
  '/dein-leitfaden-zur-definition-von-marketing-management': '/der-marketingprozess-und-seine-stufen/',
  '/markenpositionierung-und-persoenlichkeit-wie-du-deine-marke-in-den-koepfen-deiner-kunden-verankerst': '/produkt-positionierung-strategien-beispiele-und-erfolgsfaktoren/',
  '/chatgpt-prompts-erklaert-warum-sie-so-wichtig-sind': '/chatgpt-worauf-muss-man-bei-prompts-achten/',
  '/mit-der-van-westendorp-methode-die-zahlungsbereitschaft-ermitteln': '/van-westendorp-price-sensitivity-meter-nutzen/',
  '/wie-du-in-5-schritten-eine-erfolgreiche-marke-aufbaust': '/branding-checkliste-in-4-schritten-zur-erfolgreichen-markenstrategie/',
  '/das-a-und-o-des-brandings': '/branding-checkliste-in-4-schritten-zur-erfolgreichen-markenstrategie/',
  '/rot-gegen-gruen-welche-schaltflaechenfarbe-ist-der-gewinner': '/die-psychologie-der-farben/',
  '/farblehre': '/die-psychologie-der-farben/',
  '/produkt-differenzierung-strategien-beispiele-vorteile': '/produkt-positionierung-strategien-beispiele-und-erfolgsfaktoren/',
  '/kreativitaetstechnik-scamper': '/die-scamper-methode-kreativitaet-trifft-strategie/',
  '/content-recycling-so-nutzt-du-deinen-content-optimal-aus': '/wasserfall-prinzip-macht-mehr-aus-deinem-content/',
  '/human-centered-design-produkte-die-den-kundenbeduerfnissen-entsprechen': '/wie-funktioniert-design-thinking/',
  '/10-tipps-fuer-eine-unvergessliche-praesentation': '/zehn-tipps-fuer-deine-praesentation-im-stil-der-ted-talks/',
  '/erfolgreiche-vortraege-halten': '/zehn-tipps-fuer-deine-praesentation-im-stil-der-ted-talks/',
  '/demand-gen-dein-leitfaden-zur-nachfragesteigerung-im-marketing': '/die-evolution-der-demand-generation-der-neue-weg-im-b2b-marketing/',
  '/die-drei-grundregeln-der-lesbarkeit': '/wie-schreibe-ich-bessere-texte/',
  '/marktgleichgewicht-das-fundament-der-marktwirtschaft': '/angebot-und-nachfrage/',
  '/direkt-zum-kunden-das-erfolgsrezept-von-direct-to-consumer-d2c': '/direktvertrieb-vs-indirekter-vertrieb-welcher-vertriebsweg-ist-der-richtige-fuer-dich/',
  '/steve-jobs-und-das-prinzip-der-konzentration-weniger-ist-mehr': '/steve-jobs-ein-visionaer-und-sein-reality-distortion-field/',
  '/warum-eine-gute-user-experience-zu-mehr-conversions-fuehrt': '/user-experience-ux-warum-sie-so-wichtig-ist/',
  '/wie-du-hochwertige-wachstumsexperimentideen-generierst': '/die-kultur-des-experimentierens/',
  '/wie-coca-cola-marketing-experimente-als-superkraft-nutzt': '/die-kultur-des-experimentierens/',
  '/verkaufspsychologie-wie-reaktanz-deine-kunden-beeinflusst': '/der-reaktanz-effekt-wie-du-widerstand-in-zustimmung-verwandelst/',
  '/verstehen-deiner-zielgruppe-5-effektive-strategien': '/kundensegmentierung-und-zielgruppenbildung/',
  '/ces-der-schluessel-zu-effizientem-kundenservice': '/csat-das-herzstueck-der-kundenzufriedenheit/',
  '/wie-du-ein-erfolgreiches-abo-geschaeftsmodell-aufbaust': '/stabile-umsaetze-mit-recurring-revenue-modellen/',
  '/die-besten-tools-zur-analyse-deiner-online-marketing-konkurrenz': '/wettbewerbsanalyse-strategien-methoden-und-beispiele/',
  '/okrs-fuer-mitarbeiterengagement': '/okrs-und-die-employee-experience/',
  '/maximiere-deine-produktivitaet-mit-time-blocking': '/zeitblockierung-zur-steigerung-der-produktivitaet/',
  '/timeboxing-dein-schluessel-zu-effektiverem-zeitmanagement': '/zeitblockierung-zur-steigerung-der-produktivitaet/',
  '/exploitation-vs-exploration-in-verbindung-mit-okr': '/das-exploration-exploitation-dilemma-im-alltag-und-business/',
  '/was-sind-marketinginstrumente': '/marketing-mix-einfach-erklaert/',
  '/okrs-vs-balanced-scorecard': '/balanced-scorecard-einfach-erklaert/',
  '/warum-dein-unternehmen-eine-strategy-map-braucht': '/balanced-scorecard-einfach-erklaert/',
  '/warum-du-einen-usp-benoetigst': '/uvp-hilft-dir-dich-von-der-konkurrenz-abzuheben/',
  '/customer-journey-mapping-dein-wegweiser-zum-kundenverstaendnis': '/die-customer-journey/',
  '/die-buyers-journey-ein-schluessel-zu-deinem-marketingerfolg': '/die-customer-journey/',
  '/die-optimale-zufriedenheitsumfrage-fuer-deine-kunden': '/mit-der-zufriedenheitsumfrage-gewinnst-du-neue-erkenntnisse/',
  '/scrum-steht-fuer-effektive-zusammenarbeit': '/scrum-methode-wie-startest-du/',
  '/so-meisterst-du-affiliate-marketing': '/einfuehrung-in-das-affiliate-marketing/',
  '/fuer-welche-umfelder-eignen-sich-okrs': '/vorteile-von-okr/',
  '/die-essenz-des-growth-marketings-ein-umfassender-leitfaden': '/der-7-stufige-growth-marketing-prozess/',
  '/zero-click-content-meistern': '/generative-engine-optimization-geo-sichtbarkeit-in-ki/',
  '/suchen-und-gefunden-werden-google-einfuhrung-in-seo': '/grundlagen-der-suchmaschinenoptimierung/',
  '/chatgpt-promptarten-erklaert-finde-den-richtigen': '/chatgpt-worauf-muss-man-bei-prompts-achten/',
  '/der-ultimative-chatgpt-prompt-uebertrifft-alle-anderen': '/chatgpt-worauf-muss-man-bei-prompts-achten/',
  '/die-besten-videos-erstellt-mit-sora-von-openai': '/revolution-text-to-video-die-einfuehrung-von-sora-durch-openai/',
  '/die-vielseitigen-rollen-von-ki': '/kuenstliche-intelligenz-fuer-dein-marketing/',
  '/content-outline-mit-chatgpt': '/perfekte-strukturierung-mit-chatgpt/',
  '/einleitungen-leicht-gemacht-mit-chatgpt': '/perfekte-strukturierung-mit-chatgpt/',
  '/mit-adobe-firefly-text-to-image-perfektionieren': '/adobe-firefly-generative-fill/',
  '/chatgpt-leitfaeden-erstellen-wie-ein-profi': '/kreative-ideenfindung-mit-chat-gpt/',
  '/10-tipps-fuer-bessere-e-mail-konversionen': '/23-tipps-um-deine-e-mail-klickrate-zu-verbessern/',
  '/trotz-dsgvo-im-e-mail-marketing-wachsen': '/der-richtige-aufbau-des-verteilers-fuer-deine-newsletter/',
  '/externe-quellen-fuer-neue-anmeldungen': '/der-richtige-aufbau-des-verteilers-fuer-deine-newsletter/',
  '/mit-der-gestaltung-des-anmeldeformulars-mehr-leads-erhalten': '/der-richtige-aufbau-des-verteilers-fuer-deine-newsletter/',
  '/was-du-ueber-das-double-opt-in-verfahren-wissen-musst': '/der-richtige-aufbau-des-verteilers-fuer-deine-newsletter/',
  '/wie-kannst-du-die-vorhandenen-daten-aufbereiten': '/segmentierung-vorgehen-und-vorteile/',
  '/welche-daten-besitzt-du-fuer-deine-verteilerliste': '/segmentierung-vorgehen-und-vorteile/',
  '/optimale-bilder-fuer-deine-e-mails': '/was-ist-das-richtige-bild-text-verhaeltnis-in-e-mails/',
  '/effektive-cold-e-mails-wie-du-antworten-von-beschaeftigten-erhaeltst': '/9-tipps-fuer-e-mail-antworten-beschaeftigter-leute/',
  '/kennst-du-die-bounce-rate': '/hard-bounces-und-soft-bounces/',
  '/das-richtige-e-mail-tool-finden': '/email-marketing-anbieter-vergleich/',
  '/abmeldung-vom-newsletter': '/12-gruende-fuer-abmeldungen-und-wie-du-diese-verhindern-kannst/',
  '/mailstrecke-nach-dem-kauf': '/mehrstufige-e-mail-kampagnen/',
  '/kampagnen-und-automatisierungen': '/mehrstufige-e-mail-kampagnen/',
  '/mailkampagnen-fuer-black-friday-und-cyber-monday': '/e-mail-kampagnen-zu-weihnachten/',
  '/silvester-mailkampagnen': '/e-mail-kampagnen-zu-weihnachten/',
  '/e-mail-kampagnen-zu-ostern': '/e-mail-kampagnen-zu-weihnachten/',
  '/e-mail-kampagnen-zum-muttertag-und-halloween': '/e-mail-kampagnen-zu-weihnachten/',
  '/kampagnen-zur-einschulung': '/e-mail-kampagnen-zu-weihnachten/',
  '/marketing-strategien-fuer-die-feiertage': '/e-mail-kampagnen-zu-weihnachten/',
  '/wie-du-den-warenkorb-am-valentinstag-erhoehen-kannst': '/e-mail-kampagnen-zu-weihnachten/',
  '/e-mail-kampagnen-zum-vatertag': '/e-mail-kampagnen-zu-weihnachten/',
  '/optimierung-der-versandzeit-eine-case-study': '/e-mail-marketing-auf-dem-naechsten-level-wie-ich-den-selligent-e-mail-marketing-award-gewonnen-habe/',
  '/open-time-marketing-der-schluessel-zu-personalisierter-kundenansprache': '/e-mail-marketing-auf-dem-naechsten-level-wie-ich-den-selligent-e-mail-marketing-award-gewonnen-habe/',
  '/17-ideen-fur-trigger-mails-kostenloses-whitepaper': '/trigger-mails-sind-der-ausloeser-fuer-deinen-e-mail-erfolg/',
  '/negative-trigger-im-e-mail-marketing': '/trigger-mails-sind-der-ausloeser-fuer-deinen-e-mail-erfolg/',
  '/vorgehen-automatisierte-triggermails': '/trigger-mails-sind-der-ausloeser-fuer-deinen-e-mail-erfolg/',
  '/oeffnungsrate-der-e-mails-steigern': '/kennzahlen-im-e-mail-marketing/',
  '/warum-nicht-nur-die-oeffnungsrate-betrachtet-werden-sollte': '/kennzahlen-im-e-mail-marketing/',
  '/mail-anbieter': '/zustellbarkeit-deiner-mails-verbessern/',
  '/warum-sich-eine-dedizierte-ip-adresse-fuer-dein-e-mail-marketing-lohnen-kann': '/zustellbarkeit-deiner-mails-verbessern/',
  '/so-kommen-deine-e-mails-bei-den-e-mail-clients-garantiert-an': '/zustellbarkeit-deiner-mails-verbessern/',
  '/funf-fehler-die-man-bei-der-e-mail-zustellung-vermeiden-sollte': '/zustellbarkeit-deiner-mails-verbessern/',
  // Alte Adresse aus der Search Console (404)
  '/wasserfall-macht-mehr-aus-deinem-content': '/wasserfall-prinzip-macht-mehr-aus-deinem-content/',
  // Runde 4 Zusammenführung (Dezember 2026)
  '/wie-du-gewinnbringende-okrs-schreibst': '/effektive-okrs-schreiben/',
  '/nuetzliche-okrs-wie-du-ziele-und-schluesselergebnisse-effektiv-einsetzt': '/effektive-okrs-schreiben/',
  '/wie-man-okrs-erfolgreich-in-4-effektiven-schritten-implementiert': '/okr-erfolgreich-einfuehren/',
  '/weitere-fragen-und-antworten-zu-okrs': '/haeufige-fragen-und-antworten-zu-okr/',
  '/das-evolutionaere-okr-reifemodell': '/mit-evolutionaeren-okrs-arbeiten-ein-umfassender-leitfaden/',
  '/mit-dem-operating-model-organisierst-du-dein-unternehmen-richtig-okr': '/warum-du-ein-modernes-betriebsmodell-fuer-dein-unternehmen-brauchst/',
  '/ki-marketing-ein-tiefer-einblick': '/kuenstliche-intelligenz-fuer-dein-marketing/',
  // Runde 3 Zusammenführung (Dezember 2026)
  '/was-sind-denn-wirklich-okrs': '/was-sind-okrs/',
  '/ein-umfassender-okr-leitfaden': '/was-sind-okrs/',
  '/okrs-der-schluessel-zu-effektiver-zielsetzung-und-ergebnismessung': '/was-sind-okrs/',
  '/okr-hilft-dir-bei-der-formulierung-der-unternehmensziele': '/was-sind-okrs/',
  '/crm-die-macht-des-customer-relationship-management': '/crm-verstehen-was-ist-customer-relationship-management/',
  '/kuenstliche-intelligenz-machine-learning-und-deep-learning-was-ist-der-unterschied': '/was-ist-eine-ki-kuenstliche-intelligenz/',
  '/e-mail-marketing-2022': '/wie-du-unwiderstehliche-lead-magneten-fuer-dein-marketing-erstellst/',
  '/e-mail-design-trends-2022-fuer-dein-marketing': '/wie-sieht-der-aufbau-des-newsletter-aus/',
  // Runde 2 Zusammenführung (November 2026)
  '/nachteile-der-okr-methode': '/vorteile-von-okr/',
  '/smart-ziele-und-okrs': '/die-fuenf-kriterien-von-smart-zielen/',
  '/okrs-und-strategie-eine-symbiotische-beziehung': '/okrs-strategie-zum-leben-erwecken/',
  '/verteilerliste-auf-der-webseite-aufbauen': '/der-richtige-aufbau-des-verteilers-fuer-deine-newsletter/',
  '/warenkorbabbruch-mit-simplen-mails-senken': '/warenkorbabbruch-verhindern-und-conversions-steigern/',
  '/die-kunst-der-priorisierung-im-produktmanagement-ice-und-gist': '/wie-du-die-richtigen-priorisierungs-frameworks-fuer-dein-marketing-auswaehlst/',
  '/wie-das-pareto-prinzip-dein-marketing-veraendert': '/das-pareto-prinzip-in-der-kundensegmentierung-anwenden/',
  '/daten-fuer-die-segmentrierung': '/segmentierung-vorgehen-und-vorteile/',
  '/deepl-write-dein-neuer-partner-fuer-effektives-content-erstellung': '/deepl-write-das-beste-kostenlose-tool-zum-umformulieren-und-verbessern-deiner-texte/',
  '/dein-einstieg-in-chatgpt-anmeldung-und-nutzung-leicht-gemacht': '/was-ist-chatgpt/',
  // Runde 1 Zusammenführung (Oktober 2026)
  '/die-4ps-fuer-deinen-marketing-mix': '/die-4ps-des-marketings-ein-umfassender-leitfaden-fuer-einsteiger/',
  '/4ps-marketing-beispiele': '/die-4ps-des-marketings-ein-umfassender-leitfaden-fuer-einsteiger/',
  '/das-aidas-modell-die-weiterentwicklung-eines-bekannten-modells': '/die-aida-formel-dein-schluessel-zum-erfolgreichen-marketing/',
  '/mit-dem-jobs-to-be-done-modell-kundenbeduerfnisse-besser-verstehen': '/jobs-to-be-done-jtbd-fuer-die-kundenbeduerfnisse/',
  '/phasen-der-customer-journey': '/die-customer-journey/',
  '/kaufentscheidungsprozess-so-ticken-kunden': '/der-kaufentscheidungsprozess/',
  '/mit-dem-aaker-modell-baust-du-eine-starke-marke-auf': '/aakers-5-dimensionen-modell/',
  '/das-kapferer-identitaetsprisma': '/das-identitaetsprisma-von-kapferer/',
  '/marktpositionierung-konkurrenz-schlagen': '/marktpositionierung-erfolg-planen/',
  '/warum-du-eine-mission-und-vision-fuer-dein-unternehmen-benoetigst': '/mission-vs-vision-der-wegweiser-fuer-dein-unternehmen/',
  '/die-kunst-einer-wirkungsvollen-vision-und-mission': '/mission-vs-vision-der-wegweiser-fuer-dein-unternehmen/',
  '/wie-du-ein-effektives-unternehmensleitbild-erstellst': '/wieso-du-ein-unternehmensleitbild-benoetigst/',
  '/das-7-s-modell-ein-umfassender-blick-auf-unternehmenserfolg': '/das-mckinsey-7-s-modell/',
  '/balanced-scorecard-fuer-nachhaltigen-erfolg': '/balanced-scorecard-einfach-erklaert/',
  '/warum-das-moderne-betriebsmodell-nutzen': '/warum-du-ein-modernes-betriebsmodell-fuer-dein-unternehmen-brauchst/',
  '/okr-connected-strategic-implementation-stack': '/der-connected-strategic-stack/',
  '/okrs-im-change-management': '/okr-im-change-management/',
  '/preiselastizitaet-der-nachfrage': '/preiselastizitaet-der-nachfrage-ein-muss-fuer-jedes-marketing/',
  '/diminishing-returns-das-gesetz-der-abnehmenden-ertraege-erklaert': '/ertragsgesetz-grundlagen-und-praktische-bedeutung/',
  '/customer-lifecycle-clc': '/der-customer-life-cycle-im-ueberblick/',
  '/wie-du-den-customer-lifetime-value-erhoehst': '/customer-lifetime-value-der-wert-deiner-kunden/',
  '/ctr-vs-ctor': '/ctr-vs-cto-im-e-mail-marketing/',
  '/click-to-open-rate-ctor-fuer-erfolgreiches-e-mail-marketing': '/ctr-vs-cto-im-e-mail-marketing/',
  '/die-bedeutung-der-e-mail-personalisierung': '/e-mail-personalisierung-wie-du-deine-kunden-wirklich-erreichst/',
  '/was-du-ueber-personalisierte-e-mails-wissen-musst': '/e-mail-personalisierung-wie-du-deine-kunden-wirklich-erreichst/',
  '/warum-du-eine-pillar-page-auf-deiner-webseite-brauchst': '/effektive-inhalte-mit-pillar-seiten/',
  '/kotters-8-schritte-modell-zur-steuerung-der-marketingveraenderungen': '/kotters-8-stufen-modell/',
  '/kurt-lewins-phasenmodell': '/lewins-3-stufen-modell/',
  '/zeitfresser-meeting-und-9-gegenmassnahmen': '/tipps-fuer-effektive-meetings/',
};

// Änderungsdatum je Seite für die Sitemap (updated, sonst date aus dem Frontmatter)
const lastmod = new Map();
const ohneIndex = new Set(); // Artikel mit noindex: nicht in die Sitemap
for (const dir of ['src/content/posts', 'src/content/pages']) {
  for (const f of readdirSync(dir).filter((n) => n.endsWith('.md'))) {
    const fm = readFileSync(`${dir}/${f}`, 'utf-8').split('---')[1] || '';
    const slug = fm.match(/^slug:\s*"?([^"\n]+)"?/m)?.[1];
    const datum = fm.match(/^updated:\s*"?([^"\n]+)"?/m)?.[1] || fm.match(/^date:\s*"?([^"\n]+)"?/m)?.[1];
    if (slug && datum) lastmod.set(`/${slug}/`, new Date(datum).toISOString());
    if (slug && /^noindex:\s*true/m.test(fm)) ohneIndex.add(`/${slug}/`);
  }
}
const neuestes = [...lastmod.values()].sort().at(-1);
// Schlagwörter mit höchstens zwei Artikeln: auf der Seite noindex, hier nicht in die Sitemap
const tagSlug = (t) => t.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
  .replace(/&/g, 'und').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const tagZahl = new Map();
for (const f of readdirSync('src/content/posts').filter((n) => n.endsWith('.md'))) {
  const fm = readFileSync(`src/content/posts/${f}`, 'utf-8').split('---')[1] || '';
  if (/^draft:\s*true/m.test(fm)) continue;
  const block = fm.match(/^tags:\n((?:\s+-.*\n?)+)/m)?.[1] || '';
  for (const m of block.matchAll(/-\s*"?([^"\n]+)"?/g)) tagZahl.set(tagSlug(m[1]), (tagZahl.get(tagSlug(m[1])) || 0) + 1);
}
const duenneSchlagwoerter = new Set([...tagZahl].filter(([, n]) => n <= 2).map(([s]) => `/schlagwort/${s}/`));
const ausschluss = ['/suche/', '/tag/', '/404'];
const weiterleitungen = Object.keys(redirects).map((r) => `${r}/`);

export default defineConfig({
  site: 'https://andreassobing.de',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      filter: (page) => {
        const pfad = new URL(page).pathname;
        if (ausschluss.some((a) => pfad.startsWith(a)) || weiterleitungen.includes(pfad)) return false;
        return !duenneSchlagwoerter.has(pfad) && !ohneIndex.has(pfad);
      },
      serialize: (item) => {
        // Artikel: eigenes Datum. Übersichten (Startseite, Handbuch, Glossar, Videos …): Datum des neuesten Artikels
        item.lastmod = lastmod.get(new URL(item.url).pathname) || neuestes;
        return item;
      },
    }),
    externeLinks(),
  ],
  redirects,
});
