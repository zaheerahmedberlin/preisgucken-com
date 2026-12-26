import type { Metadata } from "next";
import BlogProducts from "@/components/BlogProducts";

export const metadata: Metadata = {
  title: "E-Scooter 2027: Blinkerpflicht und neue Regeln ab März",
  description: "E-Scooter Regeln 2027: Für wen die Blinkerpflicht gilt, was sich ab 1. März ändert und ob du jetzt noch ein 2026er Modell kaufen kannst.",
  keywords: ["e scooter neue regeln 2027", "e scooter blinkerpflicht", "ekfv novelle 2027", "e scooter nachrüsten blinker", "e scooter gehweg radverkehr frei"],
  openGraph: {
    title: "E-Scooter 2027: Blinkerpflicht und neue Regeln ab März",
    description: "E-Scooter Regeln 2027: Für wen die Blinkerpflicht gilt, was sich ab 1. März ändert und ob du jetzt noch ein 2026er Modell kaufen kannst.",
    url: "https://www.preisgucken.com/blog/e-scooter-blinkerpflicht-neue-regeln-2027/",
    type: "article",
    publishedTime: "2026-12-26",
    modifiedTime: "2026-12-26",
    images: [{ url: "https://www.preisgucken.com/opengraph-image/", width: 1200, height: 630, alt: "E-Scooter 2027: Blinkerpflicht und neue Regeln ab März" }],
  },
  alternates: { canonical: "https://www.preisgucken.com/blog/e-scooter-blinkerpflicht-neue-regeln-2027/" },
  twitter: { card: "summary_large_image", title: "E-Scooter 2027: Blinkerpflicht und neue Regeln ab März", description: "E-Scooter Regeln 2027: Für wen die Blinkerpflicht gilt, was sich ab 1. März ändert und ob du jetzt noch ein 2026er Modell kaufen kannst." },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    "image": "https://www.preisgucken.com/opengraph-image/",
    "headline": "E-Scooter 2027: Blinkerpflicht und neue Regeln ab März",
    "datePublished": "2026-12-26",
    "dateModified": "2026-12-26",
    "author": {
      "@type": "Organization",
      "name": "Preisgucken"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Preisgucken",
      "url": "https://www.preisgucken.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.preisgucken.com/logo.png"
      }
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Muss ich meinen E-Scooter mit Blinkern nachrüsten?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Nein. Laut Bundesverkehrsministerium dürfen Fahrzeuge mit Betriebserlaubnis unverändert weiter genutzt werden. Die neuen technischen Anforderungen gelten für Fahrzeuge ab Baujahr 2027."
        }
      },
      {
        "@type": "Question",
        "name": "Darf 2027 noch ein E-Scooter ohne Blinker verkauft werden?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Ja, wenn er Baujahr 2026 oder früher ist und eine Allgemeine Betriebserlaubnis oder Einzelbetriebserlaubnis hat."
        }
      },
      {
        "@type": "Question",
        "name": "Ab wann gelten die neuen Verkehrsregeln für E-Scooter?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Ab dem 1. März 2027. Dann stehen die Verhaltensregeln in der StVO und sind weitgehend an den Radverkehr angeglichen."
        }
      },
      {
        "@type": "Question",
        "name": "Darf man mit dem E-Scooter ab 2027 auf dem Gehweg fahren?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Nur dort, wo er mit dem Zusatzzeichen „Radverkehr frei“ freigegeben ist. Auf normalen Gehwegen bleibt das Fahren verboten."
        }
      },
      {
        "@type": "Question",
        "name": "Ändern sich Höchstgeschwindigkeit oder Mindestalter?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "In den Angaben des Ministeriums zur Novelle ist dazu keine Änderung genannt. Die Verordnung sieht höchstens 20 km/h und ein Mindestalter von 14 Jahren vor."
        }
      }
    ]
  }
];

