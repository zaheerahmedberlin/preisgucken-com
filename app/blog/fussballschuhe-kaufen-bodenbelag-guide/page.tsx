import type { Metadata } from "next";
import BlogProducts from "@/components/BlogProducts";

export const metadata: Metadata = {
  title: "Fußballschuhe kaufen nach Bodenbelag: FG, AG, SG, TF",
  description: "Welche Fußballschuhe für welchen Boden? FG, AG, SG, MG, TF und IC in einer Tabelle erklärt, mit Tipps zu Passform, Pflege und Preisvergleich.",
  keywords: [
    "fußballschuhe kaufen",
    "fg sg ag fußballschuhe",
    "fußballschuhe bodenbelag",
    "fußballschuhe kunstrasen",
    "welche fußballschuhe für welchen boden",
    "trikot kaufen fußball",
  ],
  openGraph: {
    title: "Fußballschuhe kaufen nach Bodenbelag: FG, AG, SG, MG, TF oder IC?",
    description: "Welche Fußballschuhe für welchen Boden? FG, AG, SG, MG, TF und IC in einer Tabelle erklärt, mit Tipps zu Passform, Pflege und Preisvergleich.",
    url: "https://www.preisgucken.com/blog/fussballschuhe-kaufen-bodenbelag-guide/",
    type: "article",
    publishedTime: "2026-09-09",
    modifiedTime: "2026-12-24",
    images: [{ url: "https://www.preisgucken.com/opengraph-image/", width: 1200, height: 630, alt: "Fußballschuhe kaufen: Bodenbelag-Guide" }],
  },
  alternates: { canonical: "https://www.preisgucken.com/blog/fussballschuhe-kaufen-bodenbelag-guide/" },
  twitter: {
    card: "summary_large_image",
    title: "Fußballschuhe kaufen nach Bodenbelag: FG, AG, SG, MG, TF oder IC?",
    description: "Welche Fußballschuhe für welchen Boden? FG, AG, SG, MG, TF und IC in einer Tabelle erklärt, mit Tipps zu Passform, Pflege und Preisvergleich.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  image: "https://www.preisgucken.com/opengraph-image/",
  headline: "Fußballschuhe kaufen nach Bodenbelag: FG, AG, SG, MG, TF oder IC?",
  datePublished: "2026-09-09",
  dateModified: "2026-12-24",
  author: { "@type": "Organization", name: "Preisgucken" },
  publisher: {
    "@type": "Organization",
    name: "Preisgucken",
    url: "https://www.preisgucken.com",
    logo: { "@type": "ImageObject", url: "https://www.preisgucken.com/logo.png" },
  },
};

const soles = [
  ["Fester, trockener Naturrasen", "FG (Firm Ground)", "Fest angegossene Nocken in mittlerer Länge"],
  ["Weicher, nasser Naturrasen", "SG (Soft Ground)", "Wenige, längere Stollen, oft zum Schrauben"],
  ["Kunstrasen", "AG (Artificial Grass)", "Viele kurze Nocken, die den Druck verteilen"],
  ["Abwechselnd Natur- und Kunstrasen", "MG (Multi Ground)", "Kompromiss aus FG und AG"],
  ["Hartplatz, Asche, sehr kurzer Kunstrasen", "TF (Turf)", "Viele kleine Gumminoppen"],
  ["Halle", "IC oder IN (Indoor)", "Flache Gummisohle ohne Stollen"],
];

const faqs = [
  ["Kann ich FG-Schuhe auf Kunstrasen tragen?", "Das hängt vom Modell ab. Nicht jeder FG-Schuh ist für Kunstrasen gedacht, deshalb lohnt sich der Blick auf die Herstellerangabe. Wer überwiegend auf Kunstrasen spielt, ist mit AG besser bedient."],
  ["Welche Fußballschuhe brauche ich für den Ascheplatz oder Hartplatz?", "TF-Schuhe mit vielen kleinen Gumminoppen. Lange Nocken oder Schraubstollen dringen in den harten Boden nicht ein und drücken unangenehm gegen die Fußsohle."],
  ["Was ist der Unterschied zwischen MG und TF?", "MG-Schuhe haben Nocken und sind für Natur- und Kunstrasen gedacht. TF-Schuhe, oft Multinocken genannt, haben viele flache Noppen und eignen sich für Hartplatz, Asche und sehr kurzen Kunstrasen."],
  ["Sind Schraubstollen auf Kunstrasen erlaubt?", "Auf vielen Kunstrasenplätzen nicht, weil sie den Belag beschädigen können. Prüfe vor dem Spiel die Platzordnung des Vereins oder der Sportanlage."],
  ["Welche Fußballschuhe sind für Kinder sinnvoll?", "Für Kinder, die auf verschiedenen Plätzen trainieren, sind MG- oder TF-Schuhe meist unkompliziert. Vorne sollte etwa ein Zentimeter Platz bleiben, aber nicht so viel, dass der Fuß im Schuh rutscht."],
  ["Darf ich mit TF-Schuhen in die Halle?", "Dafür sind sie nicht gemacht. Viele Sporthallen verlangen Schuhe mit abriebfester Sohle, die keine Streifen hinterlässt. Nimm dafür IC- oder IN-Schuhe."],
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function FussballschuheKaufenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <article className="container py-5" style={{ maxWidth: 820 }}>
        <nav className="mb-4 small text-muted">
          <a href="/" className="text-muted text-decoration-none">Startseite</a> › <a href="/blog/" className="text-muted text-decoration-none">Blog</a> › Fußballschuhe kaufen
        </nav>

        <header className="mb-5">
          <span className="tag mb-3 d-inline-block">Sport & Fitness</span>
          <h1 className="brand-heading fw-bold display-6 mb-3">Fußballschuhe kaufen nach Bodenbelag: FG, AG, SG, MG, TF oder IC?</h1>
          <p className="lead text-muted">
            Kurz gesagt: Auf festem Naturrasen spielst du mit FG, auf Kunstrasen mit AG, auf weichem, nassem Rasen
            mit SG, auf Hartplatz oder Asche mit TF und in der Halle mit IC. Hier steht, was die Kürzel bedeuten
            und worauf du beim Kauf achten solltest.
          </p>
          <div className="d-flex flex-wrap gap-3 small text-muted mt-3">
            <span>📅 9. September 2026</span>
            <span>🔄 Aktualisiert: 24. Dezember 2026</span>
            <span>⏱ 5 Min. Lesezeit</span>
            <span>✍️ Preisgucken-Redaktion</span>
          </div>
        </header>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Welche Fußballschuhe für welchen Boden?</h2>
          <div className="table-responsive">
            <table className="table table-sm align-middle">
              <thead>
                <tr><th>Untergrund</th><th>Kürzel</th><th>Sohle</th></tr>
              </thead>
              <tbody>
                {soles.map(([ground, code, sole]) => (
                  <tr key={code}><td>{ground}</td><td><strong>{code}</strong></td><td>{sole}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Das Kürzel steht meist im Produktnamen oder auf dem Karton. Es ist wichtiger als die Marke: Ein Schuh
            für Naturrasen gibt auf Kunstrasen oder Asche nicht den Halt, für den er gebaut wurde.
          </p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Die Sohlenarten im Detail</h2>
          <h3 className="h6 fw-bold mt-4">FG: fester Naturrasen</h3>
          <p>
            FG ist die häufigste Sohle. Die Nocken sind fest mit der Sohle verbunden und greifen gut in gepflegten,
            trockenen bis leicht feuchten Rasen. Auf sehr hartem Boden drücken sie, auf tiefem Boden fehlt Grip.
          </p>
          <h3 className="h6 fw-bold mt-4">SG: weicher, nasser Rasen</h3>
          <p>
            SG-Schuhe haben längere Stollen, häufig aus Metall oder mit Metallspitze und zum Auswechseln. Sie helfen
            auf durchweichten Plätzen. Auf trockenem Boden sind sie unbequem, und auf vielen Kunstrasenplätzen sind
            sie nicht erlaubt.
          </p>
          <h3 className="h6 fw-bold mt-4">AG: Kunstrasen</h3>
          <p>
            AG-Schuhe haben mehr und kürzere Nocken als FG-Modelle, oft hohl. So verteilt sich der Druck besser, und
            der Fuß bleibt beim Drehen weniger im Belag hängen.
          </p>
          <h3 className="h6 fw-bold mt-4">MG: wechselnde Plätze</h3>
          <p>
            MG ist für alle gedacht, die mal auf Naturrasen und mal auf Kunstrasen spielen und nur ein Paar kaufen
            wollen. Ein Spezialist für einen Boden ist es nicht.
          </p>
          <h3 className="h6 fw-bold mt-4">TF: Hartplatz, Asche und Bolzplatz</h3>
          <p>
            TF-Schuhe, oft Multinocken genannt, haben viele kleine Gumminoppen. Sie passen auf harte Plätze und sehr
            kurzen Kunstrasen und eignen sich gut für das lockere Spiel mit Freunden.
          </p>
          <h3 className="h6 fw-bold mt-4">IC oder IN: Halle</h3>
          <p>
            Hallenschuhe haben eine flache Gummisohle. Achte darauf, dass sie abriebfest ist und auf dem Hallenboden
            keine Streifen hinterlässt.
          </p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Du spielst auf mehreren Böden?</h2>
          <ul>
            <li><strong>Meist Kunstrasen, selten Naturrasen:</strong> AG oder MG.</li>
            <li><strong>Meist Naturrasen, im Winter Kunstrasen:</strong> MG, oder FG plus ein zweites Paar AG.</li>
            <li><strong>Bolzplatz und Schulhof:</strong> TF.</li>
            <li><strong>Sommer draußen, Winter in der Halle:</strong> Zwei Paar, eines für draußen und eines mit IC-Sohle.</li>
          </ul>
        </section>

        <BlogProducts slug="fussballschuhe-kaufen-bodenbelag-guide" />

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Worauf du vor dem Kauf achten solltest</h2>
          <ul>
            <li><strong>Passform:</strong> Der Schuh soll eng anliegen, ohne die Zehen zu drücken. Probiere ihn mit Stutzen an, am besten später am Tag.</li>
            <li><strong>Breite:</strong> Modellreihen sind unterschiedlich geschnitten. Drückt es seitlich, hilft oft ein anderes Modell mehr als eine größere Nummer.</li>
            <li><strong>Obermaterial:</strong> Leder passt sich mit der Zeit dem Fuß an. Synthetik ist leicht und pflegeleicht, gibt aber weniger nach.</li>
            <li><strong>Einlaufen:</strong> Trage neue Schuhe zuerst im Training, nicht gleich im Spiel.</li>
          </ul>
          <p>
            Deine genaue Größe findest du mit der <a href="/blog/schuhe-online-kaufen-groessentabelle/">Größentabelle für den Schuhkauf im Internet</a>.
          </p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">So halten die Schuhe länger</h2>
          <ul>
            <li>Erde und Gummigranulat nach dem Spiel abklopfen und die Schuhe feucht abwischen.</li>
            <li>Nasse Schuhe mit Zeitungspapier ausstopfen und bei Raumtemperatur trocknen, nicht auf der Heizung.</li>
            <li>Schraubstollen regelmäßig auf festen Sitz und scharfe Kanten prüfen.</li>
            <li>Die Schuhe nur auf dem Boden tragen, für den sie gemacht sind, und nicht auf Asphalt laufen.</li>
          </ul>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Häufige Fragen zu Fußballschuhen</h2>
          {faqs.map(([q, a]) => (
            <div key={q}>
              <h3 className="h6 fw-bold mt-4">{q}</h3>
              <p>{a}</p>
            </div>
          ))}
        </section>

        <div className="card p-4 text-center mb-5" style={{ background: "var(--pg-blue-light)", border: "none" }}>
          <h3 className="h5 fw-bold mb-2">Fußballschuhe im Preisvergleich</h3>
          <p className="text-muted small mb-3">
            FG, SG, AG und Multinocken: Preise direkt auf Preisgucken.de vergleichen.
          </p>
          <a href="https://www.preisgucken.de/kategorie/sportschuhe" className="btn btn-brand px-4" target="_blank" rel="noopener">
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
