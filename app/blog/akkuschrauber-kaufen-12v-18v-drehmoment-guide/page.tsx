import type { Metadata } from "next";
import BlogProducts from "@/components/BlogProducts";

export const metadata: Metadata = {
  title: "Akkuschrauber kaufen: 12 V oder 18 V, Drehmoment",
  description: "12 V oder 18 V, Drehmoment, bürstenlos und Akkusystem: So findest du den passenden Akkuschrauber, mit Preisbeispielen aus dem Vergleich.",
  keywords: ["akkuschrauber kaufen", "akkuschrauber 12v oder 18v", "akkuschrauber drehmoment", "welcher akkuschrauber", "bürstenlos akkuschrauber", "akku-bohrschrauber"],
  openGraph: {
    title: "Akkuschrauber kaufen: 12 V oder 18 V, Drehmoment und Akku",
    description: "12 V oder 18 V, Drehmoment und Akku: der Akkuschrauber-Guide mit Preisbeispielen.",
    url: "https://www.preisgucken.com/blog/akkuschrauber-kaufen-12v-18v-drehmoment-guide/",
    type: "article",
    publishedTime: "2026-12-21",
    images: [{ url: "https://www.preisgucken.com/opengraph-image/", width: 1200, height: 630, alt: "Akkuschrauber kaufen" }],
  },
  alternates: { canonical: "https://www.preisgucken.com/blog/akkuschrauber-kaufen-12v-18v-drehmoment-guide/" },
  twitter: {
    card: "summary_large_image",
    title: "Akkuschrauber kaufen: 12 V oder 18 V, Drehmoment und Akku",
    description: "12 V oder 18 V, Drehmoment und Akku: der Akkuschrauber-Guide mit Preisbeispielen.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  image: "https://www.preisgucken.com/opengraph-image/",
  headline: "Akkuschrauber kaufen: 12 V oder 18 V, Drehmoment und Akku",
  datePublished: "2026-12-21",
  author: { "@type": "Organization", name: "Preisgucken" },
  publisher: {
    "@type": "Organization",
    name: "Preisgucken",
    url: "https://www.preisgucken.com",
    logo: { "@type": "ImageObject", url: "https://www.preisgucken.com/logo.png" },
  },
};

export default function AkkuschrauberKaufenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="container py-5" style={{ maxWidth: 820 }}>
        <nav className="mb-4 small text-muted">
          <a href="/" className="text-muted text-decoration-none">Startseite</a> › <a href="/blog/" className="text-muted text-decoration-none">Blog</a> › Akkuschrauber kaufen
        </nav>

        <header className="mb-5">
          <span className="tag mb-3 d-inline-block">Werkzeug & Heimwerken</span>
          <h1 className="brand-heading fw-bold display-6 mb-3">Akkuschrauber kaufen: 12 V oder 18 V, Drehmoment und Akku</h1>
          <p className="lead text-muted">
            Beim Akkuschrauber entscheiden wenige Merkmale über den Alltag: Spannung, Drehmoment, Akku und Zubehör. Hier siehst du, welche Zahlen zählen, wo sich Ratgeber widersprechen und was Geräte im Vergleich kosten.
          </p>
          <div className="d-flex gap-3 small text-muted mt-3">
            <span>📅 21. Dezember 2026</span>
            <span>⏱ 8 Min. Lesezeit</span>
            <span>✍️ Preisgucken-Redaktion</span>
          </div>
        </header>

        <div className="alert alert-warning small mb-5">
          🔩 <strong>Hinweis:</strong> Angaben zum Drehmoment gehen in Ratgebern weit auseinander. Lass dich deshalb nicht von einer einzigen Zahl leiten, sondern vom geplanten Einsatz.
        </div>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">12 V oder 18 V?</h2>
          <p>Die Spannung bestimmt Größe, Gewicht und Kraft. Die Faustregel aus gängigen Kaufberatungen: 12 V ist die kompakte, leichte Klasse für leichte Arbeiten und enge Stellen. 18 V ist der Standard mit mehr Drehmoment und dem größten Angebot an Akkus und Geräten.</p>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark"><tr><th></th><th>12 V</th><th>18 V</th></tr></thead>
              <tbody>
                <tr><td><strong>Gewicht und Größe</strong></td><td>kompakt und leicht</td><td>größer und schwerer</td></tr>
                <tr><td><strong>Kraft</strong></td><td>für Möbelmontage und leichte Arbeiten</td><td>mehr Reserven für härtere Aufgaben</td></tr>
                <tr><td><strong>Akkusysteme</strong></td><td>kleineres Angebot</td><td>größtes Angebot, viele Zusatzgeräte</td></tr>
              </tbody>
            </table>
          </div>
          <p>Wer nur gelegentlich schraubt, kommt mit 12 V oft aus. Wer mehrere Akkugeräte plant, fährt mit 18 V und einem durchgängigen Akkusystem meist besser.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Drehmoment: Welche Zahl reicht?</h2>
          <p>Das Drehmoment wird in Newtonmeter (Nm) angegeben. Je nach Ratgeber reichen 3 bis 10 Nm, wenn du hauptsächlich Möbel montierst, andere nennen 40 bis 60 Nm für die meisten Heimwerker. Bosch ordnet Bereiche über 80 Nm dem professionellen Einsatz zu.</p>
          <p>Wichtiger als der Höchstwert ist die Einstellbarkeit. Eine Kupplung mit mehreren Drehmomentstufen verhindert, dass Schraubenköpfe abreißen oder Gewinde beschädigt werden. Achte also auf eine Drehmomentvorwahl mit vielen Stufen.</p>
          <div className="alert alert-info small">💡 <strong>Merke:</strong> Ein hoher Maximalwert nützt wenig, wenn du ihn nicht fein dosieren kannst. Für Möbelbau und Regalmontage ist ein gut einstellbares Gerät oft die bessere Wahl.</div>
        </section>

        <BlogProducts slug="akkuschrauber-kaufen-12v-18v-drehmoment-guide" />

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Bürstenlos, Schlagbohren, Gänge</h2>
          <ul>
            <li><strong>Bürstenlos (brushless):</strong> Bürstenlose Motoren bieten laut Ratgebern gerade im unteren Drehzahlbereich mehr Drehmoment. Wenn das Budget reicht, lohnt sich das, sonst ist der Verzicht unproblematisch.</li>
            <li><strong>Schlagbohrschrauber:</strong> Für Stein oder Beton wird ein Schlagbohrschrauber empfohlen. Für Holz, Metall und Montage reicht ein normaler Bohrschrauber.</li>
            <li><strong>Zwei Gänge:</strong> Ein erster Gang für Schrauben mit viel Kraft, ein zweiter für schnelles Bohren.</li>
          </ul>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Akku, Ladegerät und „Solo“-Geräte</h2>
          <p>Der Akku ist oft der teuerste Teil. Wer schon Geräte eines Herstellers besitzt, kann dessen Akkus oft auch für den neuen Schrauber nutzen. Dann ist ein Gerät ohne Akku und Ladegerät, ein sogenanntes „Solo“-Gerät, die günstigste Lösung.</p>
          <p>Wer neu startet, braucht dagegen mindestens einen Akku und ein Ladegerät. Lies deshalb die Produkttitel genau: Bei manchen Modellen steht ausdrücklich „ohne Akku und Lader“, bei anderen sind ein oder zwei Akkus dabei.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Preisbeispiele aus dem aktuellen Vergleich</h2>
          <p>Eine Auswahl (Stand 21. Dezember 2026, Preise ändern sich):</p>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark"><tr><th>Gerät</th><th>Spannung</th><th>Hinweis</th><th>Preis</th></tr></thead>
              <tbody>
                <tr><td>Bosch EasyDrill 18V-40</td><td>18 V</td><td>Bohrschrauber, Basisangebot</td><td>68,98 €</td></tr>
                <tr><td>Bosch EasyImpact 18V-38</td><td>18 V</td><td>Schlagbohrschrauber</td><td>87,99 €</td></tr>
                <tr><td>Bosch EasyDrill 18V-40 mit 2 Akkus</td><td>18 V</td><td>2 × 2,0 Ah Akkupack</td><td>107,00 €</td></tr>
                <tr><td>Makita DDF485Z</td><td>18 V</td><td>ohne Akku und Lader</td><td>107,00 €</td></tr>
                <tr><td>Bosch GSB 18V-45</td><td>18 V</td><td>Schlagbohrschrauber</td><td>144,00 €</td></tr>
                <tr><td>Bosch Professional GSB 12V-15 Solo</td><td>12 V</td><td>Solo, ohne Akku</td><td>91,98 €</td></tr>
                <tr><td>Bosch EasyDrill 1200 mit 1 Akku</td><td>12 V</td><td>Zweigang, 1 × 1,5 Ah</td><td>98,98 €</td></tr>
              </tbody>
            </table>
          </div>
          <p className="small text-muted">Beim Preisvergleich zählt der Lieferumfang: Der Bosch EasyDrill 18V-40 mit zwei Akkupacks kostet 107,00 €, also rund 38 € mehr als das Basisangebot (68,98 €). Prüfe in der Produktbeschreibung, was jeweils im Lieferumfang steckt.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Checkliste vor dem Kauf</h2>
          <ol>
            <li><strong>Einsatz festlegen:</strong> Möbel und leichte Arbeiten oder Terrasse, Zaun, Holzbau?</li>
            <li><strong>Spannung wählen:</strong> 12 V für Kompaktes, 18 V für Vielseitigkeit und Systemerweiterung.</li>
            <li><strong>Drehmomentstufen prüfen:</strong> mehr Stufen heißt mehr Kontrolle.</li>
            <li><strong>Lieferumfang vergleichen:</strong> Akku, Ladegerät, Koffer, Bits.</li>
            <li><strong>Akkusystem bedenken:</strong> Welche weiteren Geräte des Herstellers könnten folgen?</li>
          </ol>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h5 mb-2">Quellen</h2>
          <ul className="small">
            <li><a href="https://www.alternate.de/Ratgeber/Werkzeug-Garten/Akkuschrauber-Kaufberatung" target="_blank" rel="noopener noreferrer">Alternate: Akkuschrauber-Kaufberatung</a></li>
            <li><a href="https://www.bosch-diy.com/de/de/elektrowerkzeuge/bohrer-und-schrauber/akkuschrauber" target="_blank" rel="noopener noreferrer">Bosch DIY: Akkuschrauber</a></li>
            <li><a href="https://www.vergleich.org/12v-akkuschrauber/" target="_blank" rel="noopener noreferrer">vergleich.org: 12-V-Akkuschrauber</a></li>
            <li><a href="https://www.t-online.de/ratgeber/id_85083438/akkuschrauber-test-sechs-gute-modelle-im-vergleich.html" target="_blank" rel="noopener noreferrer">t-online: Akkuschrauber im Test</a></li>
          </ul>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h5 mb-2">Weiterlesen</h2>
          <ul className="small">
            <li><a href="/blog/werkstatt-ausstattung-was-du-wirklich-brauchst/">Werkstatt ausstatten: Was du wirklich brauchst</a></li>
            <li><a href="/blog/messwerkzeuge-kaufen-ratgeber/">Messwerkzeuge kaufen: Welches Werkzeug taugt wofür?</a></li>
            <li><a href="/blog/gartengeraete-kaufen-ratgeber/">Gartengeräte kaufen: Akku, Kabel oder Benzin?</a></li>
          </ul>
        </section>

        <div className="card p-4 text-center mb-5" style={{ background: "var(--pg-blue-light)", border: "none" }}>
          <h3 className="h5 fw-bold mb-2">Akkuschrauber im Preisvergleich</h3>
          <p className="text-muted small mb-3">
            12-V- und 18-V-Geräte von Bosch, Makita und mehr: aktuelle Preise auf Preisgucken.de vergleichen.
          </p>
          <a href="https://www.preisgucken.de/kategorie/elektrowerkzeug" className="btn btn-brand px-4" target="_blank" rel="noopener">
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
