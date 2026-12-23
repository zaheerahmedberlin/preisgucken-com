import type { Metadata } from "next";
import BlogProducts from "@/components/BlogProducts";

export const metadata: Metadata = {
  title: "Luftentfeuchter kaufen: Typen, Größe, Preise",
  description: "Granulat, Kondensations- oder Adsorptionsentfeuchter? Welcher Typ zu welchem Raum passt und was Geräte kosten, mit Preisbeispielen.",
  keywords: ["luftentfeuchter kaufen", "luftentfeuchter welcher", "luftentfeuchter schimmel", "kondensationstrockner", "raumentfeuchter", "luftentfeuchter schlafzimmer"],
  openGraph: {
    title: "Luftentfeuchter kaufen: Typen, Größe und Preise im Überblick",
    description: "Granulat, Kondensation oder Adsorption: der Luftentfeuchter-Guide mit Preisbeispielen.",
    url: "https://www.preisgucken.com/blog/luftentfeuchter-kaufen-typen-groesse-guide/",
    type: "article",
    publishedTime: "2026-12-21",
    images: [{ url: "https://www.preisgucken.com/opengraph-image/", width: 1200, height: 630, alt: "Luftentfeuchter kaufen" }],
  },
  alternates: { canonical: "https://www.preisgucken.com/blog/luftentfeuchter-kaufen-typen-groesse-guide/" },
  twitter: {
    card: "summary_large_image",
    title: "Luftentfeuchter kaufen: Typen, Größe und Preise im Überblick",
    description: "Granulat, Kondensation oder Adsorption: der Luftentfeuchter-Guide mit Preisbeispielen.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  image: "https://www.preisgucken.com/opengraph-image/",
  headline: "Luftentfeuchter kaufen: Typen, Größe und Preise im Überblick",
  datePublished: "2026-12-21",
  author: { "@type": "Organization", name: "Preisgucken" },
  publisher: {
    "@type": "Organization",
    name: "Preisgucken",
    url: "https://www.preisgucken.com",
    logo: { "@type": "ImageObject", url: "https://www.preisgucken.com/logo.png" },
  },
};

export default function LuftentfeuchterKaufenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="container py-5" style={{ maxWidth: 820 }}>
        <nav className="mb-4 small text-muted">
          <a href="/" className="text-muted text-decoration-none">Startseite</a> › <a href="/blog/" className="text-muted text-decoration-none">Blog</a> › Luftentfeuchter kaufen
        </nav>

        <header className="mb-5">
          <span className="tag mb-3 d-inline-block">Möbel & Wohnen</span>
          <h1 className="brand-heading fw-bold display-6 mb-3">Luftentfeuchter kaufen: Typen, Größe und Preise im Überblick</h1>
          <p className="lead text-muted">
            Im Winter beschlagen Fenster, im Keller riecht es muffig, und im Bad trocknet die Wäsche nicht. Ein Luftentfeuchter kann helfen, ist aber nicht in jedem Fall die richtige Lösung. Hier siehst du, welche Bauarten es gibt, was sie leisten und was sie im Vergleich kosten.
          </p>
          <div className="d-flex gap-3 small text-muted mt-3">
            <span>📅 21. Dezember 2026</span>
            <span>⏱ 8 Min. Lesezeit</span>
            <span>✍️ Preisgucken-Redaktion</span>
          </div>
        </header>

        <div className="alert alert-warning small mb-5">
          💧 <strong>Wichtig vorweg:</strong> Ein Entfeuchter nimmt Wasser aus der Luft, beseitigt aber nicht die Ursache der Feuchtigkeit. Wenn Wände nass sind oder Schimmel wächst, solltest du die Ursache von Fachleuten prüfen lassen.
        </div>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Drei Bauarten, drei Einsatzzwecke</h2>
          <p>Unter „Luftentfeuchter“ finden sich in unserem Vergleich sehr unterschiedliche Produkte. Die Preisspanne reicht von etwa 7 € bis über 160 €, denn es sind verschiedene Techniken.</p>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark"><tr><th>Typ</th><th>Funktionsweise</th><th>Am besten für</th></tr></thead>
              <tbody>
                <tr><td><strong>Granulat/Tabs</strong></td><td>Granulat bindet Feuchtigkeit, ganz ohne Strom</td><td>Kleine Bereiche wie Bad oder Auto</td></tr>
                <tr><td><strong>Kondensationstrockner</strong></td><td>Saugt Raumluft an, kühlt sie ab und sammelt das Kondenswasser</td><td>Beheizte Wohnräume bei normaler Zimmertemperatur</td></tr>
                <tr><td><strong>Adsorptionstrockner</strong></td><td>Bindet Feuchtigkeit in einem Trockenmittel</td><td>Kühlere Räume; laut heimwerker.de für den Hausgebrauch nur in besonderen Fällen, eher in Industrie und auf Baustellen</td></tr>
              </tbody>
            </table>
          </div>
          <p>Hornbach nennt Kondensationstrockner besonders geeignet für beheizte Wohnräume. Bei niedrigeren Temperaturen können Adsorptionsentfeuchter die passendere Lösung sein. Für die meisten Wohnungen heißt das: Granulat für Kleines, Kondensationsgerät für ganze Räume.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Erst lüften und heizen, dann kaufen</h2>
          <p>Bei leicht erhöhter Feuchtigkeit empfiehlt Hornbach zunächst richtiges Lüften und Heizen. Das kostet nichts und wirkt oft schon. Ein Entfeuchter lohnt sich, wenn die Feuchte trotzdem hoch bleibt, etwa im Keller, in schlecht lüftbaren Räumen oder beim Wäschetrocknen in der Wohnung.</p>
          <p>Zu hohe Luftfeuchtigkeit kann laut heimwerker.de die Schimmelbildung begünstigen. Ein einfaches Hygrometer zeigt dir vor dem Kauf, wie feucht die Raumluft wirklich ist, und danach, ob das Gerät etwas bewirkt.</p>
        </section>

        <BlogProducts slug="luftentfeuchter-kaufen-typen-groesse-guide" />

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Granulat und Mini-Geräte: günstig, aber begrenzt</h2>
          <p>Raumentfeuchter ohne Strom gibt es schon ab etwa 7 €, Nachfülltabs kosten rund 15 bis 20 €. Sie eignen sich laut Hornbach für kleinere Bereiche. Elektrische Mini-Geräte beginnen bei etwa 42 €, geben ihre Leistung aber nur mit sehr kleinen Mengen an: Die Titel nennen 0,3 bis 0,4 Liter pro Tag und Räume bis etwa 15 m².</p>
          <p>Prüfe bei jedem Gerät, ob die Literangabe die Entfeuchtungsleistung pro Tag oder das Tankvolumen meint. Das steht in den Titeln nicht immer eindeutig, im Datenblatt des Herstellers schon.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Preisbeispiele aus dem aktuellen Vergleich</h2>
          <p>Eine Auswahl aus dem Sortiment (Stand 21. Dezember 2026, Preise ändern sich):</p>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark"><tr><th>Produkt</th><th>Angabe im Titel</th><th>Preis</th></tr></thead>
              <tbody>
                <tr><td>Ceresit AERO 360° (Granulat)</td><td>ohne Strom</td><td>7,01 €</td></tr>
                <tr><td>Pattex Aero 360° Kompaktgerät</td><td>ohne Strom</td><td>20,45 €</td></tr>
                <tr><td>HOMCOM Mini-Entfeuchter</td><td>0,3 L/Tag</td><td>41,90 €</td></tr>
                <tr><td>HOMCOM Mini-Entfeuchter</td><td>0,4 L/Tag, für 15 m²</td><td>60,90 €</td></tr>
                <tr><td>monzana Luftentfeuchter</td><td>12 L</td><td>101,99 €</td></tr>
                <tr><td>monzana Luftentfeuchter</td><td>20 L</td><td>145,99 €</td></tr>
                <tr><td>Nedis Luftentfeuchter</td><td>10 L, für 100 m³</td><td>154,25 €</td></tr>
                <tr><td>Bosch Home Comfort Dry 1000</td><td>bis 17 m²</td><td>163,95 €</td></tr>
                <tr><td>Pro Breeze OmniDry Smart</td><td>12 L, bis 20 m²</td><td>169,99 €</td></tr>
              </tbody>
            </table>
          </div>
          <p className="small text-muted">Der Sprung ist groß: Zwischen dem teuersten Mini-Gerät und dem günstigsten Raumgerät liegen rund 40 €. Rechne bei elektrischen Geräten mit Stromkosten, die du anhand der Wattangabe im Datenblatt abschätzen kannst.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Checkliste vor dem Kauf</h2>
          <ol>
            <li><strong>Feuchte messen:</strong> Ein Hygrometer zeigt, ob du ein Gerät brauchst.</li>
            <li><strong>Raumgröße und Temperatur klären:</strong> beheizter Wohnraum oder kühler Keller?</li>
            <li><strong>Leistung prüfen:</strong> Literangabe als Tagesleistung oder Tank? Raumgröße des Herstellers beachten.</li>
            <li><strong>Lautstärke bedenken:</strong> Für das Schlafzimmer zählt ein leises Gerät, im Keller weniger.</li>
            <li><strong>Wasser ableiten:</strong> Tank leeren oder einen Ablaufschlauch nutzen?</li>
          </ol>
          <div className="alert alert-info small">💡 <strong>Sparfuchs-Tipp:</strong> Für ein kleines Bad reicht oft ein Granulat-Gerät für unter 10 €. Ein Raumgerät lohnt sich erst, wenn Lüften und Heizen die Feuchte nicht in den Griff bekommen.</div>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h5 mb-2">Weiterlesen</h2>
          <ul className="small">
            <li><a href="/blog/heizkoerper-kaufen-typ-22-33-anschluss-guide/">Heizkörper kaufen: Typ 22 oder 33, Maße und Anschluss</a></li>
            <li><a href="/blog/elektroheizung-kaufen-heizluefter-konvektor-oelradiator/">Elektroheizung kaufen: Heizlüfter, Konvektor oder Ölradiator?</a></li>
            <li><a href="/blog/smart-home-nachruesten-guide/">Smart Home nachrüsten: Schalter, Steckdosen & Steuerung im Vergleich</a></li>
          </ul>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h5 mb-2">Quellen</h2>
          <ul className="small">
            <li><a href="https://www.hornbach.de/projekte/luft-entfeuchten/" target="_blank" rel="noopener noreferrer">Hornbach: Luft entfeuchten</a></li>
            <li><a href="https://www.heimwerker.de/luftentfeuchter-test/" target="_blank" rel="noopener noreferrer">heimwerker.de: Luftentfeuchter im Test</a></li>
          </ul>
        </section>

        <div className="card p-4 text-center mb-5" style={{ background: "var(--pg-blue-light)", border: "none" }}>
          <h3 className="h5 fw-bold mb-2">Luftentfeuchter im Preisvergleich</h3>
          <p className="text-muted small mb-3">
            Granulat, Mini-Geräte und Raumentfeuchter: aktuelle Preise auf Preisgucken.de vergleichen.
          </p>
          <a href="https://www.preisgucken.de/kategorie/klima" className="btn btn-brand px-4" target="_blank" rel="noopener">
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
