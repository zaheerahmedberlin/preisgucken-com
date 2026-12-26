import type { Metadata } from "next";
import BlogProducts from "@/components/BlogProducts";

export const metadata: Metadata = {
  title: "Kratzbaum kaufen: Stabilität, Höhe, Material",
  description: "Wackelt er oder steht er? Worauf du beim Kratzbaum achtest: Standfläche, Sisalstämme, Höhe und Preis pro Zentimeter, mit Beispielen.",
  keywords: ["kratzbaum kaufen", "katzenbaum kaufen", "kratzbaum standfest", "kratzbaum groß", "kratzbaum für kleine katzen", "kratzbaum sisal"],
  openGraph: {
    title: "Kratzbaum kaufen: Stabilität, Höhe und Material im Vergleich",
    description: "Stabilität, Sisal, Höhe und Preis: der Kratzbaum-Guide mit Preisbeispielen.",
    url: "https://www.preisgucken.com/blog/kratzbaum-kaufen-stabilitaet-hoehe-guide/",
    type: "article",
    publishedTime: "2026-12-21",
    images: [{ url: "https://www.preisgucken.com/opengraph-image/", width: 1200, height: 630, alt: "Kratzbaum kaufen" }],
  },
  alternates: { canonical: "https://www.preisgucken.com/blog/kratzbaum-kaufen-stabilitaet-hoehe-guide/" },
  twitter: {
    card: "summary_large_image",
    title: "Kratzbaum kaufen: Stabilität, Höhe und Material im Vergleich",
    description: "Stabilität, Sisal, Höhe und Preis: der Kratzbaum-Guide mit Preisbeispielen.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  image: "https://www.preisgucken.com/opengraph-image/",
  headline: "Kratzbaum kaufen: Stabilität, Höhe und Material im Vergleich",
  datePublished: "2026-12-21",
  author: { "@type": "Organization", name: "Preisgucken" },
  publisher: {
    "@type": "Organization",
    name: "Preisgucken",
    url: "https://www.preisgucken.com",
    logo: { "@type": "ImageObject", url: "https://www.preisgucken.com/logo.png" },
  },
};

export default function KratzbaumKaufenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="container py-5" style={{ maxWidth: 820 }}>
        <nav className="mb-4 small text-muted">
          <a href="/" className="text-muted text-decoration-none">Startseite</a> › <a href="/blog/" className="text-muted text-decoration-none">Blog</a> › Kratzbaum kaufen
        </nav>

        <header className="mb-5">
          <span className="tag mb-3 d-inline-block">Haustiere</span>
          <h1 className="brand-heading fw-bold display-6 mb-3">Kratzbaum kaufen: Stabilität, Höhe und Material im Vergleich</h1>
          <p className="lead text-muted">
            Ein Kratzbaum ist Kratzmöbel, Aussichtsplatz und Schlafplatz zugleich. Doch was nützt der schönste Baum, wenn er wackelt oder zu niedrig ist? Hier siehst du, welche Merkmale zählen und was Kratzbäume im Vergleich kosten.
          </p>
          <div className="d-flex gap-3 small text-muted mt-3">
            <span>📅 21. Dezember 2026</span>
            <span>⏱ 7 Min. Lesezeit</span>
            <span>✍️ Preisgucken-Redaktion</span>
          </div>
        </header>

        <div className="alert alert-warning small mb-5">
          🐱 <strong>Hinweis:</strong> Das ist eine Kaufhilfe. Bei gesundheitlichen oder Verhaltensfragen deiner Katze, etwa Übergewicht oder Gelenkproblemen, frage deine Tierärztin oder deinen Tierarzt.
        </div>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Standfestigkeit zuerst</h2>
          <p>Ein Kratzbaum sollte eine breite Grundfläche haben, die zur Höhe passt. Je höher der Baum, desto größer muss die Standfläche sein, damit er nicht kippt. Auch kleine Modelle können wackeln. Achte darauf, dass die Stämme fest eingeschraubt sitzen.</p>
          <p>Hohe Kratzbäume lassen sich oft zusätzlich sichern: mit einer Wandhalterung oder einem Deckenspanner. Letzterer passt die Höhe zugleich an die Raumhöhe an. Wenn mehrere Katzen darauf klettern, sollte der Baum besonders stabil sein.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Sisalstämme: lang, dick, robust</h2>
          <p>Die Kratzstämme sind der wichtigste Teil. Sie sollten lang genug sein, damit sich die Katze strecken und die Krallen pflegen kann. Die Stiftung Warentest nennt als Kriterien unter anderem robuste Sisalstämme, eine katzengerechte Höhe und eine sinnvolle Anordnung der Ebenen.</p>
          <ul>
            <li><strong>Sisalseil oder Jute:</strong> Beides wird als Kratzfläche genutzt. Achte darauf, dass der Stamm dick und fest umwickelt ist.</li>
            <li><strong>Plüsch und Liegeflächen:</strong> weich und gemütlich, ideal für Schlaf- und Aussichtsplätze.</li>
            <li><strong>Ersatzteile:</strong> Prüfe, ob sich Stämme oder Bezüge ersetzen lassen, wenn sie abgenutzt sind.</li>
          </ul>
        </section>

        <BlogProducts slug="kratzbaum-kaufen-stabilitaet-hoehe-guide" />

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Welche Höhe passt zu deiner Katze?</h2>
          <p>Die Höhe richtet sich nach Größe und Aktivität deiner Katze. Für kleine oder ältere Katzen sind niedrigere Modelle mit flachen Stufen oft leichter zu erreichen, große Rassen und Kletterfreudige brauchen mehr Höhe und stabile Plattformen. Mehr Stämme und mehrere Liegeflächen helfen, wenn mehrere Katzen im Haushalt leben, damit sich Tiere ausweichen können.</p>
          <p>Prüfe die Gewichtsangabe des Herstellers: Bei einem kleinen Modell steht im Titel „bis 10 kg“. Das ist wichtig, wenn deine Katze schwer ist.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Preisbeispiele und Preis pro Zentimeter</h2>
          <p>Kratzbäume gibt es von unter 20 € bis über 70 €. Ein grober Vergleich ist der Preis pro Zentimeter Höhe, er sagt aber nichts über Stabilität und Qualität (Stand 21. Dezember 2026, Preise ändern sich):</p>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark"><tr><th>Produkt</th><th>Höhe</th><th>Preis</th><th>Preis pro cm</th></tr></thead>
              <tbody>
                <tr><td>SPOCADO „Athletic“ Kratzbaum</td><td>112 cm</td><td>14,55 €</td><td>0,13 €</td></tr>
                <tr><td>PawHut Katzenbaum klein, bis 10 kg</td><td>43 cm</td><td>21,90 €</td><td>0,51 €</td></tr>
                <tr><td>PawHut Kratzbaum mit Höhle</td><td>98 cm</td><td>29,90 €</td><td>0,31 €</td></tr>
                <tr><td>PawHut Kratzbaum Katzenturm</td><td>170 cm</td><td>62,90 €</td><td>0,37 €</td></tr>
                <tr><td>PawHut Kratzbaum Katzenturm</td><td>204 cm</td><td>62,90 €</td><td>0,31 €</td></tr>
                <tr><td>PawHut Kratzbaum Groß</td><td>184 cm</td><td>72,90 €</td><td>0,40 €</td></tr>
              </tbody>
            </table>
          </div>
          <p className="small text-muted">Ein günstiger Preis pro Zentimeter bedeutet nicht automatisch Qualität. Bei sehr günstigen Hochbäumen lohnt ein Blick auf Standfläche und Gewichtsangabe.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Kratzstamm, Kratzsäule oder ganzer Baum?</h2>
          <p>Nicht jede Katze braucht einen Turm. Im Sortiment gibt es auch kleinere Alternativen: Kratzstämme aus Sisal ab etwa 23 € (ein 54 cm hoher Kratzstamm kostet 22,90 €) und Kratzsäulen für die Zimmerecke ab etwa 24 €. Sie sind eine Lösung für kleine Wohnungen oder als Ergänzung neben dem Sofa.</p>
          <p>Ein ganzer Baum bietet dagegen Liegeplätze, Höhlen und Plattformen. Er ist sinnvoll, wenn deine Katze gern klettert und beobachtet oder wenn mehrere Katzen sich aus dem Weg gehen sollen.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Aufstellort und Eingewöhnung</h2>
          <p>Stelle den Baum dorthin, wo deine Katze ohnehin viel Zeit verbringt, etwa neben das Sofa oder ans Fenster. Locke sie mit Spielzeug oder Leckerli auf die Plattformen und lobe sie, wenn sie den Stamm benutzt. Wenn der Baum neu riecht oder noch wackelt, wird er oft gemieden. Prüfe deshalb vor dem Einzug, ob alles fest sitzt.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Checkliste vor dem Kauf</h2>
          <ol>
            <li><strong>Standfläche prüfen:</strong> breit genug für die Höhe?</li>
            <li><strong>Stämme ansehen:</strong> dick, fest eingeschraubt, mit Sisal bezogen.</li>
            <li><strong>Höhe zur Katze wählen:</strong> klein, groß, alt oder jung?</li>
            <li><strong>Anzahl der Katzen beachten:</strong> mehrere Stämme und Liegeflächen helfen.</li>
            <li><strong>Platz und Sicherung planen:</strong> Wand oder Decke, wenn der Baum sehr hoch ist.</li>
          </ol>
          <div className="alert alert-info small">💡 <strong>Sparfuchs-Tipp:</strong> Stelle den Baum dorthin, wo deine Katze ohnehin liegt oder zum Fenster schaut. Ein Baum am falschen Platz bleibt oft ungenutzt, egal wie günstig er war.</div>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h5 mb-2">Weiterlesen</h2>
          <ul className="small">
            <li><a href="/blog/haustierbedarf-online-kaufen/">Hunde- und Katzenbedarf online kaufen: Der Praxis-Guide</a></li>
            <li><a href="/blog/preisvergleich-tipps/">Preisvergleich richtig nutzen</a></li>
          </ul>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h5 mb-2">Quellen</h2>
          <ul className="small">
            <li><a href="https://test-stiftung.de/katzen-kratzbaum-tests" target="_blank" rel="noopener noreferrer">Stiftung Warentest: Kratzbaum Tests</a></li>
            <li><a href="https://www.t-online.de/ratgeber/id_85469160/kratzbaum-kaufen-gute-kratzbaeume-im-check.html" target="_blank" rel="noopener noreferrer">t-online: Kratzbaum kaufen</a></li>
            <li><a href="https://www.vergleich.org/kratzbaum/" target="_blank" rel="noopener noreferrer">vergleich.org: Kratzbaum</a></li>
          </ul>
        </section>

        <div className="card p-4 text-center mb-5" style={{ background: "var(--pg-blue-light)", border: "none" }}>
          <h3 className="h5 fw-bold mb-2">Kratzbäume im Preisvergleich</h3>
          <p className="text-muted small mb-3">
            Kleine und große Kratzbäume und Katzenbäume: aktuelle Preise auf Preisgucken.de vergleichen.
          </p>
          <a href="https://www.preisgucken.de/kategorie/katzen" className="btn btn-brand px-4" target="_blank" rel="noopener">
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
