import type { Metadata } from "next";
import BlogProducts from "@/components/BlogProducts";

export const metadata: Metadata = {
  title: "Smartes Heizkörperthermostat: Funk, Adapter",
  description: "Matter, Thread, Zigbee oder WLAN? Passt es an dein Ventil, und was kostet ein Set? Kaufhilfe mit Preis pro Thermostat.",
  keywords: ["smartes heizkörperthermostat", "heizkörperthermostat smart kaufen", "heizkörperthermostat matter", "heizkörperthermostat adapter", "heizkörperthermostat ohne hub", "heizkörperthermostat wlan"],
  openGraph: {
    title: "Smartes Heizkörperthermostat kaufen: Funkstandard, Adapter und Preise",
    description: "Funkstandard, Ventil-Adapter und Preis pro Thermostat: der Guide fürs smarte Heizkörperthermostat.",
    url: "https://www.preisgucken.com/blog/smartes-heizkoerperthermostat-kaufen-funk-adapter-guide/",
    type: "article",
    publishedTime: "2026-12-21",
    images: [{ url: "https://www.preisgucken.com/opengraph-image/", width: 1200, height: 630, alt: "Smartes Heizkörperthermostat kaufen" }],
  },
  alternates: { canonical: "https://www.preisgucken.com/blog/smartes-heizkoerperthermostat-kaufen-funk-adapter-guide/" },
  twitter: {
    card: "summary_large_image",
    title: "Smartes Heizkörperthermostat kaufen: Funkstandard, Adapter und Preise",
    description: "Funkstandard, Ventil-Adapter und Preis pro Thermostat: der Guide fürs smarte Heizkörperthermostat.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  image: "https://www.preisgucken.com/opengraph-image/",
  headline: "Smartes Heizkörperthermostat kaufen: Funkstandard, Adapter und Preise",
  datePublished: "2026-12-21",
  author: { "@type": "Organization", name: "Preisgucken" },
  publisher: {
    "@type": "Organization",
    name: "Preisgucken",
    url: "https://www.preisgucken.com",
    logo: { "@type": "ImageObject", url: "https://www.preisgucken.com/logo.png" },
  },
};

export default function SmartesHeizkoerperthermostatPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="container py-5" style={{ maxWidth: 820 }}>
        <nav className="mb-4 small text-muted">
          <a href="/" className="text-muted text-decoration-none">Startseite</a> › <a href="/blog/" className="text-muted text-decoration-none">Blog</a> › Smartes Heizkörperthermostat kaufen
        </nav>

        <header className="mb-5">
          <span className="tag mb-3 d-inline-block">Elektronik & Technik</span>
          <h1 className="brand-heading fw-bold display-6 mb-3">Smartes Heizkörperthermostat kaufen: Funkstandard, Adapter und Preise</h1>
          <p className="lead text-muted">
            Smarte Heizkörperthermostate lassen sich per App oder Zeitplan steuern. Doch zwischen Funkstandard, Ventilgewinde und Zusatzkosten gibt es mehr zu beachten als beim Preis. Hier siehst du, worauf es ankommt und was einzelne Geräte und Sets im Vergleich kosten.
          </p>
          <div className="d-flex gap-3 small text-muted mt-3">
            <span>📅 21. Dezember 2026</span>
            <span>⏱ 8 Min. Lesezeit</span>
            <span>✍️ Preisgucken-Redaktion</span>
          </div>
        </header>

        <div className="alert alert-warning small mb-5">
          🔥 <strong>Hinweis:</strong> Wie viel ein smartes Thermostat spart, hängt von Haus, Heizung und Gewohnheiten ab. Wir nennen keine Spar-Prozentzahl, weil wir dafür keine belastbare Quelle geprüft haben.
        </div>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Funkstandard: WLAN, Thread, Zigbee oder Matter?</h2>
          <p>Reine WLAN-Thermostate sind laut homeandsmart selten geworden. Die meisten Modelle funken über Thread, Zigbee, DECT ULE oder 868 MHz und brauchen dafür eine Bridge oder Zentrale. Diese Standards sind sparsamer als WLAN und belasten das Heimnetz nicht.</p>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark"><tr><th>Standard</th><th>Was du wissen solltest</th></tr></thead>
              <tbody>
                <tr><td><strong>Matter</strong></td><td>Herstellerübergreifend, Modelle wie Eve Thermo lassen sich in Apple Home, Google Home oder Alexa einbinden</td></tr>
                <tr><td><strong>Thread</strong></td><td>Braucht einen Thread-Border-Router. Beim Eve Thermo ist das laut inside-digital z. B. ein HomePod mini</td></tr>
                <tr><td><strong>Zigbee, DECT ULE, 868 MHz</strong></td><td>Brauchen meist eine Zentrale oder Bridge des Herstellers</td></tr>
                <tr><td><strong>WLAN</strong></td><td>Einfacher Start ohne Zentrale, aber seltener und stromhungriger</td></tr>
              </tbody>
            </table>
          </div>
          <p>Klär vor dem Kauf, welche Zentrale du schon hast. Wer bereits einen Hub, einen smarten Lautsprecher oder ein Apple-Gerät mit Thread-Funktion besitzt, spart sich oft den Aufpreis für die Bridge.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Passt es an dein Ventil?</h2>
          <p>Das ist die häufigste Fehlerquelle. Viele smarte Thermostate nutzen den Standardanschluss M30×1,5, zum Beispiel das Eve Thermo oder das Bosch Smart Home Heizkörper-Thermostat II. Bei anderen Ventilen brauchst du einen Adapter:</p>
          <ul>
            <li><strong>Danfoss:</strong> Die Adapter RA, RAV und RAVL liegen laut Bosch häufig bei. Beim Ventil RA-N nennt Eve einen eigenen Adapter.</li>
            <li><strong>M28×1,5</strong> (etwa Herz, Comap): Hier hilft ein Adapter auf M30×1,5.</li>
            <li><strong>Oventrop mit M30×1,0:</strong> Es gibt Adapter auf M30×1,5, zum Beispiel von Eurotronic.</li>
            <li><strong>Vaillant und Sonderfälle:</strong> Meist ist ein eigener Adapter nötig. Prüfe das Ventil vorab.</li>
          </ul>
          <p>Identifiziere vor dem Kauf Gewinde und Ventiltyp und gleiche beides mit der Kompatibilitätsliste des Herstellers ab. Bei sehr alten oder seltenen Ventilen rät Eve zu einem neuen Ventil mit Standardgewinde. Einzelne Adapter-Übersichten sind älter, zum Beispiel stammt die von Bosch aus 2020. Prüfe sie im Zweifel beim Hersteller.</p>
        </section>

        <BlogProducts slug="smartes-heizkoerperthermostat-kaufen-funk-adapter-guide" />

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Abo, App und Zusatzfunktionen</h2>
          <p>Manche Zusatzfunktionen kosten extra. Laut enpal sind beim Bosch-Thermostat Geofencing und die automatische Fenster-offen-Erkennung nur mit dem kostenpflichtigen Auto-Assist-Abo möglich. inside-digital nennt das tado X als einziges Modell im Test, bei dem ein Abo anfällt.</p>
          <p>Lies deshalb vor dem Kauf nach, welche Funktionen ohne Abo laufen. Prüfe außerdem, ob es die App für dein Handy gibt und ob sich Zeitpläne auch ohne Cloud-Konto einstellen lassen.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Preisbeispiele und Preis pro Thermostat</h2>
          <p>Einzelgeräte beginnen im aktuellen Vergleich bei rund 28 €. Wer mehrere Heizkörper hat, vergleicht am besten den Preis pro Thermostat (Stand 21. Dezember 2026, Preise ändern sich):</p>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark"><tr><th>Produkt</th><th>Angebot</th><th>Preis</th><th>Preis pro Thermostat</th></tr></thead>
              <tbody>
                <tr><td>TP-Link Kasa KE100</td><td>Einzelgerät</td><td>27,95 €</td><td>27,95 €</td></tr>
                <tr><td>SwitchBot Smartes Heizkörperthermostat</td><td>Einzelgerät (zwei Angebote)</td><td>27,95 € bzw. 39,99 €</td><td>27,95 € bzw. 39,99 €</td></tr>
                <tr><td>SwitchBot Smartes Heizkörperthermostat</td><td>3er-Set</td><td>78,95 €</td><td>26,32 €</td></tr>
                <tr><td>tink Basics (Matter over Thread)</td><td>3er-Set</td><td>79,95 €</td><td>26,65 €</td></tr>
                <tr><td>tink Basics (Matter over Thread)</td><td>4er-Set</td><td>99,95 €</td><td>24,99 €</td></tr>
                <tr><td>Netatmo Original</td><td>Einzelgerät</td><td>59,99 €</td><td>59,99 €</td></tr>
                <tr><td>Eve Thermo Matter (5. Gen.)</td><td>Einzelgerät (Tink und shifter)</td><td>62,95 € bis 74,95 €</td><td>62,95 € bis 74,95 €</td></tr>
                <tr><td>Viessmann ViCare Heizkörperthermostat</td><td>Einzelgerät</td><td>108,90 €</td><td>108,90 €</td></tr>
              </tbody>
            </table>
          </div>
          <p className="small text-muted">Sets sind pro Stück oft günstiger, aber nur sinnvoll, wenn du die Anzahl brauchst. Auch Starter-Sets mit Zentrale sind teurer, enthalten aber die Bridge. Preisgucken vergleicht Sets nicht mit Einzelgeräten, weil sie unterschiedliche Produkte sind.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Checkliste vor dem Kauf</h2>
          <ol>
            <li><strong>Zentrale klären:</strong> Hast du schon Hub, Thread-Border-Router oder Smart-Home-System?</li>
            <li><strong>Ventil prüfen:</strong> Gewinde und Typ, bei Bedarf Adapter einplanen.</li>
            <li><strong>Funkstandard wählen:</strong> Matter und Thread sind zukunftssicher, Zigbee und DECT brauchen die passende Zentrale.</li>
            <li><strong>Abo-Kosten prüfen:</strong> Welche Funktionen laufen ohne Abo?</li>
            <li><strong>Preis pro Stück rechnen:</strong> Einzelgerät oder Set?</li>
          </ol>
          <div className="alert alert-info small">💡 <strong>Sparfuchs-Tipp:</strong> Starte mit einem Raum, den du wirklich nutzt, etwa dem Wohnzimmer oder Büro. Wenn alles funktioniert, ergänzt du weitere Heizkörper mit demselben System.</div>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h5 mb-2">Weiterlesen</h2>
          <ul className="small">
            <li><a href="/blog/heizkoerper-kaufen-typ-22-33-anschluss-guide/">Heizkörper kaufen: Typ 22 oder 33, Maße und Anschluss</a></li>
            <li><a href="/blog/smart-home-nachruesten-guide/">Smart Home nachrüsten: Schalter, Steckdosen & Steuerung im Vergleich</a></li>
            <li><a href="/blog/luftentfeuchter-kaufen-typen-groesse-guide/">Luftentfeuchter kaufen: Typen, Größe und Preise im Überblick</a></li>
          </ul>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h5 mb-2">Quellen</h2>
          <ul className="small">
            <li><a href="https://www.homeandsmart.de/smarte-thermostat-test-und-vergleich-2026-100327" target="_blank" rel="noopener noreferrer">homeandsmart: Smarte Heizkörperthermostate</a></li>
            <li><a href="https://www.inside-digital.de/kaufberatungen/smarte-heizkoerperthermostate-test-testsieger-vergleich-2026-bestenliste/amp" target="_blank" rel="noopener noreferrer">inside-digital: Smarte Heizkörperthermostate</a></li>
            <li><a href="https://www.enpal.de/waermepumpe/smart-thermostat-hersteller" target="_blank" rel="noopener noreferrer">enpal: Smart-Thermostat Hersteller</a></li>
            <li><a href="https://evehome.com/de/blog/eve-thermo-adapter?page=1" target="_blank" rel="noopener noreferrer">Eve: Eve Thermo Adapter</a></li>
            <li><a href="https://www.bosch-smarthome.com/be/media/de/content/10_bedienungsanleitungen/heizkoerper_thermostat/adapter_overview.pdf" target="_blank" rel="noopener noreferrer">Bosch Smart Home: Adapter-Übersicht (PDF, 2020)</a></li>
          </ul>
        </section>

        <div className="card p-4 text-center mb-5" style={{ background: "var(--pg-blue-light)", border: "none" }}>
          <h3 className="h5 fw-bold mb-2">Smarte Thermostate im Preisvergleich</h3>
          <p className="text-muted small mb-3">
            Heizkörperthermostate, Sets und Zubehör: aktuelle Preise auf Preisgucken.de vergleichen.
          </p>
          <a href="https://www.preisgucken.de/kategorie/smart-home-steuerungstechnik" className="btn btn-brand px-4" target="_blank" rel="noopener">
            Zum Preisvergleich →
          </a>
        </div>

        <div className="mt-5 pt-4 border-top">
          <a href="/blog/" className="text-muted text-decoration-none small">← Zurück zum Blog</a>
        </div>
      </article>
    </>
  );
}
