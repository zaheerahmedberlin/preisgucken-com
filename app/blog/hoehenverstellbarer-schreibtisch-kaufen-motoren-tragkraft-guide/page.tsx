import type { Metadata } from "next";
import BlogProducts from "@/components/BlogProducts";

export const metadata: Metadata = {
  title: "Höhenverstellbarer Schreibtisch: Motor, Tragkraft",
  description: "Ein oder zwei Motoren, Tragkraft, Höhenbereich und Gestell oder komplett? Kaufhilfe mit Preisbeispielen für den Steh-Sitz-Schreibtisch.",
  keywords: ["höhenverstellbarer schreibtisch kaufen", "schreibtisch elektrisch höhenverstellbar", "steh sitz schreibtisch", "schreibtisch zwei motoren", "tischgestell höhenverstellbar", "schreibtisch memory funktion"],
  openGraph: {
    title: "Höhenverstellbarer Schreibtisch kaufen: Motoren, Tragkraft und Gestell",
    description: "Motoren, Tragkraft, Höhenbereich und Gestell oder komplett: der Guide für höhenverstellbare Schreibtische.",
    url: "https://www.preisgucken.com/blog/hoehenverstellbarer-schreibtisch-kaufen-motoren-tragkraft-guide/",
    type: "article",
    publishedTime: "2026-12-22",
    images: [{ url: "https://www.preisgucken.com/opengraph-image/", width: 1200, height: 630, alt: "Höhenverstellbarer Schreibtisch kaufen" }],
  },
  alternates: { canonical: "https://www.preisgucken.com/blog/hoehenverstellbarer-schreibtisch-kaufen-motoren-tragkraft-guide/" },
  twitter: {
    card: "summary_large_image",
    title: "Höhenverstellbarer Schreibtisch kaufen: Motoren, Tragkraft und Gestell",
    description: "Motoren, Tragkraft, Höhenbereich und Gestell oder komplett: der Guide für höhenverstellbare Schreibtische.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  image: "https://www.preisgucken.com/opengraph-image/",
  headline: "Höhenverstellbarer Schreibtisch kaufen: Motoren, Tragkraft und Gestell",
  datePublished: "2026-12-22",
  author: { "@type": "Organization", name: "Preisgucken" },
  publisher: {
    "@type": "Organization",
    name: "Preisgucken",
    url: "https://www.preisgucken.com",
    logo: { "@type": "ImageObject", url: "https://www.preisgucken.com/logo.png" },
  },
};

export default function HoehenverstellbarerSchreibtischPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="container py-5" style={{ maxWidth: 820 }}>
        <nav className="mb-4 small text-muted">
          <a href="/" className="text-muted text-decoration-none">Startseite</a> › <a href="/blog/" className="text-muted text-decoration-none">Blog</a> › Höhenverstellbarer Schreibtisch kaufen
        </nav>

        <header className="mb-5">
          <span className="tag mb-3 d-inline-block">Büro & Schreibwaren</span>
          <h1 className="brand-heading fw-bold display-6 mb-3">Höhenverstellbarer Schreibtisch kaufen: Motoren, Tragkraft und Gestell</h1>
          <p className="lead text-muted">
            Ein höhenverstellbarer Schreibtisch lässt sich per Knopfdruck zwischen Sitzen und Stehen verstellen. Doch Motoren, Tragkraft und die Frage „Gestell oder kompletter Tisch“ entscheiden, ob du lange Freude daran hast. Hier siehst du, worauf es ankommt und was Modelle im Vergleich kosten.
          </p>
          <div className="d-flex gap-3 small text-muted mt-3">
            <span>📅 22. Dezember 2026</span>
            <span>⏱ 8 Min. Lesezeit</span>
            <span>✍️ Preisgucken-Redaktion</span>
          </div>
        </header>

        <div className="alert alert-warning small mb-5">
          🖥️ <strong>Hinweis:</strong> Ob ein Steh-Sitz-Arbeitsplatz deiner Gesundheit hilft, hängt davon ab, wie du ihn nutzt. Wir machen hier keine medizinischen Aussagen, sondern helfen bei der Kaufentscheidung.
        </div>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Ein Motor oder zwei?</h2>
          <p>Das Gestell hebt und senkt die Tischplatte per Motor. Mehrere Ratgeber sind sich einig: Modelle mit zwei Motoren laufen gleichmäßiger und bieten höhere Stabilität und Tragkraft. Für schwere Setups mit zwei Monitoren, Lautsprechern und Laptop empfiehlt ein Ratgeber zwei Motoren und mindestens 80 kg Tragfähigkeit.</p>
          <p>Für einen einzelnen Laptop oder einen leichten Aufbau reicht oft ein Motor. Entscheidend ist, was auf der Platte steht: Rechne das Gewicht von Monitoren, Rechner, Dockingstation und Zubehör zusammen und lass Reserve.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Höhenbereich und Beinaufbau</h2>
          <p>Der Verstellbereich muss zu deiner Körpergröße passen. Ein Händler nennt als empfohlene Arbeitshöhe 66 bis 75 cm, größere Menschen brauchen entsprechend mehr Spielraum nach oben. Dreiteilige Beine erreichen laut einer Quelle meist einen größeren Höhenbereich als zweiteilige und sind stabiler.</p>
          <p>Miss deine Sitzhöhe und deine Ellenbogenhöhe im Sitzen und im Stehen, bevor du kaufst. Prüfe in den Daten, ob die niedrigste und die höchste Stellung zu beidem passen.</p>
        </section>

        <BlogProducts slug="hoehenverstellbarer-schreibtisch-kaufen-motoren-tragkraft-guide" />

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Gestell oder kompletter Tisch?</h2>
          <p>Im Sortiment steht oft nur „Tischgestell“ im Titel: Dann bekommst du Beine, Motor und Steuerung, aber nicht die Tischplatte. Ein kompletter Tisch enthält die Platte. Das macht den Preisvergleich schwierig, wenn du Gestell und Platte nebeneinander legst.</p>
          <ul>
            <li><strong>Gestell:</strong> Du wählst die Platte selbst, Material und Größe sind frei. Rechne die Platte dazu.</li>
            <li><strong>Komplett:</strong> Alles in einem Paket, meist mit fester Plattengröße wie 120 × 60 cm.</li>
            <li><strong>Plattengröße:</strong> Ein Ratgeber nennt 122 cm Breite als ausreichend für einen Laptop oder einen einzelnen Desktop.</li>
          </ul>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Komfort: Memory und Kollisionsschutz</h2>
          <p>Viele Modelle speichern mehrere Höhen, in den Titeln meist „3 Memory“ oder „3 Höhen-Speicher“. So fährst du deine Lieblingshöhe per Tastendruck an. Einen Kollisionsschutz, der stoppt, wenn der Tisch auf ein Hindernis trifft, haben laut Vergleichen nicht alle Geräte. Prüfe ihn gezielt in den Produktdaten.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Preisbeispiele aus dem aktuellen Vergleich</h2>
          <p>Eine Auswahl aus dem Sortiment (Stand 22. Dezember 2026, Preise ändern sich). Beachte die Spalte „Lieferumfang“:</p>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark"><tr><th>Produkt</th><th>Lieferumfang</th><th>Besonderheit</th><th>Preis</th></tr></thead>
              <tbody>
                <tr><td>HOMCOM Tischgestell elektrisch</td><td>nur Gestell</td><td>3 Memory-Steuerung</td><td>84,90 €</td></tr>
                <tr><td>HOMCOM Schreibtisch 120 × 60 cm</td><td>kompletter Tisch</td><td>Memory-Funktion</td><td>96,90 €</td></tr>
                <tr><td>HOMCOM Schreibtisch 140 × 70 cm</td><td>kompletter Tisch</td><td>Memory-Funktion</td><td>101,90 €</td></tr>
                <tr><td>HOMCOM Schreibtisch 140 × 80 cm, L-förmig</td><td>kompletter Tisch</td><td>Memory-Funktion</td><td>113,90 €</td></tr>
                <tr><td>HOMCOM Schreibtisch 120 × 60 cm, LED-Display</td><td>kompletter Tisch</td><td>3 Speicher</td><td>109,90 €</td></tr>
                <tr><td>Vinsetto Schreibtisch 140 × 70 cm</td><td>kompletter Tisch</td><td>4 Memory</td><td>150,90 €</td></tr>
                <tr><td>HOMCOM Tischgestell mit 2 Motoren</td><td>nur Gestell</td><td>3 Speicher</td><td>154,90 € bis 164,90 €</td></tr>
              </tbody>
            </table>
          </div>
          <p className="small text-muted">Preise vergleichst du fair, wenn du das gleiche Paket gegenüberstellst: Ein Gestell mit zwei Motoren (154,90 €) ist nicht dasselbe wie ein kompletter Tisch (96,90 €).</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Checkliste vor dem Kauf</h2>
          <ol>
            <li><strong>Gewicht schätzen:</strong> Was steht auf dem Tisch? Bei schweren Aufbauten zwei Motoren und mindestens 80 kg Tragkraft.</li>
            <li><strong>Höhenbereich prüfen:</strong> Passt er zu deiner Körpergröße im Sitzen und im Stehen?</li>
            <li><strong>Gestell oder komplett:</strong> Ist die Platte im Preis enthalten?</li>
            <li><strong>Kollisionsschutz und Memory:</strong> in den Daten nachlesen.</li>
            <li><strong>Platz planen:</strong> Der Tisch fährt nach oben, Kabel und Monitorarme brauchen Spielraum.</li>
          </ol>
          <div className="alert alert-info small">💡 <strong>Sparfuchs-Tipp:</strong> Wenn du schon eine gute Platte besitzt, ist ein Gestell oft die günstigere Lösung. Prüfe nur vorher Maße und Gewicht der Platte.</div>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h5 mb-2">Weiterlesen</h2>
          <ul className="small">
            <li><a href="/blog/buero-grundausstattung-was-du-wirklich-brauchst/">Büro-Grundausstattung: Was du wirklich brauchst (und was nicht)</a></li>
            <li><a href="/blog/gaming-stuhl-kaufen-ratgeber/">Gaming Stuhl kaufen: Material, Ergonomie & Massage-Funktion</a></li>
            <li><a href="/blog/monitor-oder-beamer-kaufratgeber/">Monitor oder Beamer? Der Kaufratgeber</a></li>
          </ul>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h5 mb-2">Quellen</h2>
          <ul className="small">
            <li><a href="https://www.pcgameshardware.de/Gaming-Schreibtisch-Hardware-281345/Specials/hoehenverstellbarer-Schreibtisch-Kaufberatung-1484133/6/" target="_blank" rel="noopener noreferrer">PC Games Hardware: Kaufberatung höhenverstellbarer Schreibtisch</a></li>
            <li><a href="https://www.vergleich.org/hoehenverstellbarer-schreibtisch/" target="_blank" rel="noopener noreferrer">vergleich.org: Höhenverstellbarer Schreibtisch</a></li>
            <li><a href="https://www.homeandsmart.de/beste-hoehenverstellbaren-schreibtische" target="_blank" rel="noopener noreferrer">homeandsmart: Höhenverstellbare Schreibtische</a></li>
          </ul>
        </section>

        <div className="card p-4 text-center mb-5" style={{ background: "var(--pg-blue-light)", border: "none" }}>
          <h3 className="h5 fw-bold mb-2">Schreibtische im Preisvergleich</h3>
          <p className="text-muted small mb-3">
            Höhenverstellbare Schreibtische und Tischgestelle: aktuelle Preise auf Preisgucken.de vergleichen.
          </p>
          <a href="https://www.preisgucken.de/kategorie/schreibtische" className="btn btn-brand px-4" target="_blank" rel="noopener">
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
