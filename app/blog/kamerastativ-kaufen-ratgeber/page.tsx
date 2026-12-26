import type { Metadata } from "next";
import BlogProducts from "@/components/BlogProducts";

export const metadata: Metadata = {
  title: "Carbon oder Aluminium? Kamerastativ finden",
  description: "Kamerastativ kaufen: Carbon oder Aluminium, Stativkopf, Traglast, Beinsegmente und Packmaß, Schnellwechselplatte, Stabilität bei Wind – mit Tabellen und Tipps.",
  keywords: ["kamerastativ kaufen", "reisestativ ratgeber", "carbon oder aluminium stativ", "kugelkopf kaufen", "videostativ kaufen", "einbeinstativ ratgeber", "kamerastativ traglast", "stativ beinsegmente packmaß", "schnellwechselplatte arca swiss", "stativ kugelkopf oder neiger", "stativ wind stabil"],
  openGraph: {
    title: "Carbon oder Aluminium? Kamerastativ finden",
    description: "Reisestativ, Videostativ oder Einbeinstativ? Material, Traglast und Stativkopf im Ratgeber.",
    url: "https://www.preisgucken.com/blog/kamerastativ-kaufen-ratgeber/",
    type: "article",
    publishedTime: "2026-07-29",
    modifiedTime: "2026-10-04",
    images: [{ url: "https://www.preisgucken.com/opengraph-image/", width: 1200, height: 630, alt: "Carbon oder Aluminium? Kamerastativ finden" }],
  },
  alternates: { canonical: "https://www.preisgucken.com/blog/kamerastativ-kaufen-ratgeber/" },
  twitter: {
    card: "summary_large_image",
    title: "Carbon oder Aluminium? Kamerastativ finden",
    description: "Reisestativ, Videostativ oder Einbeinstativ? Material, Traglast und Stativkopf im Ratgeber.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  image: "https://www.preisgucken.com/opengraph-image/",
  headline: "Carbon oder Aluminium? Kamerastativ finden",
  datePublished: "2026-07-29",
  dateModified: "2026-10-04",
  author: { "@type": "Organization", name: "Preisgucken" },
  publisher: {
    "@type": "Organization",
    name: "Preisgucken",
    url: "https://www.preisgucken.com",
    logo: { "@type": "ImageObject", url: "https://www.preisgucken.com/logo.png" },
  },
};

export default function KamerastativKaufenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="container py-5" style={{ maxWidth: 820 }}>
        <nav className="mb-4 small text-muted">
          <a href="/" className="text-muted text-decoration-none">Startseite</a> › <a href="/blog/" className="text-muted text-decoration-none">Blog</a> › Kamerastativ Ratgeber
        </nav>

        <header className="mb-5">
          <span className="tag mb-3 d-inline-block">Kaufberatung</span>
          <h1 className="brand-heading fw-bold display-6 mb-3">Carbon oder Aluminium? Kamerastativ finden</h1>
          <p className="lead text-muted">Carbon oder Aluminium, Kugelkopf oder Videokopf – welches Stativ wirklich zu deinem Einsatzzweck passt.</p>
          <div className="d-flex gap-3 small text-muted mt-3">
            <span>📅 29. Juli 2026</span>
            <span>🔄 Aktualisiert: 4. Oktober 2026</span>
            <span>⏱ 9 Min. Lesezeit</span>
            <span>✍️ Preisgucken-Redaktion</span>
          </div>
        </header>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Schritt 1: Carbon oder Aluminium?</h2>
          <div className="row g-3">
            <div className="col-md-6">
              <div className="card p-4 h-100">
                <h3 className="h6 fw-bold mb-3">🪶 Carbon</h3>
                <ul className="small text-muted mb-0">
                  <li>Meist deutlich leichter als Aluminium</li>
                  <li>Dämpft Vibrationen besser</li>
                  <li>Unempfindlich gegen Korrosion</li>
                  <li>Deutlich teurer in der Anschaffung</li>
                </ul>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card p-4 h-100">
                <h3 className="h6 fw-bold mb-3">⚙️ Aluminium</h3>
                <ul className="small text-muted mb-0">
                  <li>Günstiger, robust im Alltag</li>
                  <li>Schwerer, dafür oft standfester</li>
                  <li>Ideal für Studio- oder Heimeinsatz</li>
                  <li>Gute Wahl für Einsteiger</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Schritt 2: Welcher Stativkopf für welchen Zweck?</h2>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark">
                <tr><th>Stativkopf</th><th>Ideal für</th></tr>
              </thead>
              <tbody>
                <tr><td>Kugelkopf</td><td>Fotografie, schnelles Ausrichten in alle Richtungen</td></tr>
                <tr><td>Fluid-Videokopf</td><td>Video, weiche Schwenks ohne Ruckeln</td></tr>
                <tr><td>3-Wege-Neiger</td><td>Präzise Ausrichtung, Architektur- und Produktfotografie</td></tr>
                <tr><td>Getriebeneiger</td><td>Makro- und Studioaufnahmen mit Feinjustierung</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <BlogProducts slug="kamerastativ-kaufen-ratgeber" />

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Schritt 3: Traglast richtig einschätzen</h2>
          <p>Rechne immer mit Reserve: Die angegebene Traglast eines Stativs sollte mindestens 1,5-mal so hoch sein wie das Gewicht deiner schwersten Kamera-Objektiv-Kombination. So bleibt das Setup auch bei Wind oder beim Anfassen der Kamera stabil.</p>
          <ul className="mb-0">
            <li><strong>Bis 2 kg:</strong> Smartphone-Halterungen, kompakte Reisestative</li>
            <li><strong>2–6 kg:</strong> Systemkameras mit Standardobjektiv</li>
            <li><strong>Über 6 kg:</strong> Vollformatkameras mit Teleobjektiven, Videosetups</li>
          </ul>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Schritt 4: Reisestativ – worauf achten?</h2>
          <ol>
            <li><strong>Packmaß:</strong> Faltbare Beine unter 40 cm passen in die meisten Handgepäckstücke</li>
            <li><strong>Anzahl der Beinsegmente:</strong> Mehr Segmente = kompakter, aber weniger stabil bei Wind</li>
            <li><strong>Maximale Arbeitshöhe:</strong> Sollte mindestens Augenhöhe erreichen, um Rückenschmerzen zu vermeiden</li>
            <li><strong>Mittelsäule umkehrbar:</strong> Praktisch für Makroaufnahmen nah am Boden</li>
          </ol>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Schritt 5: Budget-Orientierung</h2>
          <ul>
            <li><strong>Unter 100 €:</strong> Einsteiger-Stative, meist Aluminium, für Smartphone/leichte Kameras</li>
            <li><strong>100–300 €:</strong> Solide Allrounder mit Kugelkopf, teils schon Carbon</li>
            <li><strong>300–600 €:</strong> Profi-Reisestative, hochwertige Videoköpfe</li>
            <li><strong>Über 600 €:</strong> Profi-Videostative, Cine-Objektivadapter, Spezialzubehör</li>
          </ul>
          <div className="alert alert-info small">
            💡 <strong>Sparfuchs-Tipp:</strong> Stativ-Kits (Stativ + Kopf zusammen) sind meist günstiger als der Einzelkauf. Vergleiche Foto- und Videozubehör auf <a href="https://www.preisgucken.de" target="_blank" rel="noopener">preisgucken.de</a> unter Elektronik &amp; Foto &amp; Optik.
          </div>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Beinsegmente, Höhe und Packmaß</h2>
          <ul>
            <li><strong>Mehr Segmente:</strong> Ein Stativ mit mehr Beinsegmenten lässt sich meist kleiner zusammenfalten, braucht aber mehr Klemmen und ist dadurch etwas weniger stabil.</li>
            <li><strong>Arbeitshöhe:</strong> Ein gutes Stativ erreicht ohne Mittelsäule etwa Augenhöhe. Die Mittelsäule gibt zusätzliche Höhe, macht das Stativ aber wackeliger.</li>
            <li><strong>Packmaß und Gewicht:</strong> Für Reisen zählt das Packmaß, für das Studio die Standfestigkeit.</li>
          </ul>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Schnellwechselplatte und Gewinde</h2>
          <ul>
            <li>Kameras haben in der Regel ein 1/4-Zoll-Stativgewinde, größere Stativköpfe nutzen oft 3/8 Zoll. Prüfe, ob Adapter im Lieferumfang sind.</li>
            <li>Eine Schnellwechselplatte spart Zeit, weil du die Kamera mit einem Handgriff befestigst und löst. Achte auf einen verbreiteten Standard wie Arca-Swiss, damit Zubehör passt.</li>
            <li>Vor dem Kauf prüfen, wie deine Kamera befestigt wird und welcher Anschluss am Stativkopf sitzt.</li>
          </ul>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Stabilität bei Wind und im Gelände</h2>
          <ul>
            <li>Fahre die Beine nur so weit aus wie nötig, die dünnen unteren Segmente sind am anfälligsten.</li>
            <li>Hänge an den Haken der Mittelsäule ein Gewicht, etwa die Fototasche, damit das Stativ ruhiger steht.</li>
            <li>Stelle die Beine auf festem Untergrund und mit gleichem Winkel auf.</li>
          </ul>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Smartphone und Action-Cam</h2>
          <p>Für Smartphone und kleine Kameras reichen leichte Reise- oder Tischstative mit Halterung. Wichtig ist eine feste Klemmung und eine Traglast, die auch das Gewicht von Zubehör wie Mikrofon oder Licht trägt.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Die häufigsten Fehler beim Stativ-Kauf</h2>
          <ol>
            <li><strong>Die Traglast knapp wählen:</strong> Plane mindestens die 1,5-fache Reserve ein.</li>
            <li><strong>Nur auf den Preis achten:</strong> Ein wackeliges Stativ verwackelt Fotos und Videos.</li>
            <li><strong>Den Stativkopf vergessen:</strong> Bei vielen Modellen wird er separat gekauft.</li>
            <li><strong>Zu viele Segmente:</strong> Sie sparen Platz, kosten aber Stabilität.</li>
            <li><strong>Das Gewinde nicht prüfen:</strong> Passt der Anschluss nicht, brauchst du einen Adapter.</li>
          </ol>
          <p className="small text-muted">Für Aufnahmen im Wohnzimmer oder beim Gaming lohnt der Blick in den Ratgeber <a href="/blog/monitor-oder-beamer-kaufratgeber/">Monitor oder Beamer</a>.</p>
        </section>

        <div className="card p-4 text-center mb-5" style={{ background: "var(--pg-blue-light)", border: "none" }}>
          <h3 className="h5 fw-bold mb-2">Foto- &amp; Videozubehör vergleichen</h3>
          <p className="text-muted small mb-3">Stative, Stativköpfe und mehr im direkten Preisvergleich.</p>
          <a href="https://www.preisgucken.de/kategorie/foto-optik" className="btn btn-brand px-4" target="_blank" rel="noopener">Zum Preisvergleich →</a>
        </div>

        <div className="mt-5 pt-4 border-top">
          <a href="/blog/" className="text-muted text-decoration-none small">← Zurück zum Blog</a>
        </div>
      </article>
    </>
  );
}
