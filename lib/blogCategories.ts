// lib/blogCategories.ts
// Single source of truth for blog taxonomy — consumed by the blog index,
// the /blog/kategorie/[slug] hub pages, and sitemap.ts, so a new post only
// needs to be added here once instead of in three separate places.
//
// `pgLink` is the matching preisgucken.de category (comma-separated slugs
// supported for multi-category views), used both for each post's own CTA
// and for the category hub page's "Preise vergleichen" button — this is
// what actually ties the "Kaufberatung" content to real Preisvergleich
// intent instead of just linking the bare homepage everywhere.

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  featured?: boolean;
  updated?: string; // set when the post is substantially revised; used for sitemap <lastmod>
  pgLink: string; // preisgucken.de category slug(s) for this post's own CTA
};

export type BlogCategory = {
  slug: string;
  name: string;
  description: string;
  pgLink: string; // preisgucken.de category slug(s) for the hub page's CTA
  posts: BlogPost[];
};

export const BLOG_CATEGORIES: BlogCategory[] = [
  {
    slug: "moebel-wohnen",
    name: "Möbel & Wohnen",
    description: "Betten, Sofas, Matratzen und mehr – Kaufberatung für dein Zuhause.",
    pgLink: "schlafen,sitzen,gartenmoebel,vorhaenge,leuchten",
    posts: [
      { slug: "schuhschrank-kaufen-masse-kippschutz-guide", title: "Schuhschrank kaufen: Maße, Kippschutz und Preis pro Paar", excerpt: "Maße, Belüftung, Kippschutz und Preis pro Paar: worauf es beim Schuhschrank ankommt, mit Preisbeispielen.", date: "22. Dezember 2026", readTime: "7 Min.", pgLink: "aufbewahrung" },
      { slug: "hochbeet-kaufen-hoehe-material-fuellung-guide", title: "Hochbeet kaufen: Höhe, Material und Füllung im Vergleich", excerpt: "Höhe, Material und Füllung: worauf es beim Hochbeet ankommt, mit Preisbeispielen aus dem Vergleich.", date: "22. Dezember 2026", readTime: "8 Min.", pgLink: "hochbeete" },
      { slug: "luftentfeuchter-kaufen-typen-groesse-guide", title: "Luftentfeuchter kaufen: Typen, Größe und Preise im Überblick", excerpt: "Granulat, Kondensation oder Adsorption: welcher Luftentfeuchter zu welchem Raum passt, mit Preisbeispielen.", date: "21. Dezember 2026", readTime: "8 Min.", pgLink: "klima" },
      { slug: "heizkoerper-kaufen-typ-22-33-anschluss-guide", title: "Heizkörper kaufen: Typ 22 oder 33, Maße und Anschluss", excerpt: "Typ 22 oder 33, Bauhöhe, Anschluss und Wärmepumpe: worauf es beim Heizkörper-Kauf ankommt, mit Preisbeispielen.", date: "21. Dezember 2026", readTime: "8 Min.", pgLink: "heizkoerper" },
      { slug: "waermflasche-heizdecke-kaufen-guide", title: "Wärmflasche oder Heizdecke kaufen: Vergleich und Sicherheit", excerpt: "Wärmflasche, Wärmekissen, Heizkissen oder Heizdecke: Unterschiede, Sicherheitstipps und Preisbeispiele.", date: "15. Dezember 2026", readTime: "7 Min.", pgLink: "heizkissen" },
      { slug: "gartengeraete-kaufen-ratgeber", title: "Gartengeräte kaufen: Akku, Kabel oder Benzin? Heckenschere, Trimmer & Bewässerung", excerpt: "Welches Gartengerät für welche Aufgabe? Antriebsarten, Akku-System, Heckenschere, Trimmer, Gebläse und Bewässerung im Überblick.", date: "4. Oktober 2026", readTime: "9 Min.", pgLink: "gartengeraete" },
      { slug: "boxspringbett-kaufen-ratgeber", title: "7 Fehler beim Boxspringbett-Kauf, die dich Geld kosten", excerpt: "Welche Größe, Härtegrad und Qualität lohnt sich wirklich? Unser Experten-Ratgeber mit Preisvergleich – spare bis zu 40% beim Kauf.", date: "20. Juli 2026", readTime: "8 Min.", featured: true, pgLink: "schlafen" },
      { slug: "sofa-kaufen-ratgeber", title: "Welches Sofa passt zu deinem Wohnzimmer? Der Entscheidungs-Guide", excerpt: "Größe, Form, Stoff – beim Sofakauf gibt es viele Entscheidungen. Wir führen dich Schritt für Schritt zum richtigen Sofa.", date: "17. Juli 2026", readTime: "10 Min.", updated: "4. Oktober 2026", pgLink: "sitzen" },
      { slug: "matratze-kaufen-ratgeber", title: "Falscher Härtegrad, schlechter Schlaf: So triffst du die richtige Wahl", excerpt: "Welcher Härtegrad passt zu dir, welche Größe brauchst du und Federkern oder Schaumstoff? Der komplette Matratzen-Ratgeber.", date: "29. Juli 2026", readTime: "11 Min.", updated: "5. Oktober 2026", featured: true, pgLink: "schlafen" },
      { slug: "gartenmoebel-kaufen-ratgeber", title: "Polyrattan, Alu oder Holz? Der Gartenmöbel-Materialvergleich", excerpt: "Polyrattan, Aluminium oder Holz? Unser Ratgeber erklärt die Materialien und zeigt, wie du Gartenmöbel günstig kaufst.", date: "24. Juli 2026", readTime: "9 Min.", updated: "4. Oktober 2026", pgLink: "gartenmoebel" },
      { slug: "vorhaenge-kaufen-ratgeber", title: "Verdunkelung, Schallschutz oder Deko? Welcher Vorhang wofür taugt", excerpt: "Nicht jeder Vorhang kann alles – welcher Stoff für welchen Zweck taugt und wie du beim Kauf nichts falsch machst.", date: "29. Juli 2026", readTime: "9 Min.", updated: "4. Oktober 2026", pgLink: "vorhaenge" },
      { slug: "haengelampe-oder-stehlampe-design-leuchte", title: "Hängelampe oder Stehlampe? So findest du die richtige Design-Leuchte", excerpt: "Welcher Leuchtentyp für welchen Raum passt – mit Van Tjalle en Jasper als Praxisbeispiel im Preisvergleich.", date: "14. August 2026", readTime: "10 Min.", updated: "5. Oktober 2026", featured: true, pgLink: "leuchten" },
      { slug: "wohnaccessoires-beleuchtung-preisvergleich", title: "Wohnaccessoires und Beleuchtung im Preisvergleich: So wertest du dein Zuhause auf", excerpt: "Von Design-Leuchten über Bilderrahmen bis zu praktischen Wohnhelfern – so findest du die besten Preise für dein Zuhause.", date: "27. August 2026", readTime: "10 Min.", updated: "5. Oktober 2026", featured: true, pgLink: "leuchten,wohnaccessoires" },
      { slug: "grill-kaufen-gas-kohle-elektro-guide", title: "Grill kaufen: Gas, Kohle oder Elektro? Der Grilltyp-Guide", excerpt: "Rauchgeschmack, Anzündzeit und Balkon-Tauglichkeit im Vergleich – welcher Grilltyp wirklich zu dir passt, mit Preisvergleich für die letzte große Grillsaison des Jahres.", date: "9. September 2026", readTime: "11 Min.", updated: "5. Oktober 2026", featured: true, pgLink: "grills-outdoor-kueche" },
      { slug: "maehroboter-kaufen-ohne-begrenzungskabel", title: "Mähroboter ohne Begrenzungskabel kaufen: Der RTK-Guide", excerpt: "Kein Kabel vergraben, keine Signalstörung: Wie RTK-Mähroboter ohne Begrenzungskabel funktionieren und worauf du beim Kauf achten solltest – mit Preisvergleich.", date: "19. September 2026", readTime: "11 Min.", updated: "5. Oktober 2026", featured: true, pgLink: "maehroboter" },
      { slug: "gaming-stuhl-kaufen-ratgeber", title: "Gaming Stuhl kaufen: Material, Ergonomie & Massage-Funktion", excerpt: "Racing-Optik oder Ergonomie? Stoff, PU-Leder oder Wildleder-Optik im Vergleich – worauf es beim Gaming-Stuhl-Kauf wirklich ankommt, mit Preisvergleich.", date: "19. September 2026", readTime: "9 Min.", updated: "5. Oktober 2026", featured: true, pgLink: "sessel" },
    ],
  },
  {
    slug: "schmuck-accessoires",
    name: "Schmuck & Accessoires",
    description: "Materialien, Stilberatung und Pflegetipps für Ringe, Ketten, Ohrringe und mehr.",
    pgLink: "schmuck",
    posts: [
      { slug: "schmuck-kaufen-ratgeber", title: "Echt oder Fake? So erkennst du hochwertigen Schmuck in 60 Sekunden", excerpt: "925er Silber, Edelstahl oder Gold? So erkennst du hochwertigen Schmuck und findest das passende Stück.", date: "1. August 2026", readTime: "10 Min.", updated: "4. Oktober 2026", featured: true, pgLink: "schmuck" },
      { slug: "ohrringe-kaufen-ratgeber", title: "Stecker, Creolen oder Dangle: Welche Ohrringe passen zu dir?", excerpt: "Stecker, Creolen oder Dangle-Ohrringe? Materialien, Verschlüsse und Preise im Vergleich.", date: "1. August 2026", readTime: "9 Min.", updated: "4. Oktober 2026", pgLink: "schmuck" },
      { slug: "halsketten-kaufen-ratgeber", title: "Die richtige Kettenlänge finden: Choker bis Opernkette erklärt", excerpt: "Choker, Layering-Kette oder lange Halskette? So findest du die richtige Länge und das passende Material.", date: "1. August 2026", readTime: "9 Min.", updated: "4. Oktober 2026", pgLink: "schmuck" },
      { slug: "armbaender-kaufen-ratgeber", title: "Handgelenk richtig messen: So sitzt dein Armband perfekt", excerpt: "Charm-Armband, Armreif oder Kette? Handgelenk richtig messen und das passende Material finden.", date: "1. August 2026", readTime: "9 Min.", updated: "4. Oktober 2026", pgLink: "schmuck" },
      { slug: "ringe-kaufen-ratgeber", title: "Ringgröße zuhause bestimmen: 3 Methoden ohne Schmuckgeschäft", excerpt: "So findest du die richtige Ringgröße zuhause, welche Materialien halten und welcher Ringstil zu dir passt.", date: "1. August 2026", readTime: "9 Min.", updated: "4. Oktober 2026", pgLink: "schmuck" },
      { slug: "fusskettchen-kaufen-ratgeber", title: "Fußkettchen-Trend 2026: Länge, Material und Styling-Fehler vermeiden", excerpt: "Der Sommer-Trend Fußkettchen im Ratgeber: richtige Länge, wasserfeste Materialien und Styling-Tipps.", date: "1. August 2026", readTime: "8 Min.", updated: "4. Oktober 2026", pgLink: "schmuck" },
      { slug: "schmucksets-kaufen-ratgeber", title: "Lohnt sich ein Schmuckset? Vor- und Nachteile im Check", excerpt: "Warum ein Schmuckset die einfachste Wahl für ein stimmiges Outfit ist – Vorteile, Stile und Geschenktipps.", date: "1. August 2026", readTime: "8 Min.", updated: "4. Oktober 2026", pgLink: "schmuck" },
      { slug: "schmuck-als-geschenk-ratgeber", title: "Schmuck verschenken ohne Fehlgriff: Guide für jeden Anlass und jedes Budget", excerpt: "Vom ersten Date bis zum Jahrestag: Welcher Schmuck passt zu welchem Anlass? Geschenkideen für jedes Budget.", date: "1. August 2026", readTime: "10 Min.", updated: "4. Oktober 2026", pgLink: "schmuck" },
      { slug: "sterlingsilber-vs-edelstahl-schmuck", title: "Sterlingsilber vs. Edelstahl: Was hält länger, was verträgt die Haut besser?", excerpt: "925er Sterlingsilber vs. hypoallergener Edelstahl: Unterschiede bei Preis, Pflege, Allergierisiko und Haltbarkeit.", date: "1. August 2026", readTime: "9 Min.", updated: "4. Oktober 2026", pgLink: "schmuck" },
      { slug: "foto-projektionsschmuck-kaufen", title: "Ein Foto im Stein: Wie Projektionsschmuck funktioniert", excerpt: "Wie ein Foto im Inneren eines Steins sichtbar wird und worauf du achten solltest – mit Amazgifts als Praxisbeispiel im Preisvergleich.", date: "11. August 2026", readTime: "6 Min.", featured: true, pgLink: "schmuck" },
    ],
  },
  {
    slug: "mode-kleidung",
    name: "Mode & Kleidung",
    description: "Vom Alltagslook bis zum großen Anlass – Kleidung richtig auswählen.",
    pgLink: "damenmode",
    posts: [
      { slug: "winterhandschuhe-kaufen-kaelteschutz-en-511-guide", title: "Winterhandschuhe kaufen: Kälteschutz, EN 511 und Größen", excerpt: "Was EN 511 bedeutet, wie du Größe und Einsatz wählst und was Winterhandschuhe im Vergleich kosten.", date: "21. Dezember 2026", readTime: "7 Min.", pgLink: "arbeitskleidung-arbeitsschutz,fahrradbekleidung" },
      { slug: "blusen-kaufen-schnitt-material-guide", title: "Blusen kaufen: Schnitt, Stoff und Anlass", excerpt: "Hemdbluse, Longbluse oder Blusen-Shirt: Schnitt, Stoff, Größe und festliche Kombinationen.", date: "4. Dezember 2026", readTime: "6 Min.", pgLink: "blusen" },
      { slug: "damenhosen-kaufen-passform-laenge-guide", title: "Damenhosen kaufen: Passform, Länge und Stoff", excerpt: "Slim, Straight, Wide oder Comfort Fit: So findest du Schnitt, Länge und Stoff, die zu dir und zum Anlass passen.", date: "13. Oktober 2026", readTime: "9 Min.", pgLink: "damenhosen" },
      { slug: "damenpullover-kaufen-material-pflege-guide", title: "Damenpullover kaufen: Material, Passform und Pflege", excerpt: "Merino, Kaschmir oder Mischgewebe: So wählst du den passenden Pullover und pflegst Strick richtig.", date: "13. Oktober 2026", readTime: "9 Min.", pgLink: "damenpullover" },
      { slug: "abendkleid-cocktailkleid-kaufen-ratgeber", title: "Welches Kleid für welchen Anlass? Cocktailparty bis Gala", excerpt: "Cocktailparty, Hochzeit oder Gala – welches Kleid passt zu welchem Anlass? Schnitt, Länge und Farbe richtig wählen.", date: "29. Juli 2026", readTime: "10 Min.", updated: "5. Oktober 2026", featured: true, pgLink: "kleider" },
      { slug: "kleider-fuer-jeden-anlass", title: "Alltagskleid, Brautkleid, Umstandskleid: 3 Anlässe, 3 Schnitte", excerpt: "Alltagskleid, Brautkleid oder Umstandskleid – welcher Schnitt und Stoff passt zu welchem Anlass? Mit Preisvergleich.", date: "4. August 2026", readTime: "10 Min.", updated: "5. Oktober 2026", featured: true, pgLink: "kleider" },
      { slug: "workwear-trend-painter-pants-chore-jacket", title: "Painter Pant oder Cargo? Der Workwear-Guide für den Alltag", excerpt: "Was Workwear-Kleidung von normaler Freizeitmode unterscheidet – mit Stan Ray als Praxisbeispiel im Preisvergleich.", date: "14. August 2026", readTime: "9 Min.", updated: "5. Oktober 2026", featured: true, pgLink: "herrenmode" },
      { slug: "schuhe-online-kaufen-groessentabelle", title: "Schuhgröße online richtig bestimmen: So vermeidest du Fehlkäufe", excerpt: "EU-, US- und UK-Größen im Vergleich, Fußlänge richtig messen und worauf du bei Material und Rückgaberecht achten solltest.", date: "19. August 2026", readTime: "9 Min.", updated: "4. Oktober 2026", pgLink: "schuhe" },
      { slug: "alltagslook-damenmode-make-up-guide", title: "Alltagslook für Frauen: Damenmode und Make-up richtig kombinieren", excerpt: "Basic-Teile, Layering und Everyday-Make-up im Guide: So baust du dir einen Alltagslook, der zu jedem Anlass passt – mit Preisvergleich für Damenmode und Kosmetik.", date: "19. August 2026", readTime: "7 Min.", featured: true, pgLink: "damenmode,kosmetik-beauty" },
      { slug: "umstandsmode-kaufen-guide", title: "Umstandsmode kaufen: Welche Teile sich wirklich lohnen", excerpt: "Umstands- und Stillmode, die über die Schwangerschaft hinaus nutzbar bleibt – worauf du beim Kauf achten solltest, mit Preisvergleich.", date: "9. September 2026", readTime: "9 Min.", updated: "5. Oktober 2026", featured: true, pgLink: "umstandsmode" },
    ],
  },
  {
    slug: "elektronik-technik",
    name: "Elektronik & Technik",
    description: "TVs, Smartphones, Staubsauger und Kamerazubehör im Kaufberatungs-Check.",
    pgLink: "elektronik",
    posts: [
      { slug: "powerbank-kaufen-kapazitaet-flugzeug-guide", title: "Powerbank kaufen: Kapazität, Ladeleistung und Mitnahme im Flugzeug", excerpt: "mAh in Wh umrechnen, Flugregeln und Preis pro Kapazität: worauf es bei der Powerbank ankommt.", date: "21. Dezember 2026", readTime: "8 Min.", pgLink: "handyzubehoer" },
      { slug: "smartes-heizkoerperthermostat-kaufen-funk-adapter-guide", title: "Smartes Heizkörperthermostat kaufen: Funkstandard, Adapter und Preise", excerpt: "Funkstandard, Ventil-Adapter und Preis pro Thermostat: worauf es beim smarten Heizkörperthermostat ankommt.", date: "21. Dezember 2026", readTime: "8 Min.", pgLink: "smart-home-steuerungstechnik" },
      { slug: "smartwatch-kaufen-apple-watch-fitnesstracker-guide", title: "Smartwatch kaufen: Apple Watch oder Tracker?", excerpt: "Smartwatch, Fitnesstracker oder Smart Ring: Kompatibilität, Akku, Abos und Preisbeispiele.", date: "15. Dezember 2026", readTime: "7 Min.", pgLink: "smartwatches" },
      { slug: "tablet-kaufen-ipad-android-surface-guide", title: "Tablet kaufen: iPad, Android oder Surface?", excerpt: "System, Speicher, WLAN oder Mobilfunk und Zubehör, plus Warnsignale bei auffällig günstigen Tablets.", date: "15. Dezember 2026", readTime: "7 Min.", pgLink: "tablets" },
      { slug: "iphone-zubehoer-kaufen-magsafe-ladegeraet-schutzglas", title: "iPhone-Zubehör kaufen: MagSafe, Schutzglas, Ladegerät", excerpt: "Passform, MagSafe, Schutzglas und USB-C-Netzteile verständlich erklärt, mit Preisbeispielen.", date: "15. Dezember 2026", readTime: "7 Min.", pgLink: "handyzubehoer,handyhuellen" },
      { slug: "macbook-kaufen-air-pro-neo-guide", title: "MacBook kaufen: Air, Pro oder Neo?", excerpt: "Linien, Konfiguration und Preise im Vergleich, dazu Zubehör und Tipps zum Gebrauchtkauf.", date: "15. Dezember 2026", readTime: "8 Min.", pgLink: "laptops" },
      { slug: "laptop-kaufen-prozessor-ram-akku-guide", title: "Laptop kaufen: Worauf es wirklich ankommt", excerpt: "Betriebssystem, Prozessor, RAM, SSD, Display und Akku mit aktuellen Preisbeispielen.", date: "15. Dezember 2026", readTime: "8 Min.", pgLink: "laptops,notebook-desktop-zubehoer" },
      { slug: "ssd-festplatte-usb-stick-kaufen-ratgeber", title: "SSD, Festplatte oder USB-Stick kaufen: Welcher Speicher passt?", excerpt: "SSD oder HDD, SATA oder NVMe, externe Laufwerke und USB-Sticks: Tempo, Haltbarkeit, Kapazität und eine sichere Datensicherung im Überblick.", date: "5. Oktober 2026", readTime: "9 Min.", pgLink: "speicher-laufwerke" },
      { slug: "pc-komponenten-kaufen-ratgeber", title: "PC-Komponenten kaufen: Welche Teile zusammenpassen müssen", excerpt: "CPU, Mainboard, RAM, Grafikkarte, Netzteil und Gehäuse: Kompatibilität prüfen, Budget verteilen und typische Fehler beim PC-Bau vermeiden.", date: "5. Oktober 2026", readTime: "9 Min.", pgLink: "pc-komponenten" },
      { slug: "kabel-und-adapter-kaufen-ratgeber", title: "Kabel und Adapter kaufen: USB-C, HDMI & Netzwerk richtig wählen", excerpt: "Datenrate, Ladeleistung, Zertifizierung: So findest du das passende USB-C-, HDMI- oder Netzwerkkabel und vermeidest typische Fehlkäufe.", date: "4. Oktober 2026", readTime: "8 Min.", pgLink: "kabel-adapter" },
      { slug: "staubsauger-kaufen-ratgeber", title: "Beutellos, Akku oder Roboter? Welcher Staubsauger-Typ zu dir passt", excerpt: "Beutellos, Akku oder Roboter? Wir erklären alle Typen und zeigen dir, wo du den besten Staubsauger zum günstigsten Preis findest.", date: "24. Juli 2026", readTime: "10 Min.", updated: "4. Oktober 2026", pgLink: "elektronik" },
      { slug: "fernseher-kaufen-ratgeber", title: "Fernseher kaufen 2026: OLED, QLED oder LED?", excerpt: "Welcher TV-Typ lohnt sich wirklich? Wir erklären die Unterschiede zwischen OLED, QLED und LED und zeigen wo du am günstigsten kaufst.", date: "24. Juli 2026", readTime: "11 Min.", updated: "4. Oktober 2026", pgLink: "fernseher" },
      { slug: "smartphone-kaufen-ratgeber", title: "Neues Flaggschiff oder Vorjahresmodell? Wann sich Sparen lohnt", excerpt: "Neues Flaggschiff oder Vorjahresmodell? Wo sich Sparen lohnt und worauf du wirklich achten solltest.", date: "29. Juli 2026", readTime: "10 Min.", updated: "4. Oktober 2026", pgLink: "smartphones" },
      { slug: "kamerastativ-kaufen-ratgeber", title: "Carbon oder Aluminium? Das richtige Kamerastativ für deinen Einsatzzweck", excerpt: "Reisestativ, Videostativ oder Einbeinstativ? Material, Traglast und der richtige Stativkopf.", date: "29. Juli 2026", readTime: "9 Min.", updated: "4. Oktober 2026", pgLink: "foto-optik" },
      { slug: "ueberwachungskamera-kaufen", title: "Akku, Solar oder Stromkabel? Der richtige Kameratyp für jeden Einsatzort", excerpt: "Welcher Kameratyp zu welchem Einsatzort passt und worauf es bei Auflösung und Speicher ankommt – mit Imou als Praxisbeispiel im Preisvergleich.", date: "11. August 2026", readTime: "10 Min.", updated: "5. Oktober 2026", featured: true, pgLink: "ueberwachungskameras" },
      { slug: "wildkamera-kaufen-ratgeber", title: "Wildkamera kaufen: Auslöserzeit, Reichweite und Stromversorgung im Check", excerpt: "Trigger-Geschwindigkeit, PIR-Reichweite, Auflösung und Solarpanel im Vergleich – so findest du die richtige Wildkamera für Jagd, Garten oder Grundstücksschutz.", date: "17. August 2026", readTime: "11 Min.", updated: "5. Oktober 2026", pgLink: "ueberwachungskameras" },
      { slug: "pc-zubehoer-original-oder-kompatibel", title: "Druckerpatronen & PC-Zubehör: Original oder kompatibel?", excerpt: "Tinte oder Toner, Kosten pro Seite, Firmware-Sperren – dazu Kabel, SSDs und Monitore im Überblick, mit Preisvergleich.", date: "14. August 2026", readTime: "11 Min.", updated: "5. Oktober 2026", featured: true, pgLink: "pc-it-zubehoer" },
      { slug: "heimkino-einrichten-guide", title: "Beamer, Leinwand & Sound: So richtest du dein Heimkino richtig ein", excerpt: "Lumen, Kontrast, Leinwandtyp und Soundsystem im Überblick – so baust du dir ein Heimkino, das wirklich überzeugt.", date: "16. August 2026", readTime: "11 Min.", updated: "4. Oktober 2026", featured: true, pgLink: "heimkino" },
      { slug: "monitor-oder-beamer-kaufratgeber", title: "Monitor oder Beamer? Was für Büro, Gaming und Heimkino wirklich passt", excerpt: "Reaktionszeit, Bildschirmdiagonale und Lumen im Vergleich – welches Gerät für welchen Einsatzzweck die bessere Wahl ist.", date: "17. August 2026", readTime: "9 Min.", updated: "4. Oktober 2026", pgLink: "monitore,beamer" },
      { slug: "smart-home-nachruesten-guide", title: "Smart Home nachrüsten: Schalter, Steckdosen & Steuerung im Vergleich", excerpt: "Zigbee, WLAN oder Matter? So rüstest du dein Zuhause smart nach, ohne bei Kompatibilität oder Datenschutz Fehler zu machen.", date: "18. August 2026", readTime: "9 Min.", updated: "4. Oktober 2026", pgLink: "smart-home-steuerungstechnik" },
      { slug: "mesh-wlan-router-repeater-guide", title: "Mesh-WLAN, Router oder Repeater? Der WLAN-Ausbau-Guide", excerpt: "Schlechtes WLAN in bestimmten Zimmern? Mesh-System, Repeater oder Powerline-Adapter im Vergleich – welche Lösung wirklich zu deiner Wohnung passt, mit Preisvergleich.", date: "9. September 2026", readTime: "10 Min.", updated: "5. Oktober 2026", featured: true, pgLink: "wlan-router-mesh" },
      { slug: "kopfhoerer-typ-in-ear-open-ear-over-ear", title: "In-Ear, Open-Ear oder Over-Ear? So findest du den richtigen Kopfhörer-Typ", excerpt: "True Wireless, Open-Ear-Clips oder ANC-Over-Ear – mit EarFun als Praxisbeispiel im Preisvergleich.", date: "28. August 2026", readTime: "7 Min.", featured: true, pgLink: "kopfhoerer-lautsprecher" },
      { slug: "handyhuellen-kaufen-material-schutz", title: "Handyhülle kaufen: Material, Schutzwirkung und Passform im Überblick", excerpt: "Silikon, Hartplastik oder Hybrid — welches Hüllenmaterial wirklich schützt.", date: "30. August 2026", readTime: "9 Min.", updated: "5. Oktober 2026", pgLink: "handyhuellen" },
      { slug: "elektroheizung-kaufen-heizluefter-konvektor-oelradiator", title: "Elektroheizung kaufen: Heizlüfter, Konvektor oder Ölradiator?", excerpt: "Heizlüfter, Heizstrahler, Konvektor oder Ölradiator – welcher Typ für welchen Einsatzzweck taugt und was er im Betrieb wirklich kostet, mit Preisvergleich.", date: "22. September 2026", readTime: "7 Min.", featured: true, pgLink: "heizung" },
    ],
  },
  {
    slug: "uhren-zeitmesser",
    name: "Uhren & Zeitmesser",
    description: "Von der Alltagsuhr bis zur Luxusuhr, plus Smartwatch-Armbänder im Guide.",
    pgLink: "uhren",
    posts: [
      { slug: "uhren-kaufen-ratgeber", title: "Automatik oder Quarz? Was beim Uhrenkauf wirklich zählt", excerpt: "Automatik oder Quarz? Welches Material hält am längsten? Der komplette Uhren-Ratgeber mit Preisvergleich.", date: "1. August 2026", readTime: "10 Min.", updated: "5. Oktober 2026", featured: true, pgLink: "uhren" },
      { slug: "luxusuhren-kaufen", title: "Luxusuhren kaufen 2026: Was einen hohen Preis rechtfertigt", excerpt: "Material, Limitierung und Fertigung im Check – mit der Dark Matter 4 von Tsarbomba als Praxisbeispiel im Preisvergleich.", date: "4. August 2026", readTime: "11 Min.", updated: "5. Oktober 2026", featured: true, pgLink: "uhren" },
      { slug: "smartwatch-armband-kaufen-guide", title: "Passt jedes Ersatzarmband an jede Smartwatch? Kompatibilität erklärt", excerpt: "Ersatzarmband für Apple Watch, Samsung, Garmin, Fitbit oder Xiaomi gesucht? Kompatibilität, Material und Größe im Guide.", date: "4. August 2026", readTime: "9 Min.", updated: "5. Oktober 2026", featured: true, pgLink: "smartwatch-armbaender" },
    ],
  },
  {
    slug: "gesundheit",
    name: "Gesundheit",
    description: "Nahrungsergänzung, Pflege- und Massagegeräte sicher auswählen.",
    pgLink: "gesundheit",
    posts: [
      { slug: "gesundheitsprodukte-online-kaufen", title: "Gesundheitsprodukte online kaufen: Worauf du achten musst", excerpt: "Nahrungsergänzungsmittel, Massagegeräte & Co. sicher kaufen – Qualität erkennen, Fakes vermeiden und bis zu 35% sparen.", date: "16. Juli 2026", readTime: "6 Min.", pgLink: "gesundheit" },
      { slug: "rezeptfreie-medikamente-online-kaufen", title: "Rezeptfreie Medikamente online kaufen: OTC & Homöopathie im Preisvergleich", excerpt: "Apothekenpflichtig, freiverkäuflich oder verschreibungspflichtig? Der Unterschied erklärt – plus Preisvergleich für OTC-Medikamente, Homöopathie und Nahrungsergänzung.", date: "8. September 2026", readTime: "7 Min.", featured: true, pgLink: "gesundheit" },
      { slug: "vitamin-d-mangel-herbst-winter", title: "Vitamin D Mangel im Winter: Symptome, Dosierung & Preisvergleich", excerpt: "Warum die Vitamin-D-Bildung ab Oktober in Deutschland fast zum Stillstand kommt, welche Dosierung sinnvoll ist und was Vitamin D3 im Preisvergleich wirklich kostet.", date: "22. September 2026", readTime: "6 Min.", featured: true, pgLink: "nahrungsergaenzung-vitamine" },
    ],
  },
  {
    slug: "suesswaren-genuss",
    name: "Süßwaren & Genuss",
    description: "Schokolade, Pralinen und Geschenkideen für Genießer im Kaufberatungs-Check.",
    pgLink: "suesswaren",
    posts: [
      { slug: "schokolade-pralinen-kaufen", title: "Pralinen, Tafel oder Geschenkbox? So findest du die richtige Schokolade", excerpt: "Kakaoanteil, Herkunft und Verarbeitung im Überblick – mit Venchi als Praxisbeispiel im Preisvergleich.", date: "7. August 2026", readTime: "9 Min.", updated: "5. Oktober 2026", featured: true, pgLink: "suesswaren" },
    ],
  },
  {
    slug: "buero-schreibwaren",
    name: "Büro & Schreibwaren",
    description: "Ordner, Schreibgeräte und Schreibtisch-Zubehör im Kaufberatungs-Check.",
    pgLink: "buero-schreibwaren",
    posts: [
      { slug: "hoehenverstellbarer-schreibtisch-kaufen-motoren-tragkraft-guide", title: "Höhenverstellbarer Schreibtisch kaufen: Motoren, Tragkraft und Gestell", excerpt: "Ein oder zwei Motoren, Tragkraft, Höhenbereich und Gestell oder komplett: worauf es beim Steh-Sitz-Schreibtisch ankommt.", date: "22. Dezember 2026", readTime: "8 Min.", pgLink: "schreibtische" },
      { slug: "buero-grundausstattung-was-du-wirklich-brauchst", title: "Büro-Grundausstattung: Was du wirklich brauchst (und was nicht)", excerpt: "Ordner, Schreibgeräte, Klebeband und Schreibtisch-Zubehör: Womit du dein Homeoffice sinnvoll ausstattest, ohne unnötig Geld auszugeben – mit Preisvergleich.", date: "25. September 2026", readTime: "10 Min.", updated: "5. Oktober 2026", featured: true, pgLink: "buero-schreibwaren" },
    ],
  },
  {
    slug: "balkonkraftwerke-solar",
    name: "Balkonkraftwerke & Solar",
    description: "Leistung, Speicher und Montage – Kaufberatung für Balkonkraftwerke und Solaranlagen.",
    pgLink: "balkonkraftwerke",
    posts: [
      { slug: "balkonkraftwerk-kaufen", title: "Mit oder ohne Speicher? So wählst du das richtige Balkonkraftwerk", excerpt: "800-Watt-Einspeisegrenze, Speicher und Montage im Überblick – mit Indevolt als Praxisbeispiel im Preisvergleich.", date: "8. August 2026", readTime: "7 Min.", featured: true, pgLink: "balkonkraftwerke" },
    ],
  },
  {
    slug: "werkzeug-heimwerken",
    name: "Werkzeug & Heimwerken",
    description: "Handwerkzeug, Elektrowerkzeug und Arbeitsschutz im Kaufberatungs-Check.",
    pgLink: "werkzeug-heimwerken",
    posts: [
      { slug: "akkuschrauber-kaufen-12v-18v-drehmoment-guide", title: "Akkuschrauber kaufen: 12 V oder 18 V, Drehmoment und Akku", excerpt: "12 V oder 18 V, wie viel Drehmoment du brauchst und warum das Akkusystem zählt: Kaufhilfe mit Preisbeispielen.", date: "21. Dezember 2026", readTime: "8 Min.", pgLink: "elektrowerkzeug" },
      { slug: "messwerkzeuge-kaufen-ratgeber", title: "Messwerkzeuge kaufen: Welches Werkzeug taugt wofür?", excerpt: "Bandmaß, Wasserwaage, Messschieber, Laser und Spannungsprüfer im Überblick: wofür sie taugen, wie genau sie sein müssen und worauf es beim Kauf ankommt.", date: "4. Oktober 2026", readTime: "9 Min.", pgLink: "messwerkzeuge" },
      { slug: "werkstatt-ausstattung-was-du-wirklich-brauchst", title: "Werkstatt ausstatten: Was du wirklich brauchst (und was nicht)", excerpt: "Womit du deine Werkstatt sinnvoll ausstattest, ohne unnötig Geld auszugeben – mit Contorion als Praxisbeispiel im Preisvergleich.", date: "14. August 2026", readTime: "10 Min.", updated: "4. Oktober 2026", featured: true, pgLink: "werkzeug-heimwerken" },
      { slug: "elektroinstallation-kaufen", title: "Elektroinstallation kaufen: Schalterprogramm, Dosentyp und Sicherheit im Überblick", excerpt: "Unterputz oder Aufputz, Schalterprogramm-Kompatibilität und Schutzkontakt — worauf es wirklich ankommt.", date: "30. August 2026", readTime: "11 Min.", updated: "5. Oktober 2026", featured: true, pgLink: "elektroinstallation" },
      { slug: "arbeitskleidung-arbeitsschutz-kaufen", title: "Arbeitskleidung & Arbeitsschutz kaufen: Passform, Norm und Material im Überblick", excerpt: "Schutzhelm, Knieschoner oder Warnschutz — worauf es bei Arbeitsschutzausrüstung wirklich ankommt.", date: "30. August 2026", readTime: "11 Min.", updated: "5. Oktober 2026", pgLink: "arbeitskleidung-arbeitsschutz" },
      { slug: "beschlaege-schloesser-kaufen", title: "Beschläge & Schlösser kaufen: Material, Maße und Belastbarkeit im Überblick", excerpt: "Edelstahl oder beschichteter Stahl, welches Bohrbild passt und worauf es bei Belastbarkeit ankommt.", date: "30. August 2026", readTime: "11 Min.", updated: "5. Oktober 2026", pgLink: "beschlaege-schloesser" },
      { slug: "materialbearbeitung-fraeser-schleifscheiben-kaufen", title: "Fräser, Trenn- und Schleifscheiben kaufen: Material, Norm und Maschinenkompatibilität", excerpt: "Welche Scheibe für welches Material, worauf bei Durchmesser und Drehzahl zu achten ist.", date: "30. August 2026", readTime: "11 Min.", updated: "5. Oktober 2026", pgLink: "materialbearbeitung" },
    ],
  },
  {
    slug: "kosmetik-beauty",
    name: "Kosmetik & Beauty",
    description: "Make-up, Hautpflege und natürliche Kosmetik im Kaufberatungs-Check.",
    pgLink: "kosmetik-beauty",
    posts: [
      { slug: "elektrische-zahnbuerste-kaufen-schall-oszillierend-guide", title: "Elektrische Zahnbürste kaufen: Technik, Andruckkontrolle und Preise", excerpt: "Oszillierend-rotierend oder Schall, Andruckkontrolle und Folgekosten: worauf es bei der elektrischen Zahnbürste ankommt.", date: "21. Dezember 2026", readTime: "7 Min.", pgLink: "koerperpflege" },
      { slug: "koerperpflege-kaufen-hauttyp-guide", title: "Körperpflege kaufen: Duschgel, Lotion und Öl nach Hauttyp", excerpt: "Hauttyp erkennen, Produktarten vergleichen, Inhaltsstoffe lesen und Preise pro 100 ml im Blick behalten.", date: "13. Oktober 2026", readTime: "9 Min.", pgLink: "koerperpflege" },
      { slug: "make-up-grundausstattung-guide", title: "Make-up Grundausstattung: Teint, Augen und Lippen", excerpt: "Welche Basisprodukte du brauchst, wie du Farbton und Textur findest und worauf du bei Hygiene und Haltbarkeit achtest.", date: "13. Oktober 2026", readTime: "9 Min.", pgLink: "make-up-gesicht" },
      { slug: "haarpflege-kaufen-haartyp-guide", title: "Haarpflege kaufen: Shampoo, Kur und Co. nach Haartyp", excerpt: "Haartyp bestimmen, Produktarten verstehen, Inhaltsstoffe lesen und Preise pro 100 ml vergleichen.", date: "13. Oktober 2026", readTime: "9 Min.", pgLink: "haarpflege" },
      { slug: "natuerliche-kosmetik-fruchtpigmente", title: "Fruchtpigmente statt Chemie? Was natürliche Kosmetik wirklich bringt", excerpt: "Vegane Kosmetik, Fruchtpigmente statt synthetischer Farbstoffe – mit 100% Pure als Praxisbeispiel im Preisvergleich.", date: "14. August 2026", readTime: "6 Min.", featured: true, pgLink: "kosmetik-beauty" },
      { slug: "parfuem-kaufen-edt-edp-guide", title: "Parfüm kaufen: EDT, EDP oder Parfum? Der Konzentrations-Guide", excerpt: "Eau de Toilette, Eau de Parfum oder Parfum Extrait – was den Preisunterschied wirklich erklärt und wie lange ein Duft tatsächlich hält, mit Preisvergleich.", date: "9. September 2026", readTime: "10 Min.", updated: "5. Oktober 2026", featured: true, pgLink: "parfuem" },
      { slug: "gesichtspflege-routine-hauttyp-guide", title: "Gesichtspflege-Routine: Die 4 Schritte, die wirklich zählen", excerpt: "Reinigung, Serum, Feuchtigkeitscreme und Sonnenschutz – welche Routine für welchen Hauttyp Sinn ergibt, mit Preisvergleich für jedes Budget.", date: "9. September 2026", readTime: "7 Min.", featured: true, pgLink: "gesichtspflege" },
    ],
  },
  {
    slug: "haustiere",
    name: "Haustiere",
    description: "Futter, Zubehör und Ausstattung für Hund und Katze im Kaufberatungs-Check.",
    pgLink: "tierbedarf",
    posts: [
      { slug: "kaninchenstall-kaufen-groesse-winter-schutz-guide", title: "Kaninchenstall kaufen: Größe, Winter und Schutz im Überblick", excerpt: "Platzbedarf, Winterschutz und Ausbruchsicherheit: worauf es beim Kaninchenstall ankommt, mit Rechenbeispielen.", date: "22. Dezember 2026", readTime: "8 Min.", pgLink: "kleintiere-voegel" },
      { slug: "hundebett-kaufen-groesse-material-guide", title: "Hundebett kaufen: Größe messen, Material und Preise", excerpt: "Größe messen, Material und waschbare Bezüge: worauf es beim Hundebett ankommt, mit Preisbeispielen.", date: "21. Dezember 2026", readTime: "7 Min.", pgLink: "hunde" },
      { slug: "kratzbaum-kaufen-stabilitaet-hoehe-guide", title: "Kratzbaum kaufen: Stabilität, Höhe und Material im Vergleich", excerpt: "Standfläche, Sisalstämme, Höhe und Preis: worauf es beim Kratzbaum ankommt, mit Preisbeispielen.", date: "21. Dezember 2026", readTime: "7 Min.", pgLink: "katzen" },
      { slug: "haustierbedarf-online-kaufen", title: "Hunde- und Katzenbedarf online kaufen: Der Praxis-Guide", excerpt: "Futterqualität erkennen, die richtige Größe bei Betten und Geschirren finden und worauf du bei Zubehör achten solltest.", date: "18. August 2026", readTime: "8 Min.", updated: "5. Oktober 2026", featured: true, pgLink: "tierbedarf" },
    ],
  },
  {
    slug: "auto-fahrzeug",
    name: "Auto & Fahrzeugzubehör",
    description: "Dachboxen, Pflegeprodukte und Sicherheitsausstattung fürs Fahrzeug im Kaufberatungs-Check.",
    pgLink: "auto-fahrzeugzubehoer",
    posts: [
      { slug: "auto-zubehoer-kaufratgeber", title: "Auto-Zubehör kaufen: Von der Dachbox bis zur Anhängerkupplung", excerpt: "Traglast, Kompatibilität und Sicherheitsnormen im Überblick – worauf es beim Kauf von Auto-Zubehör wirklich ankommt.", date: "19. August 2026", readTime: "9 Min.", updated: "4. Oktober 2026", pgLink: "auto-fahrzeugzubehoer" },
      { slug: "e-scooter-blinkerpflicht-neue-regeln-2027", title: "E-Scooter 2027: Blinkerpflicht und neue Regeln ab März", excerpt: "Blinker nur für neue Modelle, neue Verkehrsregeln für alle: was sich 2027 für E-Scooter ändert.", date: "26. Dezember 2026", readTime: "4 Min.", featured: true, pgLink: "e-scooter" },
      { slug: "e-scooter-kaufen-strassenzulassung", title: "E-Scooter kaufen 2027: Straßenzulassung, ABE und Preise", excerpt: "Mit oder ohne Straßenzulassung? ABE, eKFV und Reichweite im Überblick – worauf es beim E-Scooter-Kauf wirklich ankommt.", date: "1. September 2026", readTime: "10 Min.", updated: "26. Dezember 2026", featured: true, pgLink: "e-scooter" },
      { slug: "hoverboard-kaufen-ratgeber", title: "Hoverboard kaufen: Zollgröße, Sicherheit & Kart-Umbau erklärt", excerpt: "6,5\" oder 8,5\" Zoll, mit oder ohne Sitz? Worauf es beim Hoverboard-Kauf wirklich ankommt – Sicherheitszertifikat, Geländetauglichkeit und Preisvergleich.", date: "19. September 2026", readTime: "9 Min.", updated: "5. Oktober 2026", featured: true, pgLink: "hoverboards" },
    ],
  },
  {
    slug: "spartipps-preisvergleich",
    name: "Spartipps & Preisvergleich",
    description: "So nutzt du Preisvergleiche richtig und sparst bei jedem Einkauf.",
    pgLink: "",
    posts: [
      { slug: "schnaeppchen-tipps-2026", title: "15 Schnäppchen-Tipps 2026: So sparst du hunderte Euro", excerpt: "Wie du nie wieder zu viel bezahlst – diese 15 Tricks funktionieren sofort und kosten dich nichts.", date: "19. Juli 2026", readTime: "6 Min.", featured: true, pgLink: "" },
      { slug: "preisvergleich-tipps", title: "Preisvergleich richtig nutzen: So sparst du bis zu 40%", excerpt: "Gleiche Produkte, verschiedene Preise – manchmal bis zu 40% Unterschied. So nutzt du Preisvergleich optimal.", date: "15. Juli 2026", readTime: "5 Min.", pgLink: "" },
      { slug: "bestes-preis-leistungs-verhaeltnis-finden", title: "Wie finde ich das beste Preis-Leistungs-Verhältnis? 6 Kriterien, die wirklich zählen", excerpt: "Nicht der günstigste Preis, sondern die richtige Bewertung von Qualität, Nutzungsdauer und Ausstattung entscheidet. So gehst du strukturiert vor.", date: "27. August 2026", readTime: "9 Min.", updated: "4. Oktober 2026", featured: true, pgLink: "" },
      { slug: "original-oder-kompatibel-zubehoer-kaufen", title: "Original oder Nachbau? Wann sich Original-Zubehör lohnt", excerpt: "Auto, Handy, Akkus und Haushalt: Wo Original-Zubehör sinnvoll ist und wo Alternativen sicher funktionieren.", date: "27. August 2026", readTime: "10 Min.", updated: "5. Oktober 2026", pgLink: "" },
      { slug: "gutscheincodes-richtig-einloesen", title: "Gutscheincodes richtig einlösen: Mindestbestellwert, Ausschlüsse und Ablauf im Überblick", excerpt: "Warum ein Rabattcode manchmal nicht funktioniert: Mindestbestellwert, ausgeschlossene Marken und Ablaufzeiten im Überblick, damit du beim nächsten Einkauf wirklich sparst.", date: "31. August 2026", readTime: "6 Min.", featured: true, pgLink: "" },
    ],
  },
  {
    slug: "familie-kinder",
    name: "Familie & Kinder",
    description: "Schulstart, Kita-Ausstattung und alles rund ums Familienleben im Kaufberatungs-Check.",
    pgLink: "baby-world",
    posts: [
      { slug: "basteln-mit-kindern-winter-bastelbedarf-guide", title: "Basteln mit Kindern im Winter: Bastelbedarf im Überblick", excerpt: "Welche Sets und Materialien sich eignen, was sie kosten und worauf du bei Altersangabe und Kleinteilen achtest.", date: "15. Dezember 2026", readTime: "6 Min.", pgLink: "basteln-kreativbedarf" },
      { slug: "kindersitz-kaufen-i-size-guide", title: "Kindersitz kaufen: i-Size, Größen und Einbau", excerpt: "Pflicht, UN R129, Sitzarten und Einbau: worauf es beim Kindersitz ankommt.", date: "4. Dezember 2026", readTime: "7 Min.", pgLink: "kindersitze" },
      { slug: "rc-auto-flugzeug-kaufen-guide", title: "RC-Auto, Flugzeug oder Boot richtig wählen", excerpt: "Alter, 2,4 GHz, Akku und Flugregeln: ferngesteuerte Modelle mit Preisbeispielen.", date: "4. Dezember 2026", readTime: "6 Min.", pgLink: "modellbau-rc" },
      { slug: "schulstart-kita-ratgeber", title: "Schulanfang Checkliste 2026: Was dein Kind wirklich braucht", excerpt: "Schulranzen, Stifte, Babytrage & mehr: Die komplette Checkliste für Schulanfang und Kita-Start – mit Preisvergleich, damit du nicht zu viel zahlst.", date: "26. August 2026", readTime: "8 Min.", featured: true, pgLink: "taschen-koffer,buero-schreibwaren,laptops,baby-ausstattung" },
      { slug: "spielzeug-kaufen-sicherheit-alter", title: "Spielzeug kaufen: Altersfreigabe, Sicherheit und Prüfzeichen im Überblick", excerpt: "GS-Zeichen, Altersfreigabe und Kleinteile — worauf es beim Spielzeugkauf wirklich ankommt.", date: "30. August 2026", readTime: "10 Min.", updated: "5. Oktober 2026", pgLink: "spielzeug" },
      { slug: "kinderwagen-kaufen-typ-guide", title: "Kinderwagen kaufen: Buggy, Kombikinderwagen oder Geschwisterwagen?", excerpt: "Welcher Kinderwagen-Typ wirklich zu eurem Alltag passt, worauf du beim Kauf achten solltest und wo sich ein Trio-Set lohnt, mit Preisvergleich.", date: "9. September 2026", readTime: "10 Min.", updated: "5. Oktober 2026", featured: true, pgLink: "kinderwagen-unterwegs" },
      { slug: "babyschlafsack-tog-wert-guide", title: "Babyschlafsack kaufen: Welcher TOG-Wert für welche Jahreszeit?", excerpt: "0.5, 1.0 oder 2.5 TOG – wie der TOG-Wert mit Raumtemperatur zusammenhängt und wie viele Schlafsäcke du wirklich brauchst, mit Preisvergleich.", date: "9. September 2026", readTime: "6 Min.", featured: true, pgLink: "kinderzimmer" },
    ],
  },
  {
    slug: "motorrad-zubehoer",
    name: "Motorrad & Zubehör",
    description: "Passgenauigkeit, Komfort und Optik — Kaufberatung für Motorradzubehör.",
    pgLink: "motorradzubehoer",
    posts: [
      { slug: "motorradzubehoer-kaufen", title: "Motorradzubehör kaufen: Passgenauigkeit, Komfort und Optik im Überblick", excerpt: "Windschutzscheibe, Sozius-Rückenpolster oder Chrom-Zubehör — mit Kohl DE als Praxisbeispiel im Preisvergleich.", date: "30. August 2026", readTime: "10 Min.", updated: "5. Oktober 2026", featured: true, pgLink: "motorradzubehoer" },
    ],
  },
  {
    slug: "kueche-haushaltsgeraete",
    name: "Küche & Haushaltsgeräte",
    description: "Standmixer, Toaster, Fritteusen und mehr – Kaufberatung für elektrische Küchenhelfer.",
    pgLink: "kueche",
    posts: [
      { slug: "wasserkocher-kaufen-material-fuellmenge-guide", title: "Wasserkocher kaufen: Material, Füllmenge und Kalkschutz", excerpt: "Edelstahl, Glas oder Kunststoff, Füllmenge und Entkalken: worauf es beim Wasserkocher ankommt.", date: "21. Dezember 2026", readTime: "7 Min.", pgLink: "wasserkocher" },
      { slug: "kaffeevollautomat-kaufen-worauf-achten-guide", title: "Kaffeevollautomat kaufen: Worauf es wirklich ankommt", excerpt: "Mahlwerk, Brühgruppe, Milchsystem und Pflege: worauf es beim Kaffeevollautomaten ankommt, mit Preisbeispielen.", date: "21. Dezember 2026", readTime: "8 Min.", pgLink: "kaffeevollautomaten" },
      { slug: "kuechengeraete-vergleich-kaufratgeber", title: "Küchengeräte im Vergleich: Standmixer, Toaster, Fritteuse & Co. richtig wählen", excerpt: "Toaster oder Sandwichmaker? Standmixer oder Küchenmaschine? Kaffeevollautomat oder Kapselmaschine? Der komplette Küchengeräte-Ratgeber mit Preisvergleich.", date: "19. August 2026", readTime: "8 Min.", featured: true, pgLink: "mikrowellen,toaster,standmixer-puerierstaebe,kuechenmaschinen,fritteusen-heissluftfritteusen,kaffeevollautomaten,kochplatten-kochfelder,eierkocher,kleine-kuechengeraete,wasserkocher,kaffeemaschinen" },
      { slug: "tragbare-espressomaschine-kaufen", title: "Tragbare Espressomaschine kaufen: Der Reise-Guide", excerpt: "Ohne Steckdose, ohne Kompromiss: Wie tragbare Espressomaschinen für Camping, Van Life und Büro funktionieren und worauf du beim Kauf achten solltest – mit Preisvergleich.", date: "19. September 2026", readTime: "9 Min.", updated: "5. Oktober 2026", featured: true, pgLink: "kaffeemaschinen" },
    ],
  },
  {
    slug: "anlaesse-geschenke",
    name: "Anlässe & Geschenke",
    description: "Muttertag, Ostern, Weihnachten und mehr – Geschenkideen nach Budget für jeden Anlass.",
    pgLink: "",
    posts: [
      { slug: "valentinstag-geschenke-ideen-2027", title: "Valentinstag-Geschenke 2027: Ideen nach Budget", excerpt: "Schmuck, Parfüm, Süßes oder Persönliches: Geschenkideen zum Valentinstag am 14. Februar 2027, nach Budget.", date: "21. Dezember 2026", readTime: "7 Min.", pgLink: "schmuck,parfuem,suesswaren" },
      { slug: "technik-geschenke-weihnachten-2026-smartwatch-kopfhoerer-tablet", title: "Technik-Geschenke zu Weihnachten 2026: Was gefragt ist", excerpt: "Bitkom-Zahlen zu Smartwatch, Kopfhörer und Tablet, Preisbeispiele nach Budget und Last-minute-Tipps.", date: "15. Dezember 2026", readTime: "6 Min.", pgLink: "smartwatches,kopfhoerer-lautsprecher,tablets" },
      { slug: "muttertag-geschenkideen", title: "Muttertag-Geschenke: Ideen nach Budget", excerpt: "Schmuck, Kosmetik oder Schokolade? Geschenkideen für den Muttertag nach Budget – mit Preisvergleich.", date: "1. September 2026", readTime: "6 Min.", featured: true, pgLink: "schmuck,kosmetik-beauty,suesswaren" },
      { slug: "ostern-geschenkideen-osternest", title: "Osternest füllen: Geschenkideen für jeden", excerpt: "Schokolade, kleines Spielzeug oder beides? So füllst du das Osternest richtig – mit Preisvergleich.", date: "1. September 2026", readTime: "6 Min.", featured: true, pgLink: "suesswaren,spielzeug" },
      { slug: "weihnachtsgeschenke-ideen-guide", title: "Weihnachtsgeschenke: Ideen nach Budget", excerpt: "Schmuck, Kopfhörer oder Naschereien? Geschenkideen für Weihnachten nach Budget und Empfänger – mit Preisvergleich.", date: "1. September 2026", readTime: "9 Min.", updated: "4. Dezember 2026", featured: true, pgLink: "schmuck,kopfhoerer-lautsprecher,suesswaren" },
      { slug: "hochzeitsgeschenke-brautpaar-gaeste", title: "Hochzeit planen: Brautkleid, Schmuck und Geschenke im Preisvergleich", excerpt: "Vom Brautkleid über Schmucksets bis zu Gastgeschenken – was für Brautpaar, Gäste und Ausstatter wirklich zählt, mit Preisvergleich.", date: "9. September 2026", readTime: "7 Min.", featured: true, pgLink: "brautkleider,schmuck,suesswaren" },
    ],
  },
  {
    slug: "sport-fitness",
    name: "Sport & Fitness",
    description: "Fußballschuhe, Trikots und mehr – Kaufberatung für Sport und Bewegung.",
    pgLink: "sportschuhe",
    posts: [
      { slug: "kurzhanteln-kaufen-gewicht-material-guide", title: "Kurzhanteln kaufen: Gewicht, Material und Sets im Vergleich", excerpt: "Welches Gewicht, welches Material, feste oder verstellbare Hanteln? Kaufhilfe mit Preis pro Kilogramm.", date: "21. Dezember 2026", readTime: "7 Min.", pgLink: "fitness-krafttraining" },
      { slug: "heimtrainer-kaufen-fitnessbike-ergometer-rudergeraet-guide", title: "Heimtrainer kaufen: Bike, Ergometer, Rudergerät", excerpt: "Typen, Kaufkriterien und Preisbeispiele für den Trainingsstart zu Hause.", date: "15. Dezember 2026", readTime: "8 Min.", pgLink: "heimtrainer" },
      { slug: "fussballschuhe-kaufen-bodenbelag-guide", title: "Fußballschuhe kaufen nach Bodenbelag: FG, AG, SG, MG, TF oder IC?", excerpt: "Welche Fußballschuhe für welchen Boden? FG, AG, SG, MG, TF und IC in einer Tabelle erklärt, mit Tipps zu Passform, Pflege und Preisvergleich.", date: "9. September 2026", readTime: "5 Min.", updated: "24. Dezember 2026", featured: true, pgLink: "sportschuhe" },
      { slug: "walking-pad-kaufen-under-desk-treadmill", title: "Walking Pad kaufen: Der Under-Desk-Treadmill-Guide", excerpt: "Gehen statt sitzen im Homeoffice: Wie du das richtige Walking Pad für unter den Schreibtisch findest – Lautstärke, Geschwindigkeit und Platzbedarf im Vergleich.", date: "19. September 2026", readTime: "11 Min.", updated: "5. Oktober 2026", featured: true, pgLink: "laufbaender" },
    ],
  },
];

