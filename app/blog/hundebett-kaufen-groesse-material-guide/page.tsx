import type { Metadata } from "next";
import BlogProducts from "@/components/BlogProducts";

export const metadata: Metadata = {
  title: "Hundebett kaufen: Größe messen, Material",
  description: "Nase bis Schwanzansatz plus Zuschlag: So misst du richtig, welches Material zählt und was Hundebetten im Vergleich kosten.",
  keywords: ["hundebett kaufen", "hundebett größe", "hundebett waschbar", "hundebett orthopädisch", "hundebett für große hunde", "hundekissen kaufen"],
  openGraph: {
    title: "Hundebett kaufen: Größe messen, Material und Preise",
    description: "Größe messen, Material und waschbare Bezüge: der Hundebett-Guide mit Preisbeispielen.",
    url: "https://www.preisgucken.com/blog/hundebett-kaufen-groesse-material-guide/",
    type: "article",
    publishedTime: "2026-12-21",
    images: [{ url: "https://www.preisgucken.com/opengraph-image/", width: 1200, height: 630, alt: "Hundebett kaufen" }],
  },
  alternates: { canonical: "https://www.preisgucken.com/blog/hundebett-kaufen-groesse-material-guide/" },
  twitter: {
    card: "summary_large_image",
    title: "Hundebett kaufen: Größe messen, Material und Preise",
    description: "Größe messen, Material und waschbare Bezüge: der Hundebett-Guide mit Preisbeispielen.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  image: "https://www.preisgucken.com/opengraph-image/",
  headline: "Hundebett kaufen: Größe messen, Material und Preise",
  datePublished: "2026-12-21",
  author: { "@type": "Organization", name: "Preisgucken" },
  publisher: {
    "@type": "Organization",
    name: "Preisgucken",
    url: "https://www.preisgucken.com",
    logo: { "@type": "ImageObject", url: "https://www.preisgucken.com/logo.png" },
  },
};

export default function HundebettKaufenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="container py-5" style={{ maxWidth: 820 }}>
        <nav className="mb-4 small text-muted">
          <a href="/" className="text-muted text-decoration-none">Startseite</a> › <a href="/blog/" className="text-muted text-decoration-none">Blog</a> › Hundebett kaufen
        </nav>

        <header className="mb-5">
          <span className="tag mb-3 d-inline-block">Haustiere</span>
          <h1 className="brand-heading fw-bold display-6 mb-3">Hundebett kaufen: Größe messen, Material und Preise</h1>
          <p className="lead text-muted">
            Ein Hundebett ist erst dann gut, wenn dein Hund darin ausgestreckt liegen kann und du den Bezug bequem waschen kannst. Hier siehst du, wie du die richtige Größe bestimmst, worauf es beim Material ankommt und was Hundebetten im Vergleich kosten.
          </p>
          <div className="d-flex gap-3 small text-muted mt-3">
            <span>📅 21. Dezember 2026</span>
            <span>⏱ 7 Min. Lesezeit</span>
            <span>✍️ Preisgucken-Redaktion</span>
          </div>
        </header>

        <div className="alert alert-warning small mb-5">
          🐕 <strong>Hinweis:</strong> Das ist eine Kaufhilfe und keine tiermedizinische Beratung. Bei Gelenkproblemen oder älteren Hunden frage deine Tierärztin oder deinen Tierarzt, welche Liegefläche geeignet ist.
        </div>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Größe: So misst du richtig</h2>
          <p>Die Quellen sind sich in der Grundregel einig: Miss deinen Hund im ausgestreckten Zustand von der Nase bis zum Schwanzansatz. Danach rechnest du einen Zuschlag dazu, damit er sich strecken kann. Wie viel, hängt von der Quelle ab: Die Angaben reichen von etwa 10 bis 15 cm bis zu 20 bis 30 cm.</p>
          <p>Ein Beispiel: Misst dein Hund 60 cm von der Nase bis zum Schwanzansatz, brauchst du bei einem Zuschlag von 20 cm eine Liegefläche von etwa 80 cm. Bei großen Hunden messen manche Ratgeber die Rückenlänge vom Nacken bis zum Schwanzansatz und rechnen 20 bis 30 cm dazu. Achte darauf, dass die Maße im Produkttitel Außenmaße sein können und die Liegefläche kleiner ist.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Material und Pflege</h2>
          <p>Im Alltag zählt, wie leicht sich das Bett reinigen lässt. Häufig genannt werden abnehmbare, waschbare Bezüge, manche Betten haben eine separat waschbare Liegefläche. Das Material reicht von weichem Stoff bis zu Kunstleder oder Nylon-Gewebe.</p>
          <ul>
            <li><strong>Waschbarer Bezug:</strong> Wähle einen Bezug, der in die Waschmaschine darf. Beachte die Hinweise zur Temperatur.</li>
            <li><strong>Rutschfeste Unterseite:</strong> Hilft, wenn dein Hund sich viel dreht oder das Bett auf Fliesen liegt.</li>
            <li><strong>Wasserdicht oder abwischbar:</strong> Praktisch für Kunstleder und bei nassen Hunden.</li>
          </ul>
        </section>

        <BlogProducts slug="hundebett-kaufen-groesse-material-guide" />

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Orthopädisch, Senior und flacher Einstieg</h2>
          <p>Orthopädische Hundebetten werben mit Kaltschaum oder Memory-Foam-Kernen, die den Rücken entlasten sollen. Diese Aussagen stammen meist von Herstellern und Produktvergleichen, nicht von tierärztlichen Quellen. Für ältere Hunde heben einige Anbieter einen flachen Einstieg als Vorteil hervor. Bei Gelenkproblemen solltest du mit deiner Tierarztpraxis klären, was passt.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Preisbeispiele aus dem aktuellen Vergleich</h2>
          <p>Eine Auswahl (Stand 21. Dezember 2026, Preise ändern sich):</p>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark"><tr><th>Produkt</th><th>Außenmaß laut Titel</th><th>Preis</th></tr></thead>
              <tbody>
                <tr><td>SPOCADO „County“ Hundebett</td><td>50 × 50 × 20 cm</td><td>10,99 €</td></tr>
                <tr><td>SPOCADO „County“ Hundebett</td><td>60 × 60 × 20 cm</td><td>11,99 €</td></tr>
                <tr><td>SPOCADO „County“ Hundebett</td><td>70 × 70 × 20 cm</td><td>16,99 €</td></tr>
                <tr><td>SPOCADO „County“ Hundebett</td><td>80 × 80 × 20 cm</td><td>18,99 €</td></tr>
                <tr><td>PawHut Hundebett waschbar, rutschfest</td><td>–</td><td>23,90 €</td></tr>
                <tr><td>PawHut Hundebett wasserdicht, faltbar</td><td>–</td><td>25,90 €</td></tr>
                <tr><td>PawHut Hundesofa mit Holzbeinen</td><td>–</td><td>57,90 €</td></tr>
              </tbody>
            </table>
          </div>
          <p className="small text-muted">Zwischen der kleinsten und der größten Größe des SPOCADO-Betts liegen 8 €. Wenn dein Hund zwischen zwei Größen liegt, lohnt sich meist die größere.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Bett, Kissen oder Sofa? Die Bauformen</h2>
          <p>Im Sortiment finden sich drei Bauformen mit unterschiedlichem Charakter:</p>
          <ul>
            <li><strong>Flaches Kissen oder Matte:</strong> platzsparend, leicht zu waschen, gut für Hunde, die sich ausstrecken.</li>
            <li><strong>Bett mit erhöhten Rändern:</strong> gibt Hunden Halt, die sich gern einrollen oder den Kopf anlehnen.</li>
            <li><strong>Hundesofa mit Beinen:</strong> hält den Hund vom Boden fern, ist aber größer und meist teurer.</li>
          </ul>
          <p>Beobachte, wie dein Hund schläft: ausgestreckt, eingerollt oder angelehnt. Die Liegeposition ist ein besserer Hinweis als das Preisschild.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Standort und Eingewöhnung</h2>
          <p>Stelle das Bett an einen ruhigen Platz, an dem dein Hund dabei sein kann, aber nicht im Weg liegt. Meide Zugluft und die direkte Nähe zur Heizung. Lege eine vertraute Decke hinein, damit der Geruch bekannt ist, und lasse deinen Hund das neue Bett in Ruhe erkunden, statt ihn hineinzusetzen.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Checkliste vor dem Kauf</h2>
          <ol>
            <li><strong>Hund messen:</strong> Nase bis Schwanzansatz, dazu 15 bis 20 cm Zuschlag.</li>
            <li><strong>Liegeposition beachten:</strong> Streckt er sich aus, rollt er sich ein?</li>
            <li><strong>Bezug prüfen:</strong> abnehmbar und waschbar?</li>
            <li><strong>Unterseite ansehen:</strong> rutschfest für glatte Böden.</li>
            <li><strong>Platz planen:</strong> ruhig, ohne Zugluft, nicht direkt an der Heizung.</li>
          </ol>
          <div className="alert alert-info small">💡 <strong>Sparfuchs-Tipp:</strong> Kaufe lieber eine Nummer größer als zu klein, und prüfe, ob der Bezug einzeln nachbestellt werden kann. Dann ersetzt du nur den Bezug, nicht das ganze Bett.</div>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h5 mb-2">Weiterlesen</h2>
          <ul className="small">
            <li><a href="/blog/haustierbedarf-online-kaufen/">Hunde- und Katzenbedarf online kaufen: Der Praxis-Guide</a></li>
            <li><a href="/blog/kratzbaum-kaufen-stabilitaet-hoehe-guide/">Kratzbaum kaufen: Stabilität, Höhe und Material</a></li>
            <li><a href="/blog/kaninchenstall-kaufen-groesse-winter-schutz-guide/">Kaninchenstall kaufen: Größe, Winter und Schutz</a></li>
            <li><a href="/blog/preisvergleich-tipps/">Preisvergleich richtig nutzen</a></li>
          </ul>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h5 mb-2">Quellen</h2>
          <ul className="small">
            <li><a href="https://www.t-online.de/ratgeber/id_85626562/tag-des-hundes-sechs-gute-hundebetten-im-vergleich.html" target="_blank" rel="noopener noreferrer">t-online: Hundebetten im Vergleich</a></li>
            <li><a href="https://www.vergleich.org/hundebett/" target="_blank" rel="noopener noreferrer">vergleich.org: Hundebett</a></li>
            <li><a href="https://www.hundeo.com/zubehoer/hundebett" target="_blank" rel="noopener noreferrer">hundeo: Hundebett</a></li>
          </ul>
        </section>

        <div className="card p-4 text-center mb-5" style={{ background: "var(--pg-blue-light)", border: "none" }}>
          <h3 className="h5 fw-bold mb-2">Hundebetten im Preisvergleich</h3>
          <p className="text-muted small mb-3">
            Hundebetten, Hundekissen und Hundesofas: aktuelle Preise auf Preisgucken.de vergleichen.
          </p>
          <a href="https://www.preisgucken.de/kategorie/hunde" className="btn btn-brand px-4" target="_blank" rel="noopener">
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