export default function EScooterRegeln2027Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="container py-5" style={{ maxWidth: 820 }}>
        <nav className="mb-4 small text-muted">
          <a href="/" className="text-muted text-decoration-none">Startseite</a> › <a href="/blog/" className="text-muted text-decoration-none">Blog</a> › E-Scooter Regeln 2027
        </nav>

        <header className="mb-5">
          <span className="tag mb-3 d-inline-block">Ratgeber</span>
          <h1 className="brand-heading fw-bold display-6 mb-3">E-Scooter 2027: Blinkerpflicht und neue Regeln ab März</h1>
          <p className="lead text-muted">
            2027 ändert sich für E-Scooter einiges. Hier steht, was für deinen vorhandenen Scooter gilt und was
            nur neue Modelle betrifft.
          </p>
          <div className="d-flex gap-3 small text-muted mt-3">
            <span>📅 26. Dezember 2026</span>
            <span>⏱ 4 Min. Lesezeit</span>
            <span>✍️ Preisgucken-Redaktion</span>
          </div>
        </header>

        <div className="alert alert-info">
          <strong>Kurz gesagt:</strong> Neu gebaute E-Scooter ab Baujahr 2027 brauchen Blinker. Wer schon einen
          zugelassenen E-Scooter hat, muss nichts nachrüsten. Am 1. März 2027 ändern sich außerdem Verkehrsregeln,
          die für alle gelten.
        </div>
        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Die Änderungen im Überblick</h2>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark">
                <tr><th>Was</th><th>Ab wann</th><th>Für wen</th></tr>
              </thead>
              <tbody>
                <tr><td>Blinker vorgeschrieben</td><td>Baujahr 2027</td><td>Neu produzierte E-Scooter</td></tr>
                <tr><td>Neue Verkehrsregeln in der StVO</td><td>1. März 2027</td><td>Alle Fahrer</td></tr>
                <tr><td>Höhere Verwarnungsgelder (z. B. Gehweg, zu zweit fahren)</td><td>mit den neuen Regeln</td><td>Alle Fahrer</td></tr>
                <tr><td>Strengere Technik-Anforderungen (Akku, Tests)</td><td>Baujahr 2027</td><td>Neue Fahrzeuge</td></tr>
              </tbody>
            </table>
          </div>
        </section>
        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Blinkerpflicht: Wer ist betroffen?</h2>
          <p>
            Die Pflicht trifft neue Fahrzeuge, nicht deinen vorhandenen Scooter. Das Bundesverkehrsministerium beantwortet die Frage nach einer Nachrüstpflicht mit Nein: Fahrzeuge mit Betriebserlaubnis dürfen unverändert weiterfahren.
          </p>
          <p>
            Auch Händler dürfen 2027 noch Modelle mit Baujahr 2026 oder früher verkaufen, sofern sie eine Allgemeine Betriebserlaubnis (ABE) oder Einzelbetriebserlaubnis haben.
          </p>
        </section>
        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Neue Verkehrsregeln ab 1. März 2027</h2>
          <p>
            Die Regeln wandern aus der Elektrokleinstfahrzeuge-Verordnung in die Straßenverkehrs-Ordnung und werden möglichst an den Radverkehr angeglichen:
          </p>
          <ul>
            <li><strong>Grünpfeil für Radverkehr:</strong> Er gilt dann auch für E-Scooter. Du darfst nach dem Anhalten bei Rot rechts abbiegen.</li>
            <li><strong>„Radverkehr frei“:</strong> Gehwege, Fußgängerzonen und Busspuren mit diesem Zusatzzeichen dürfen auch E-Scooter nutzen.</li>
            <li><strong>Nebeneinander fahren:</strong> Ist erlaubt, wenn du den Verkehr nicht behinderst.</li>
            <li><strong>Bußgelder:</strong> Fahren auf dem Gehweg und zu zweit auf einem Scooter wird teurer.</li>
          </ul>
          <p>
            Städte können E-Scooter weiterhin örtlich ausschließen und für Leih-Scooter eigene Abstellflächen vorgeben.
          </p>
        </section>
        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Was gleich bleibt</h2>
          <ul>
            <li>Höchstens <strong>20 km/h</strong> bauartbedingte Geschwindigkeit.</li>
            <li>Mindestalter <strong>14 Jahre</strong>.</li>
            <li>Höchstens <strong>500 Watt Nenndauerleistung</strong> (bei selbstbalancierenden Fahrzeugen gelten andere Werte).</li>
            <li>Höchstens <strong>55 kg</strong> Gewicht ohne Fahrer.</li>
            <li><strong>ABE oder Einzelbetriebserlaubnis</strong> und eine gültige <strong>Versicherungsplakette</strong>.</li>
          </ul>
          <p>
            Die Plakette muss jedes Jahr erneuert werden. Ab dem 1. März 2027 gilt das neue Verkehrsjahr mit blauer Schrift, die schwarze Plakette von 2026 läuft dann ab.
          </p>
        </section>
        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Jetzt kaufen oder auf 2027er Modelle warten?</h2>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark">
                <tr><th>Kaufe jetzt, wenn …</th><th>Warte, wenn …</th></tr>
              </thead>
              <tbody>
                <tr><td>du den Scooter gleich brauchst</td><td>du Blinker unbedingt willst</td></tr>
                <tr><td>ein Modell mit ABE dir so reicht</td><td>du erst im Frühjahr fahren möchtest</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            Frage beim Händler nach dem Baujahr und der ABE. Und bedenke: Wer jetzt eine Plakette kauft, kann die aktuelle nur noch bis Ende Februar 2027 nutzen.
          </p>
          <p>
            Manche Angebote nennen 1000 Watt oder mehr und werben gleichzeitig mit Straßenzulassung. Solche Zahlen können die Spitzenleistung meinen. Für die Zulassung zählt die Nenndauerleistung. Prüfe sie vor dem Kauf in den Unterlagen.
          </p>
        </section>
        <BlogProducts slug="e-scooter-blinkerpflicht-neue-regeln-2027" />

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Häufige Fragen</h2>
          <h3 className="h6 fw-bold mt-3">Muss ich meinen E-Scooter mit Blinkern nachrüsten?</h3>
          <p>Nein. Laut Bundesverkehrsministerium dürfen Fahrzeuge mit Betriebserlaubnis unverändert weiter genutzt werden. Die neuen technischen Anforderungen gelten für Fahrzeuge ab Baujahr 2027.</p>
          <h3 className="h6 fw-bold mt-3">Darf 2027 noch ein E-Scooter ohne Blinker verkauft werden?</h3>
          <p>Ja, wenn er Baujahr 2026 oder früher ist und eine Allgemeine Betriebserlaubnis oder Einzelbetriebserlaubnis hat.</p>
          <h3 className="h6 fw-bold mt-3">Ab wann gelten die neuen Verkehrsregeln für E-Scooter?</h3>
          <p>Ab dem 1. März 2027. Dann stehen die Verhaltensregeln in der StVO und sind weitgehend an den Radverkehr angeglichen.</p>
          <h3 className="h6 fw-bold mt-3">Darf man mit dem E-Scooter ab 2027 auf dem Gehweg fahren?</h3>
          <p>Nur dort, wo er mit dem Zusatzzeichen „Radverkehr frei“ freigegeben ist. Auf normalen Gehwegen bleibt das Fahren verboten.</p>
          <h3 className="h6 fw-bold mt-3">Ändern sich Höchstgeschwindigkeit oder Mindestalter?</h3>
          <p>In den Angaben des Ministeriums zur Novelle ist dazu keine Änderung genannt. Die Verordnung sieht höchstens 20 km/h und ein Mindestalter von 14 Jahren vor.</p>
        </section>
        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Quellen</h2>
          <ul>
            <li><a href="https://www.bmv.de/SharedDocs/DE/Artikel/StV/Strassenverkehr/elektrokleinstfahrzeuge-verordnung-faq-novelle.html" target="_blank" rel="noopener">Bundesverkehrsministerium: Fragen und Antworten zur eKFV-Novelle</a></li>
            <li><a href="https://www.gesetze-im-internet.de/ekfv/BJNR075610019.html" target="_blank" rel="noopener">Gesetze im Internet: Elektrokleinstfahrzeuge-Verordnung (eKFV)</a></li>
          </ul>
          <p className="small text-muted">Stand: 26. Dezember 2026. Allgemeine Information, keine Rechtsberatung.</p>
        </section>
        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Weiterlesen</h2>
          <ul>
            <li><a href="/blog/e-scooter-kaufen-strassenzulassung/">E-Scooter kaufen: Straßenzulassung, ABE und Preise</a></li>
            <li><a href="/blog/hoverboard-kaufen-ratgeber/">Hoverboard kaufen: Wo du damit fahren darfst</a></li>
          </ul>
        </section>

        <div className="mt-5 pt-4 border-top">
          <a href="/blog/" className="text-muted text-decoration-none small">← Zurück zum Blog</a>
        </div>
      </article>
    </>
  );
}