// Post dates are hand-authored strings like "17. August 2026" — parse them
// so posts can sort newest-first instead of relying on source order, which
// drifts as posts get added to whichever category they belong to.
const GERMAN_MONTHS: Record<string, number> = {
  januar: 0, februar: 1, märz: 2, april: 3, mai: 4, juni: 5,
  juli: 6, august: 7, september: 8, oktober: 9, november: 10, dezember: 11,
};

export function parseGermanDate(date: string): number {
  const match = date.match(/^(\d{1,2})\.\s*(\w+)\s*(\d{4})$/);
  if (!match) return 0;
  const [, day, month, year] = match;
  const monthIndex = GERMAN_MONTHS[month.toLowerCase()];
  if (monthIndex === undefined) return 0;
  return new Date(Number(year), monthIndex, Number(day)).getTime();
}

function byDateDesc<T extends { date: string }>(a: T, b: T): number {
  return parseGermanDate(b.date) - parseGermanDate(a.date);
}

export function getAllPosts(): (BlogPost & { category: BlogCategory })[] {
  return BLOG_CATEGORIES.flatMap((cat) => cat.posts.map((p) => ({ ...p, category: cat }))).sort(byDateDesc);
}

export function getCategory(slug: string): BlogCategory | undefined {
  const category = BLOG_CATEGORIES.find((c) => c.slug === slug);
  if (!category) return undefined;
  return { ...category, posts: [...category.posts].sort(byDateDesc) };
}

export function getPost(slug: string): (BlogPost & { category: BlogCategory }) | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function pgUrl(categorySlug: string): string {
  if (!categorySlug) return "https://www.preisgucken.de";
  // /kategorie/[slug] is the real dedicated category page (own SEO metadata,
  // vendor filters, subcategory pills) — used whenever a single category
  // applies. Multi-category hubs (e.g. "schlafen,sitzen,gartenmoebel") have
  // no single matching dedicated page, so those fall back to the homepage's
  // own multi-category filter instead.
  return categorySlug.includes(",")
    ? `https://www.preisgucken.de/?category=${categorySlug}`
    : `https://www.preisgucken.de/kategorie/${categorySlug}`;
}
