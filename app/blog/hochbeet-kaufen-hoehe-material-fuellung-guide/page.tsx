import type { Metadata } from "next";
import BlogProducts from "@/components/BlogProducts";

export const metadata: Metadata = {
  title: "Hochbeet kaufen: Höhe, Material, Füllung",
  description: "Welche Höhe ist rückenschonend, Holz oder Metall, und womit füllst du es? Kaufhilfe mit Preisbeispielen für die neue Gartensaison.",
  keywords: ["hochbeet kaufen", "hochbeet holz oder metall", "hochbeet höhe", "hochbeet füllung", "hochbeet bausatz", "hochbeet für balkon"],
  openGraph: {
    title: "Hochbeet kaufen: Höhe, Material und Füllung im Vergleich",
    description: "Höhe, Material und Füllung: der Hochbeet-Guide mit Preisbeispielen.",
    url: "https://www.preisgucken.com/blog/hochbeet-kaufen-hoehe-material-fuellung-guide/",
    type: "article",
    publishedTime: "2026-12-22",
    images: [{ url: "https://www.preisgucken.com/opengraph-image/", width: 1200, height: 630, alt: "Hochbeet kaufen" }],
  },
  alternates: { canonical: "https://www.preisgucken.com/blog/hochbeet-kaufen-hoehe-material-fuellung-guide/" },
  twitter: {
    card: "summary_large_image",
    title: "Hochbeet kaufen: Höhe, Material und Füllung im Vergleich",
    description: "Höhe, Material und Füllung: der Hochbeet-Guide mit Preisbeispielen.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  image: "https://www.preisgucken.com/opengraph-image/",
  headline: "Hochbeet kaufen: Höhe, Material und Füllung im Vergleich",
  datePublished: "2026-12-22",
  author: { "@type": "Organization", name: "Preisgucken" },
  publisher: {
    "@type": "Organization",
    name: "Preisgucken",
    url: "https://www.preisgucken.com",
    logo: { "@type": "ImageObject", url: "https://www.preisgucken.com/logo.png" },
  },
};

export default function HochbeetKaufenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="container py-5" style={{ maxWidth: 820 }}>
        <nav className="mb-4 small text-muted">
          <a href="/" className="text-muted text-decoration-none">Startseite</a> › <a href="/blog/" className="text-muted text-decoration-none">Blog</a> › Hochbeet kaufen
        </nav>

        <header className="mb-5">
          <span className="tag mb-3 d-inline-block">Möbel & Wohnen</span>
          <h1 className="brand-heading fw-bold display-6 mb-3">Hochbeet kaufen: Höhe, Material und Füllung im Vergleich</h1>
          <p className="lead text-muted">
            Wer im Frühjahr Gemüse und Kräuter anbauen möchte, plant jetzt. Ein Hochbeet spart den Rücken, doch nicht jedes „Hochbeet“ im Handel ist hoch. Hier siehst du, worauf du bei Höhe, Material und Füllung achtest und was Hochbeete im Vergleich kosten.
          </p>
          <div className="d-flex gap-3 small text-muted mt-3">
            <span>📅 22. Dezember 2026</span>
            <span>⏱ 8 Min. Lesezeit</span>
            <span>✍️ Preisgucken-Redaktion</span>
          </div>
        </header>

        <div className="alert alert-warning small mb-5">
          🌱 <strong>Gut zu wissen:</strong> Viele Angebote heißen „Hochbeet“, sind aber niedrige Pflanzkästen von 16 bis 45 cm Höhe. Lies die Maße im Titel, bevor du bestellst.
        </div>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Welche Höhe passt zu dir?</h2>
          <p>Die richtige Höhe hängt davon ab, wie du arbeitest. Ratgeber nennen für Gartenarbeit im Stehen 80 bis 100 cm, andere empfehlen 60 bis 80 cm als rückenschonende Arbeitshöhe. Wer lieber im Sitzen arbeitet, ist mit rund 40 cm gut bedient.</p>
          <p>Die Tiefe richtet sich nach deiner Armlänge: Du solltest die Mitte des Beets erreichen, ohne dich weit hineinzulehnen. Das Format des Beets entscheidet damit auch über die Arbeitsfläche.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Holz, Metall oder Stein?</h2>
          <p>Je nach Material unterscheiden sich Haltbarkeit, Pflege und Preis:</p>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark"><tr><th>Material</th><th>Worauf du achten solltest</th></tr></thead>
              <tbody>
                <tr><td><strong>Holz</strong></td><td>Witterungsbeständige Hölzer wie Lärche oder Douglasie werden empfohlen, Holz verwittert über die Jahre</td></tr>
                <tr><td><strong>Metall</strong></td><td>Wände können im Sommer sehr heiß werden, eine Quelle rät zur Isolierung der Innenseiten, etwa mit Styroporplatten</td></tr>
                <tr><td><strong>Stein</strong></td><td>Wird neben Holz und Metall als Option genannt, Aufbau und Preis je nach Produkt prüfen</td></tr>
                <tr><td><strong>Kunststoff</strong></td><td>Ebenfalls möglich, die Lebensdauer hängt vom Material ab</td></tr>
              </tbody>
            </table>
          </div>
          <p>Die Lebensdauer hängt laut einem Ratgeber maßgeblich vom Material ab. Prüfe deshalb in der Beschreibung, aus welchem Holz oder Metall das Beet besteht und ob es beschichtet ist.</p>
        </section>

        <BlogProducts slug="hochbeet-kaufen-hoehe-material-fuellung-guide" />

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Füllung: Das kostet mehr, als du denkst</h2>
          <p>Ein großes Hochbeet braucht viel Füllmaterial. Typisch ist eine Schichtung aus Ästen, Laub, Kompost und Erde. Wer ein großes Beet komplett mit Sackware füllt, kann schnell höhere Kosten haben als erwartet. Plane deshalb Äste und Laub aus dem eigenen Garten ein, wenn du sie hast.</p>
          <p>Bei offenen Hochbeeten im Garten wird häufig ein engmaschiger Draht gegen Wühlmäuse auf dem Untergrund verlegt, bevor die Schichten eingefüllt werden. Standort und Drainage sind weitere Punkte, die vor dem Kauf geklärt sein sollten.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Preisbeispiele aus dem aktuellen Vergleich</h2>
          <p>Ein Auszug aus dem Sortiment (Stand 22. Dezember 2026, Preise ändern sich). Die Höhe ist der entscheidende Unterschied:</p>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark"><tr><th>Produkt</th><th>Maße laut Titel (L × B × H)</th><th>Preis</th></tr></thead>
              <tbody>
                <tr><td>Outsunny Hochbeet sechseckig, Holz</td><td>100 × 92 × 16 cm</td><td>27,90 €</td></tr>
                <tr><td>Outsunny klappbarer Pflanzkasten, Tannenholz</td><td>70 × 30 × 25 cm</td><td>31,90 €</td></tr>
                <tr><td>Outsunny Hochbeet Metall</td><td>105 × 62 × 30 cm</td><td>37,90 €</td></tr>
                <tr><td>Outsunny Hochbeet Metall</td><td>150 × 62 × 30 cm</td><td>37,90 €</td></tr>
                <tr><td>Outsunny Hochbeet Metall mit Abflussöffnung</td><td>60 × 27 × 45 cm</td><td>26,90 €</td></tr>
                <tr><td>Outsunny Hochbeet Holz, schraubenlos</td><td>100 × 100 cm</td><td>42,90 €</td></tr>
                <tr><td>Garantia Hochbeet ERGO QUADRO TurboPlus</td><td>–</td><td>348,48 €</td></tr>
              </tbody>
            </table>
          </div>
          <p className="small text-muted">Die günstigen Modelle sind meist niedrige Pflanzkästen von 16 bis 45 cm Höhe. Für rückenschonende Arbeitshöhen ab 60 cm musst du deutlich genauer suchen oder zu größeren, teureren Modellen greifen.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Checkliste vor dem Kauf</h2>
          <ol>
            <li><strong>Arbeitshöhe festlegen:</strong> Stehen oder Sitzen?</li>
            <li><strong>Maße lesen:</strong> Länge, Breite und vor allem Höhe im Titel prüfen.</li>
            <li><strong>Material wählen:</strong> Holzart, Beschichtung, Isolierung bei Metall.</li>
            <li><strong>Boden planen:</strong> offener Boden oder Wanne? Wühlmausschutz?</li>
            <li><strong>Füllmenge schätzen:</strong> Kosten für Erde und Kompost einrechnen.</li>
          </ol>
          <div className="alert alert-info small">💡 <strong>Sparfuchs-Tipp:</strong> Starte mit einem kleinen Beet für Kräuter und Salat. Wenn es dir gefällt, erweiterst du es im nächsten Jahr.</div>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h5 mb-2">Weiterlesen</h2>
          <ul className="small">
            <li><a href="/blog/gartengeraete-kaufen-ratgeber/">Gartengeräte kaufen: Akku, Kabel oder Benzin?</a></li>
            <li><a href="/blog/gartenmoebel-kaufen-ratgeber/">Polyrattan, Alu oder Holz? Der Gartenmöbel-Materialvergleich</a></li>
            <li><a href="/blog/grill-kaufen-gas-kohle-elektro-guide/">Grill kaufen: Gas, Kohle oder Elektro?</a></li>
          </ul>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h5 mb-2">Quellen</h2>
          <ul className="small">
            <li><a href="https://www.test.de/Nutzgarten-Hochbeete-anlegen-so-wirds-gemacht-4992993-0/" target="_blank" rel="noopener noreferrer">Stiftung Warentest: Hochbeet anlegen in 6 Schritten</a></li>
            <li><a href="https://www.immowelt.de/ratgeber/news/hochbeet-aus-holz-stein-oder-metall-welches-passt-zu-dir" target="_blank" rel="noopener noreferrer">immowelt: Hochbeet aus Holz, Stein oder Metall</a></li>
            <li><a href="https://utopia.de/ratgeber/hochbeet-selber-bauen-einfache-anleitung-mit-hilfreichen-tipps_60236/" target="_blank" rel="noopener noreferrer">utopia: Hochbeet selber bauen</a></li>
            <li><a href="https://test-stiftung.de/hochbeet-tests" target="_blank" rel="noopener noreferrer">Stiftung Warentest: Hochbeet Tests</a></li>
          </ul>
        </section>

        <div className="card p-4 text-center mb-5" style={{ background: "var(--pg-blue-light)", border: "none" }}>
          <h3 className="h5 fw-bold mb-2">Hochbeete im Preisvergleich</h3>
          <p className="text-muted small mb-3">
            Hochbeete aus Holz und Metall und Pflanzkästen: aktuelle Preise auf Preisgucken.de vergleichen.
          </p>
          <a href="https://www.preisgucken.de/kategorie/hochbeete" className="btn btn-brand px-4" target="_blank" rel="noopener">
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
