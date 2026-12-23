import type { Metadata } from "next";
import BlogProducts from "@/components/BlogProducts";

export const metadata: Metadata = {
  title: "Blusen kaufen: Schnitt, Stoff, Anlass",
  description: "Longbluse, Blusen-Shirt oder klassische Bluse? So wählst du Schnitt, Stoff und Größe, kombinierst festlich und vergleichst die Preise.",
  keywords: ["blusen kaufen", "bluse festlich", "longbluse damen", "blusenshirt", "bluse weihnachten outfit"],
  openGraph: {
    title: "Blusen kaufen: Schnitt, Stoff und festliche Kombinationen",
    description: "Longbluse, Blusen-Shirt oder klassische Bluse? So wählst du Schnitt, Stoff und Größe, kombinierst festlich und vergleichst die Preise.",
    url: "https://www.preisgucken.com/blog/blusen-kaufen-schnitt-material-guide/",
    type: "article",
    publishedTime: "2026-12-04",
    images: [{ url: "https://www.preisgucken.com/opengraph-image/", width: 1200, height: 630, alt: "Blusen kaufen: Schnitt, Stoff und festliche Kombinationen" }],
  },
  alternates: { canonical: "https://www.preisgucken.com/blog/blusen-kaufen-schnitt-material-guide/" },
  twitter: {
    card: "summary_large_image",
    title: "Blusen kaufen: Schnitt, Stoff und festliche Kombinationen",
    description: "Longbluse, Blusen-Shirt oder klassische Bluse? So wählst du Schnitt, Stoff und Größe, kombinierst festlich und vergleichst die Preise.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  image: "https://www.preisgucken.com/opengraph-image/",
  headline: "Blusen kaufen: Schnitt, Stoff und festliche Kombinationen",
  datePublished: "2026-12-04",
  author: { "@type": "Organization", name: "Preisgucken" },
  publisher: {
    "@type": "Organization",
    name: "Preisgucken",
    url: "https://www.preisgucken.com",
    logo: { "@type": "ImageObject", url: "https://www.preisgucken.com/logo.png" },
  },
};

export default function BlusenKaufenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="container py-5" style={{ maxWidth: 820 }}>
        <nav className="mb-4 small text-muted">
          <a href="/" className="text-muted text-decoration-none">Startseite</a> › <a href="/blog/" className="text-muted text-decoration-none">Blog</a> › Blusen kaufen
        </nav>

        <header className="mb-5">
          <span className="tag mb-3 d-inline-block">Mode & Kleidung</span>
          <h1 className="brand-heading fw-bold display-6 mb-3">Blusen kaufen: Schnitt, Stoff und festliche Kombinationen</h1>
          <p className="lead text-muted">Eine gut sitzende Bluse funktioniert im Büro, beim Familienessen und unter dem Blazer zur Feier. Wir zeigen, welcher Schnitt wozu passt und worauf es bei Stoff und Größe ankommt.</p>
          <div className="d-flex gap-3 small text-muted mt-3">
            <span>📅 4. Dezember 2026</span>
            <span>⏱ 6 Min. Lesezeit</span>
            <span>✍️ Preisgucken-Redaktion</span>
          </div>
        </header>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Blusenformen im Überblick</h2>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark">
                <tr><th>Form</th><th>Merkmal</th><th>Passt gut zu</th></tr>
              </thead>
              <tbody>
                <tr><td>Klassische Hemdbluse</td><td>Kragen und Knopfleiste</td><td>Büro, Blazer, Stoffhose</td></tr>
                <tr><td>Longbluse</td><td>Reicht über die Hüfte</td><td>Schmalen Hosen und Leggings</td></tr>
                <tr><td>Blusen-Shirt</td><td>Weich, oft zum Schlupfen</td><td>Alltag, Jeans, Strickjacke</td></tr>
                <tr><td>Tunika</td><td>Locker und fließend</td><td>Urlaub, entspannte Outfits</td></tr>
                <tr><td>Jeansbluse</td><td>Denim-Optik</td><td>Freizeit, über einem Top</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Ausschnitt und Ärmel</h2>
          <ul>
            <li><strong>V-Ausschnitt:</strong> Streckt optisch den Hals und lässt Platz für eine Kette.</li>
            <li><strong>Rundhals:</strong> Schlicht, gut unter Jacken und Cardigans.</li>
            <li><strong>Reverskragen:</strong> Wirkt angezogen und passt zum Blazer.</li>
            <li><strong>3/4-Arm:</strong> Ganzjährig praktisch und zeigt Armschmuck.</li>
            <li><strong>Ärmellos oder 1/2-Arm:</strong> Für warme Räume oder unter Strick.</li>
          </ul>
        </section>

        <BlogProducts slug="blusen-kaufen-schnitt-material-guide" />

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Stoffe: Wie fühlt sich was an?</h2>
          <ul>
            <li><strong>Baumwolle:</strong> Atmungsaktiv und robust, knittert aber.</li>
            <li><strong>Viskose:</strong> Fließt weich und fällt schön, mag schonende Wäsche.</li>
            <li><strong>Seide:</strong> Edel und leicht, empfindlich in der Pflege.</li>
            <li><strong>Polyester und Mischungen:</strong> Knitterarm und pflegeleicht, je nach Gewebe weniger atmungsaktiv.</li>
            <li><strong>Leinen:</strong> Luftig im Sommer, Knitter gehören dazu.</li>
          </ul>
          <p>
            Maßgeblich ist das Pflegeetikett. Feine Stoffe sind im Wäschenetz und mit wenig Schleudern besser aufgehoben.
          </p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Preisbeispiele aus dem aktuellen Vergleich</h2>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark">
                <tr><th>Artikel</th><th>Preis ab ca.</th></tr>
              </thead>
              <tbody>
                <tr><td>Peter Hahn Blusen-Shirt, orange</td><td>14,95 €</td></tr>
                <tr><td>Peter Hahn Bluse, blau</td><td>25,95 €</td></tr>
                <tr><td>Uta Raasch Bluse, weiß</td><td>39,95 €</td></tr>
                <tr><td>Eterna Bluse, grün</td><td>44,99 €</td></tr>
                <tr><td>Peter Hahn Longbluse, weiß</td><td>55,95 €</td></tr>
                <tr><td>Emilia Lay Longbluse, weiß</td><td>99,95 €</td></tr>
                <tr><td>Fadenmeister Berlin Bluse, beige</td><td>179,95 €</td></tr>
              </tbody>
            </table>
          </div>
          <p className="small text-muted">
            Die Preise sind Beispiele aus dem Preisvergleich auf Preisgucken.de mit Stand 4. Dezember 2026. Preise und Verfügbarkeit ändern sich laufend, Versandkosten kommen je nach Shop hinzu. Angebote gelten oft nur für einzelne Größen oder Farben.
          </p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Festlich kombinieren</h2>
          <ul>
            <li><strong>Heiligabend zu Hause:</strong> Weich fallende Bluse mit Strickjacke und bequemer Stoffhose.</li>
            <li><strong>Familienessen:</strong> Einfarbige Bluse mit <a href="/blog/halsketten-kaufen-ratgeber/">Halskette</a> oder <a href="/blog/ohrringe-kaufen-ratgeber/">Ohrringen</a>.</li>
            <li><strong>Betriebsfeier:</strong> Bluse mit Reverskragen, Blazer und dunkle Hose. Schnitte erklärt der <a href="/blog/damenhosen-kaufen-passform-laenge-guide/">Damenhosen-Ratgeber</a>.</li>
            <li><strong>Silvester:</strong> Glänzender Stoff oder kräftige Farbe, dazu schlichte Basics. Wenn es doch ein Kleid sein soll: <a href="/blog/kleider-fuer-jeden-anlass/">Kleider für jeden Anlass</a>.</li>
          </ul>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Pflege: So bleibt die Bluse lange schön</h2>
          <p>
            Eine Bluse verliert ihre Form meist nicht beim Tragen, sondern beim Waschen und Trocknen. Diese Gewohnheiten helfen, immer im Rahmen der Angaben auf dem Etikett:
          </p>
          <ul>
            <li><strong>Sortieren:</strong> Helle und dunkle Blusen getrennt waschen. Neue, kräftige Farben beim ersten Mal lieber einzeln.</li>
            <li><strong>Knöpfe schließen:</strong> Ein paar geschlossene Knöpfe und das Waschen auf links schonen Knopfleiste und Oberfläche.</li>
            <li><strong>Schonend schleudern:</strong> Weniger Umdrehungen bedeuten weniger tiefe Knitterfalten.</li>
            <li><strong>Auf dem Bügel trocknen:</strong> Leichte Stoffe glätten sich so oft schon von selbst. Schwere oder dehnbare Stücke besser liegend trocknen.</li>
            <li><strong>Bügeln:</strong> Mit der Temperatur des Etiketts, empfindliche Stoffe von links oder mit einem Tuch dazwischen.</li>
            <li><strong>Flecken:</strong> Rasch behandeln, tupfen statt reiben und das Mittel zuerst an einer unauffälligen Stelle testen.</li>
          </ul>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Größe und Passform prüfen</h2>
          <ul>
            <li><strong>Brustweite messen:</strong> An der stärksten Stelle messen und mit der Größentabelle des Shops vergleichen.</li>
            <li><strong>Schultern:</strong> Die Schulternaht sollte ungefähr auf der Schulter liegen, außer der Schnitt ist bewusst überschnitten.</li>
            <li><strong>Knopfleiste:</strong> Sie darf im Sitzen nicht spannen.</li>
            <li><strong>Länge:</strong> Soll die Bluse in den Bund, braucht sie genug Länge. Zum Drübertragen zählt, wo der Saum endet.</li>
            <li><strong>Rückgabe:</strong> Bei Online-Käufen gilt grundsätzlich ein 14-tägiges Widerrufsrecht. Anprobieren, ohne Etiketten zu entfernen.</li>
          </ul>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Gutscheine mitdenken</h2>
          <p>
            Vor der Bestellung lohnt sich ein Blick auf die <a href="https://www.preisgucken.de/gutscheine" target="_blank" rel="noopener">aktuellen Gutscheine auf Preisgucken.de</a>. Achte auf Mindestbestellwert, Ablaufdatum und ob der Code mit anderen Aktionen kombinierbar ist. Mehr dazu unter <a href="/blog/gutscheincodes-richtig-einloesen/">Gutscheincodes richtig einlösen</a>.
          </p>
          <div className="alert alert-info small">
            💡 <strong>Sparfuchs-Tipp:</strong> Rechne bei einem Mindestbestellwert den Betrag nach möglichen Rücksendungen mit. Manche Gutscheine setzen genau dort an.
          </div>
        </section>

        <div className="card p-4 text-center mb-5" style={{ background: "var(--pg-blue-light)", border: "none" }}>
          <h3 className="h5 fw-bold mb-2">Blusen im Preisvergleich</h3>
          <p className="text-muted small mb-3">Blusen, Longblusen und Blusen-Shirts vergleichen.</p>
          <a href="https://www.preisgucken.de/kategorie/blusen" className="btn btn-brand px-4" target="_blank" rel="noopener">Zum Preisvergleich →</a>
        </div>

        <div className="mt-5 pt-4 border-top">
          <a href="/blog/" className="text-muted text-decoration-none small">← Zurück zum Blog</a>
        </div>
      </article>
    </>
  );
}
