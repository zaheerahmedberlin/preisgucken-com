import type { Metadata } from "next";
import BlogProducts from "@/components/BlogProducts";

export const metadata: Metadata = {
  title: "Heizkörper kaufen: Typ 22 oder 33, Maße, Anschluss",
  description: "Typ 11, 22 oder 33? Bauhöhe, Anschluss und Wärmepumpe: Worauf du beim Heizkörper-Kauf achtest, mit Preisbeispielen aus dem Vergleich.",
  keywords: ["heizkörper kaufen", "heizkörper typ 22 oder 33", "heizkörper anschluss unten mittig", "heizkörper größe", "heizkörper wärmepumpe", "austauschheizkörper"],
  openGraph: {
    title: "Heizkörper kaufen: Typ 22 oder 33, Maße und Anschluss",
    description: "Typ 22 oder 33, Maße, Anschluss und Wärmepumpe: der Heizkörper-Guide mit Preisbeispielen.",
    url: "https://www.preisgucken.com/blog/heizkoerper-kaufen-typ-22-33-anschluss-guide/",
    type: "article",
    publishedTime: "2026-12-21",
    images: [{ url: "https://www.preisgucken.com/opengraph-image/", width: 1200, height: 630, alt: "Heizkörper kaufen" }],
  },
  alternates: { canonical: "https://www.preisgucken.com/blog/heizkoerper-kaufen-typ-22-33-anschluss-guide/" },
  twitter: {
    card: "summary_large_image",
    title: "Heizkörper kaufen: Typ 22 oder 33, Maße und Anschluss",
    description: "Typ 22 oder 33, Maße, Anschluss und Wärmepumpe: der Heizkörper-Guide mit Preisbeispielen.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  image: "https://www.preisgucken.com/opengraph-image/",
  headline: "Heizkörper kaufen: Typ 22 oder 33, Maße und Anschluss",
  datePublished: "2026-12-21",
  author: { "@type": "Organization", name: "Preisgucken" },
  publisher: {
    "@type": "Organization",
    name: "Preisgucken",
    url: "https://www.preisgucken.com",
    logo: { "@type": "ImageObject", url: "https://www.preisgucken.com/logo.png" },
  },
};

export default function HeizkoerperKaufenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="container py-5" style={{ maxWidth: 820 }}>
        <nav className="mb-4 small text-muted">
          <a href="/" className="text-muted text-decoration-none">Startseite</a> › <a href="/blog/" className="text-muted text-decoration-none">Blog</a> › Heizkörper kaufen
        </nav>

        <header className="mb-5">
          <span className="tag mb-3 d-inline-block">Möbel & Wohnen</span>
          <h1 className="brand-heading fw-bold display-6 mb-3">Heizkörper kaufen: Typ 22 oder 33, Maße und Anschluss</h1>
          <p className="lead text-muted">
            Ein neuer Heizkörper passt nur, wenn Typ, Maße und Anschluss zum Raum und zu den vorhandenen Leitungen passen. Hier siehst du, worauf es ankommt, wie du Fehlkäufe vermeidest und was Heizkörper im aktuellen Vergleich kosten.
          </p>
          <div className="d-flex gap-3 small text-muted mt-3">
            <span>📅 21. Dezember 2026</span>
            <span>⏱ 8 Min. Lesezeit</span>
            <span>✍️ Preisgucken-Redaktion</span>
          </div>
        </header>

        <div className="alert alert-warning small mb-5">
          🔧 <strong>Wichtig vorweg:</strong> Dieser Beitrag ist eine Kaufhilfe und keine Fachplanung. Die nötige Heizleistung hängt vom Raum und vom Gebäude ab, und der Einbau gehört in die Hände eines Fachbetriebs.
        </div>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Typ 11, 21, 22 oder 33: Was die Zahlen bedeuten</h2>
          <p>Die Typenzahl gibt an, wie viele Heizplatten und wie viele Konvektorbleche ein Plattenheizkörper hat. Ein Typ 22 besitzt zwei Heizplatten und zwei Konvektorbleche, ein Typ 33 drei Platten und drei Bleche. Bei gleicher Länge und Höhe leistet der Typ 33 mehr, ist aber tiefer und schwerer.</p>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark"><tr><th>Typ</th><th>Aufbau</th><th>Typisch für</th></tr></thead>
              <tbody>
                <tr><td><strong>Typ 22</strong></td><td>2 Platten, 2 Konvektorbleche</td><td>Der häufigste Standard, guter Kompromiss aus Leistung und Bautiefe</td></tr>
                <tr><td><strong>Typ 33</strong></td><td>3 Platten, 3 Konvektorbleche</td><td>Mehr Leistung auf kleiner Wandfläche, etwa unter schmalen Fenstern</td></tr>
              </tbody>
            </table>
          </div>
          <p>Die Bautiefe unterscheidet sich je nach Hersteller. Gängige Ratgeber nennen für den Typ 22 rund 10 cm und für den Typ 33 rund 16 cm. Prüfe immer das Datenblatt des konkreten Modells und rechne den Wandabstand dazu.</p>
          <p>Wer einen Typ 22 gegen einen Typ 33 tauschen will, muss auch das Gewicht bedenken: Wand und Halterung müssen den schwereren Heizkörper tragen. Das klärst du am besten vorab mit einem Fachbetrieb.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Der Anschluss entscheidet, ob der Heizkörper passt</h2>
          <p>Viele Fehlkäufe passieren hier. Die vorhandenen Rohre liegen an einer festen Stelle, und der neue Heizkörper muss genau dazu passen. Zu unterscheiden sind vor allem diese Bauarten:</p>
          <ul>
            <li><strong>Austauschheizkörper</strong> mit Maßen nach DIN, gedacht für den Tausch gegen einen alten Heizkörper ohne neue Rohre.</li>
            <li><strong>Ventilheizkörper (Universalheizkörper)</strong> mit Anschlüssen unten links oder rechts.</li>
            <li><strong>Mittelanschlussheizkörper</strong> mit Anschluss unten in der Mitte.</li>
            <li><strong>Kompaktheizkörper</strong> mit seitlichem Anschluss.</li>
          </ul>
          <p>Schau vor dem Kauf nach, auf welcher Seite die Anschlüsse liegen, und miss den Abstand der Rohre. Im Zweifel hilft ein Foto der Anschlüsse im Gespräch mit dem Händler oder Installateur.</p>
        </section>

        <BlogProducts slug="heizkoerper-kaufen-typ-22-33-anschluss-guide" />

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Bauhöhe, Breite und Heizleistung</h2>
          <p>Gemessen wird die verfügbare Höhe vom Boden bis zur Unterkante der Fensterbank. Zum Boden sollte etwas Abstand bleiben, damit Luft zirkulieren kann und du darunter reinigen kannst. Häufig werden dafür etwa 10 bis 12 cm genannt, die genaue Angabe steht im Datenblatt des Modells.</p>
          <p>Wie viel Leistung ein Raum braucht, lässt sich nicht pauschal sagen. Viessmann empfiehlt, die Heizlast raumweise berechnen zu lassen, und ein Utopia-Ratgeber nennt dafür die Berechnung nach DIN EN 12831. Ein zu großer Heizkörper ist nicht automatisch besser: Eine überdimensionierte Heizfläche kann ineffizient arbeiten. Für den Kauf gilt: erst Heizlast, dann Typ, Höhe und Breite wählen.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Heizkörper und Wärmepumpe</h2>
          <p>Wer eine Wärmepumpe plant, sollte die Heizkörper mitdenken. Mehrere Energieversorger und Ratgeber nennen dieselbe Faustregel: Je größer die Heizfläche, desto niedriger darf die Vorlauftemperatur sein. Niedrigere Vorlauftemperaturen sind für Wärmepumpen günstig.</p>
          <ul>
            <li>Oft genügt es laut Entega, einzelne zu kleine Heizkörper durch größere zu ersetzen.</li>
            <li>Als Niedertemperaturheizkörper gelten für die staatliche Förderung laut Entega Modelle, die für höchstens 55 °C Vorlauftemperatur ausgelegt sind.</li>
            <li>Gliederheizkörper lassen sich laut EnBW nur schwer mit einer Wärmepumpe kombinieren.</li>
          </ul>
          <p>Welche Heizkörper in deinem Haus nötig sind, klärt eine Heizlastberechnung durch einen Fachbetrieb.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Preisbeispiele aus dem aktuellen Vergleich</h2>
          <p>Heizkörper sind in der Anschaffung günstig, wenn man Typ und Größe kennt. Ein Auszug aus dem Preisvergleich (Stand 21. Dezember 2026, Preise ändern sich):</p>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark"><tr><th>Produkt</th><th>Typ</th><th>Maße</th><th>Preis</th></tr></thead>
              <tbody>
                <tr><td>Viessmann Austauschheizkörper</td><td>Typ 22</td><td>H555 × B400</td><td>119,90 €</td></tr>
                <tr><td>Viessmann Universalheizkörper</td><td>Typ 22</td><td>H500 × B400</td><td>126,90 €</td></tr>
                <tr><td>Viessmann Mittenanschlussheizkörper</td><td>Typ 22</td><td>H500 × B400</td><td>138,90 €</td></tr>
                <tr><td>Viessmann Universalheizkörper</td><td>Typ 33</td><td>H300 × B700</td><td>201,90 €</td></tr>
                <tr><td>Viessmann Universalheizkörper</td><td>Typ 33</td><td>H500 × B600</td><td>205,90 €</td></tr>
              </tbody>
            </table>
          </div>
          <p className="small text-muted">Gleiche Höhe und Breite, anderer Anschluss: Der Mittenanschluss kostet hier rund 12 € mehr als der Universalheizkörper, spart aber im Altbau womöglich den Umbau der Rohre. Zubehör wie Thermostatköpfe beginnt bei etwa 13,90 €, smarte Heizkörperthermostate bei rund 28 €.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Checkliste vor dem Kauf</h2>
          <ol>
            <li><strong>Altes Modell messen:</strong> Bauhöhe, Breite, Bautiefe und Abstand der Anschlüsse notieren.</li>
            <li><strong>Anschlussart bestimmen:</strong> seitlich, unten links oder rechts, unten mittig?</li>
            <li><strong>Heizleistung klären:</strong> Heizlast berechnen lassen, besonders vor einem Wärmepumpen-Umstieg.</li>
            <li><strong>Gewicht und Wand prüfen:</strong> Konsolen oder Halterungen müssen zum Typ passen.</li>
            <li><strong>Einbau planen:</strong> Heizungsarbeiten gehören in die Hände eines Fachbetriebs.</li>
          </ol>
          <div className="alert alert-info small">💡 <strong>Sparfuchs-Tipp:</strong> Vergleiche bei gleicher Typ-, Höhen- und Breitenangabe den Preis, nicht nur den Markennamen. Gleiche Maße bedeuten bei Plattenheizkörpern nicht automatisch dieselbe Leistung, das Datenblatt gibt sie an.</div>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h5 mb-2">Quellen</h2>
          <ul className="small">
            <li><a href="https://www.enbw.com/blog/wohnen/modernisieren-und-bauen/heizkoerper-berechnen-das-ist-die-richtige-groesse/" target="_blank" rel="noopener noreferrer">EnBW: Heizkörper berechnen</a></li>
            <li><a href="https://www.obi.de/magazin/bauen/haustechnik/heizung/heizkoerper-typen" target="_blank" rel="noopener noreferrer">OBI: Heizkörpertypen</a></li>
            <li><a href="https://www.entega.de/blog/waermepumpe-heizkoerper" target="_blank" rel="noopener noreferrer">Entega: Wärmepumpe und Heizkörper</a></li>
            <li><a href="https://www.enbw.com/blog/wohnen/modernisieren-und-bauen/neue-waermepumpe-welche-heizkoerper-eignen-sich/" target="_blank" rel="noopener noreferrer">EnBW: Neue Wärmepumpe, welche Heizkörper?</a></li>
            <li><a href="https://www.viessmann.de/de/wissen/technik-und-systeme/waermepumpe/waermepumpenheizkoerper.html" target="_blank" rel="noopener noreferrer">Viessmann: Wärmepumpenheizkörper</a></li>
          </ul>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h5 mb-2">Weiterlesen</h2>
          <ul className="small">
            <li><a href="/blog/elektroheizung-kaufen-heizluefter-konvektor-oelradiator/">Elektroheizung kaufen: Heizlüfter, Konvektor oder Ölradiator?</a></li>
            <li><a href="/blog/smart-home-nachruesten-guide/">Smart Home nachrüsten: Der Guide</a></li>
            <li><a href="/blog/balkonkraftwerk-kaufen/">Balkonkraftwerk kaufen</a></li>
          </ul>
        </section>

        <div className="card p-4 text-center mb-5" style={{ background: "var(--pg-blue-light)", border: "none" }}>
          <h3 className="h5 fw-bold mb-2">Heizkörper im Preisvergleich</h3>
          <p className="text-muted small mb-3">
            Typ 22 und Typ 33, Austausch- und Mittenanschlussheizkörper: aktuelle Preise auf Preisgucken.de vergleichen.
          </p>
          <a href="https://www.preisgucken.de/kategorie/heizkoerper" className="btn btn-brand px-4" target="_blank" rel="noopener">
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
