import type { Metadata } from "next";
import BlogProducts from "@/components/BlogProducts";

export const metadata: Metadata = {
  title: "Powerbank kaufen: Kapazität, Ladeleistung, Flug",
  description: "mAh in Wh umrechnen, 100-Wh-Grenze im Flugzeug und Preis pro Kapazität: Kaufhilfe für die Powerbank mit Preisbeispielen.",
  keywords: ["powerbank kaufen", "powerbank kapazität", "powerbank flugzeug", "powerbank 20000 mah", "powerbank wh umrechnen", "powerbank ladeleistung"],
  openGraph: {
    title: "Powerbank kaufen: Kapazität, Ladeleistung und Mitnahme im Flugzeug",
    description: "mAh, Wh, Ladeleistung und Flugregeln: der Powerbank-Guide mit Preis pro 10.000 mAh.",
    url: "https://www.preisgucken.com/blog/powerbank-kaufen-kapazitaet-flugzeug-guide/",
    type: "article",
    publishedTime: "2026-12-21",
    images: [{ url: "https://www.preisgucken.com/opengraph-image/", width: 1200, height: 630, alt: "Powerbank kaufen" }],
  },
  alternates: { canonical: "https://www.preisgucken.com/blog/powerbank-kaufen-kapazitaet-flugzeug-guide/" },
  twitter: {
    card: "summary_large_image",
    title: "Powerbank kaufen: Kapazität, Ladeleistung und Mitnahme im Flugzeug",
    description: "mAh, Wh, Ladeleistung und Flugregeln: der Powerbank-Guide mit Preis pro 10.000 mAh.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  image: "https://www.preisgucken.com/opengraph-image/",
  headline: "Powerbank kaufen: Kapazität, Ladeleistung und Mitnahme im Flugzeug",
  datePublished: "2026-12-21",
  author: { "@type": "Organization", name: "Preisgucken" },
  publisher: {
    "@type": "Organization",
    name: "Preisgucken",
    url: "https://www.preisgucken.com",
    logo: { "@type": "ImageObject", url: "https://www.preisgucken.com/logo.png" },
  },
};

export default function PowerbankKaufenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="container py-5" style={{ maxWidth: 820 }}>
        <nav className="mb-4 small text-muted">
          <a href="/" className="text-muted text-decoration-none">Startseite</a> › <a href="/blog/" className="text-muted text-decoration-none">Blog</a> › Powerbank kaufen
        </nav>

        <header className="mb-5">
          <span className="tag mb-3 d-inline-block">Elektronik & Technik</span>
          <h1 className="brand-heading fw-bold display-6 mb-3">Powerbank kaufen: Kapazität, Ladeleistung und Mitnahme im Flugzeug</h1>
          <p className="lead text-muted">
            Eine Powerbank mit viel Kapazität klingt immer besser, doch im Flugzeug gilt eine Grenze, und beim Preis lohnt der Vergleich pro Kapazität. Hier erfährst du, wie du mAh in Wh umrechnest, welche Regeln für die Mitnahme gelten und was Powerbanks im Vergleich kosten.
          </p>
          <div className="d-flex gap-3 small text-muted mt-3">
            <span>📅 21. Dezember 2026</span>
            <span>⏱ 8 Min. Lesezeit</span>
            <span>✍️ Preisgucken-Redaktion</span>
          </div>
        </header>

        <div className="alert alert-warning small mb-5">
          ✈️ <strong>Hinweis:</strong> Die Regeln der Fluggesellschaften unterscheiden sich und ändern sich. Frage vor dem Flug bei deiner Airline nach, statt dich nur auf Blogartikel zu verlassen.
        </div>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">mAh in Wh umrechnen</h2>
          <p>Auf Powerbanks steht meist die Kapazität in Milliamperestunden (mAh). Für Flugregeln zählt dagegen die Energie in Wattstunden (Wh). Die übliche Faustformel lautet: mAh × 3,7 V ÷ 1.000 = Wh. Die Spannung kann je nach Hersteller abweichen, darum lohnt der Blick aufs Etikett.</p>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark"><tr><th>Kapazität</th><th>Rechnung</th><th>Ergebnis</th></tr></thead>
              <tbody>
                <tr><td>5.000 mAh</td><td>5.000 × 3,7 ÷ 1.000</td><td>etwa 18,5 Wh</td></tr>
                <tr><td>10.000 mAh</td><td>10.000 × 3,7 ÷ 1.000</td><td>etwa 37 Wh</td></tr>
                <tr><td>20.000 mAh</td><td>20.000 × 3,7 ÷ 1.000</td><td>etwa 74 Wh</td></tr>
                <tr><td>27.000 mAh</td><td>27.000 × 3,7 ÷ 1.000</td><td>etwa 99,9 Wh</td></tr>
                <tr><td>30.000 mAh</td><td>30.000 × 3,7 ÷ 1.000</td><td>etwa 111 Wh</td></tr>
              </tbody>
            </table>
          </div>
          <p>Mit 27.000 mAh liegt eine Powerbank rechnerisch knapp unter 100 Wh. Viele Geräte geben die Wh-Zahl direkt auf dem Gehäuse an, das ist die verlässlichste Angabe.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Im Flugzeug: Die 100-Wh-Grenze</h2>
          <p>Mehrere Quellen nennen übereinstimmend diese Grenzen:</p>
          <ul>
            <li><strong>Bis 100 Wh:</strong> in der Regel ohne Genehmigung im Handgepäck erlaubt.</li>
            <li><strong>100 bis 160 Wh:</strong> nur mit Zustimmung der Fluggesellschaft.</li>
            <li><strong>Über 160 Wh:</strong> nicht erlaubt.</li>
          </ul>
          <p>Powerbanks gehören ins Handgepäck, nie ins Aufgabegepäck. Die Wh-Angabe sollte gut lesbar auf dem Gerät stehen. Einzelne Airlines legen eigene Regeln fest, Ryanair lässt laut Berichten nur Geräte bis 100 Wh zu, und viele begrenzen die Anzahl pro Person. Lies deshalb vor dem Flug die aktuellen Bedingungen deiner Airline.</p>
        </section>

        <BlogProducts slug="powerbank-kaufen-kapazitaet-flugzeug-guide" />

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Ladeleistung und Anschlüsse</h2>
          <p>Neben der Kapazität zählt, wie schnell und womit die Powerbank lädt. In den Produkttiteln stehen Angaben wie 15 Watt, 20 Watt, „Power Delivery“ oder „QC 3.0“. Prüfe, welchen Schnellladestandard dein Handy oder Laptop unterstützt, und achte auf einen USB-C-Anschluss.</p>
          <p>Wichtig ist auch, wie viele Geräte gleichzeitig laden: Manche Modelle haben zwei oder mehr Ausgänge. Dann teilt sich die Leistung auf die Geräte auf.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Preis pro Kapazität</h2>
          <p>Ein fairer Vergleich ist der Preis pro 10.000 mAh. Er zeigt, ob eine größere Powerbank wirklich günstiger ist (Stand 21. Dezember 2026, Preise ändern sich):</p>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark"><tr><th>Produkt</th><th>Kapazität</th><th>Preis</th><th>Preis pro 10.000 mAh</th></tr></thead>
              <tbody>
                <tr><td>Varta Energy 5000</td><td>5.000 mAh</td><td>13,18 €</td><td>26,36 €</td></tr>
                <tr><td>MediaRange Powerbank</td><td>10.000 mAh</td><td>11,95 €</td><td>11,95 €</td></tr>
                <tr><td>Intenso XS10000</td><td>10.000 mAh</td><td>13,49 €</td><td>13,49 €</td></tr>
                <tr><td>Fresh 'n Rebel, 20 W PD</td><td>12.000 mAh</td><td>15,76 €</td><td>13,13 €</td></tr>
                <tr><td>Varta Energy 15000</td><td>15.000 mAh</td><td>14,84 €</td><td>9,89 €</td></tr>
                <tr><td>Intenso XS20000</td><td>20.000 mAh</td><td>20,75 €</td><td>10,38 €</td></tr>
                <tr><td>Intenso F20000, 20 W, PD 3.0</td><td>20.000 mAh</td><td>27,41 €</td><td>13,71 €</td></tr>
                <tr><td>Belkin UltraCharge Pro, 140 W</td><td>27.000 mAh</td><td>181,01 €</td><td>67,04 €</td></tr>
              </tbody>
            </table>
          </div>
          <p className="small text-muted">Kleine Modelle mit 5.000 mAh sind pro Kapazität teurer. Hohe Preise bei großen Geräten gehen oft mit zusätzlicher Ladeleistung einher, im Beispiel mit 140 Watt.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Checkliste vor dem Kauf</h2>
          <ol>
            <li><strong>Kapazität wählen:</strong> 10.000 bis 20.000 mAh decken den Alltag meist ab, mehr brauchst du eher für Laptops und lange Reisen.</li>
            <li><strong>Wh prüfen:</strong> Für den Flug unter 100 Wh bleiben.</li>
            <li><strong>Ladeleistung beachten:</strong> Stimmt sie mit deinem Gerät überein?</li>
            <li><strong>Anschlüsse zählen:</strong> USB-C und gegebenenfalls USB-A.</li>
            <li><strong>Preis pro 10.000 mAh vergleichen.</strong></li>
          </ol>
          <div className="alert alert-info small">💡 <strong>Sparfuchs-Tipp:</strong> Für den Alltag genügen oft 10.000 bis 20.000 mAh. Die Modelle der günstigsten Preisklasse liegen im Vergleich bei etwa 10 bis 14 € pro 10.000 mAh.</div>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h5 mb-2">Weiterlesen</h2>
          <ul className="small">
            <li><a href="/blog/iphone-zubehoer-kaufen-magsafe-ladegeraet-schutzglas/">iPhone-Zubehör kaufen: MagSafe, Schutzglas, Ladegerät</a></li>
            <li><a href="/blog/kabel-und-adapter-kaufen-ratgeber/">Kabel und Adapter kaufen: USB-C, HDMI & Netzwerk richtig wählen</a></li>
            <li><a href="/blog/smartwatch-kaufen-apple-watch-fitnesstracker-guide/">Smartwatch kaufen: Apple Watch oder Tracker?</a></li>
          </ul>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h5 mb-2">Quellen</h2>
          <ul className="small">
            <li><a href="https://www.heise.de/tipps-tricks/Powerbank-im-Flugzeug-das-muessen-Sie-beachten-4595668.html" target="_blank" rel="noopener noreferrer">heise: Powerbank im Flugzeug</a></li>
            <li><a href="https://www.t-online.de/digital/aktuelles/id_101367424/powerbanks-im-flugzeug-das-sind-die-regeln.html" target="_blank" rel="noopener noreferrer">t-online: Powerbanks im Flugzeug</a></li>
            <li><a href="https://www.pcwelt.de/article/2946084/powerbank-im-flugzeug-was-ist-erlaubt.html" target="_blank" rel="noopener noreferrer">PC-WELT: Powerbank im Flugzeug</a></li>
          </ul>
        </section>

        <div className="card p-4 text-center mb-5" style={{ background: "var(--pg-blue-light)", border: "none" }}>
          <h3 className="h5 fw-bold mb-2">Powerbanks im Preisvergleich</h3>
          <p className="text-muted small mb-3">
            Powerbanks von 5.000 bis 27.000 mAh: aktuelle Preise auf Preisgucken.de vergleichen.
          </p>
          <a href="https://www.preisgucken.de/kategorie/handyzubehoer" className="btn btn-brand px-4" target="_blank" rel="noopener">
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
