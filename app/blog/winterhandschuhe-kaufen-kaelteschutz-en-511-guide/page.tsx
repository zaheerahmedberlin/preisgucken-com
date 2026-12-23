import type { Metadata } from "next";
import BlogProducts from "@/components/BlogProducts";

export const metadata: Metadata = {
  title: "Winterhandschuhe kaufen: Kälteschutz, EN 511",
  description: "Arbeit, Fahrrad oder Alltag? Was die Norm EN 511 bedeutet, worauf du bei Größe und Touchscreen achtest, mit Preisbeispielen.",
  keywords: ["winterhandschuhe kaufen", "kälteschutzhandschuhe en 511", "fahrradhandschuhe winter", "arbeitshandschuhe winter", "winterhandschuhe touchscreen", "handschuhe winter wasserdicht"],
  openGraph: {
    title: "Winterhandschuhe kaufen: Kälteschutz, EN 511 und Größen",
    description: "Kälteschutz, EN 511, Größen und Touchscreen: der Guide für Winterhandschuhe mit Preisbeispielen.",
    url: "https://www.preisgucken.com/blog/winterhandschuhe-kaufen-kaelteschutz-en-511-guide/",
    type: "article",
    publishedTime: "2026-12-21",
    images: [{ url: "https://www.preisgucken.com/opengraph-image/", width: 1200, height: 630, alt: "Winterhandschuhe kaufen" }],
  },
  alternates: { canonical: "https://www.preisgucken.com/blog/winterhandschuhe-kaufen-kaelteschutz-en-511-guide/" },
  twitter: {
    card: "summary_large_image",
    title: "Winterhandschuhe kaufen: Kälteschutz, EN 511 und Größen",
    description: "Kälteschutz, EN 511, Größen und Touchscreen: der Guide für Winterhandschuhe mit Preisbeispielen.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  image: "https://www.preisgucken.com/opengraph-image/",
  headline: "Winterhandschuhe kaufen: Kälteschutz, EN 511 und Größen",
  datePublished: "2026-12-21",
  author: { "@type": "Organization", name: "Preisgucken" },
  publisher: {
    "@type": "Organization",
    name: "Preisgucken",
    url: "https://www.preisgucken.com",
    logo: { "@type": "ImageObject", url: "https://www.preisgucken.com/logo.png" },
  },
};

export default function WinterhandschuheKaufenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="container py-5" style={{ maxWidth: 820 }}>
        <nav className="mb-4 small text-muted">
          <a href="/" className="text-muted text-decoration-none">Startseite</a> › <a href="/blog/" className="text-muted text-decoration-none">Blog</a> › Winterhandschuhe kaufen
        </nav>

        <header className="mb-5">
          <span className="tag mb-3 d-inline-block">Mode & Kleidung</span>
          <h1 className="brand-heading fw-bold display-6 mb-3">Winterhandschuhe kaufen: Kälteschutz, EN 511 und Größen</h1>
          <p className="lead text-muted">
            Kalte Finger sind im Winter schnell ein Problem, auf dem Rad, auf der Baustelle oder beim Spaziergang. Hier erfährst du, was die Kälteschutz-Norm EN 511 bedeutet, worauf du bei Größe und Material achtest und was Winterhandschuhe im Vergleich kosten.
          </p>
          <div className="d-flex gap-3 small text-muted mt-3">
            <span>📅 21. Dezember 2026</span>
            <span>⏱ 7 Min. Lesezeit</span>
            <span>✍️ Preisgucken-Redaktion</span>
          </div>
        </header>

        <div className="alert alert-warning small mb-5">
          🧤 <strong>Hinweis:</strong> Für Arbeiten mit besonderen Gefahren gelten eigene Vorgaben. Lies die Hinweise des Herstellers und deines Arbeitgebers, bevor du Handschuhe für den Arbeitseinsatz kaufst.
        </div>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Wofür brauchst du den Handschuh?</h2>
          <p>Die richtige Wahl hängt vom Einsatz ab. Drei Bereiche tauchen im Vergleich besonders oft auf:</p>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark"><tr><th>Einsatz</th><th>Worauf es ankommt</th></tr></thead>
              <tbody>
                <tr><td><strong>Arbeit und Werkstatt</strong></td><td>Kälteschutz nach Norm, Griffigkeit, Abrieb- und Reißfestigkeit</td></tr>
                <tr><td><strong>Fahrrad</strong></td><td>Windschutz, Passform am Lenker, Touchscreen-Fingerspitzen</td></tr>
                <tr><td><strong>Alltag und Spaziergang</strong></td><td>Wärme, Komfort, Touchscreen für das Handy</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Die Norm EN 511 verstehen</h2>
          <p>Die Norm EN 511 gilt für Schutzhandschuhe gegen Kälte. Sie schützt vor Konvektions- und Kontaktkälte bis −50 °C. Zusätzlich müssen die Handschuhe mindestens die Leistungsstufe 1 für Abrieb- und Reißfestigkeit der Norm EN 388 erfüllen.</p>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark"><tr><th>Prüfung</th><th>Stufen</th><th>Bedeutung</th></tr></thead>
              <tbody>
                <tr><td>Konvektionskälte</td><td>0 bis 4</td><td>Wie gut isoliert der Handschuh gegen kalte Luft</td></tr>
                <tr><td>Kontaktkälte</td><td>0 bis 4</td><td>Wie gut isoliert er bei Berührung mit kalten Gegenständen</td></tr>
                <tr><td>Wasserdurchlässigkeit</td><td>0 oder 1</td><td>0: Wasser dringt nach 30 Minuten ein; 1: nicht wasserdurchlässig</td></tr>
              </tbody>
            </table>
          </div>
          <p>Ein „X“ bedeutet, dass die Leistungsstufe nicht getestet wurde. Auf dem Handschuh steht ein Piktogramm mit den Stufen in der Reihenfolge der Prüfungen. Je höher die Zahl bei Konvektion und Kontakt, desto besser die Isolierung. Prüfe auf Verpackung oder Datenblatt, welche Stufen dein Handschuh erreicht.</p>
        </section>

        <BlogProducts slug="winterhandschuhe-kaufen-kaelteschutz-en-511-guide" />

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Größe: EU und Asien</h2>
          <p>Bei Handschuhen aus Fernost stehen oft zwei Größenangaben im Titel, zum Beispiel „EU S / Asian M“. Die europäische Größe ist die, die du bestellst. Vergleiche vor dem Kauf die Größentabelle des Shops mit deinem Handumfang, und lass etwas Spielraum, damit der Handschuh nicht drückt.</p>
          <p>Bei Arbeitshandschuhen gibt es Größen von 7 (M) bis 10 (XXL). Achte darauf, dass die gewünschte Größe lieferbar ist. Im Sortiment kosten einzelne Größen unterschiedlich viel: Beim SHOWA 477 liegt Größe 7 bei 13,15 €, Größe 9 bei 16,41 €.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Preisbeispiele aus dem aktuellen Vergleich</h2>
          <p>Eine Auswahl (Stand 21. Dezember 2026, Preise ändern sich):</p>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark"><tr><th>Produkt</th><th>Angabe im Titel</th><th>Preis</th></tr></thead>
              <tbody>
                <tr><td>Kälteschutzhandschuh Winterblocker 1603W</td><td>Kälteschutz</td><td>3,37 €</td></tr>
                <tr><td>Kälteschutzhandschuhe Winter Blocker</td><td>EN 388, EN 511 Kat. II</td><td>4,57 €</td></tr>
                <tr><td>Winterhandschuh Aqua Guard</td><td>–</td><td>6,00 €</td></tr>
                <tr><td>CASE&ME Touchscreen-Winterhandschuhe</td><td>Touchscreen</td><td>9,51 €</td></tr>
                <tr><td>SHOWA Winterhandschuh 477</td><td>Größe 7 bis 10</td><td>13,15 € bis 16,41 €</td></tr>
                <tr><td>Elysee Winterhandschuh Freezer</td><td>–</td><td>14,99 €</td></tr>
                <tr><td>ROCKBROS Winter-Fahrradhandschuhe</td><td>Touchscreen</td><td>14,99 € bis 19,99 €</td></tr>
              </tbody>
            </table>
          </div>
          <p className="small text-muted">Kälteschutzhandschuhe für die Arbeit sind schon ab etwa 3,40 € zu haben, Fahrradhandschuhe mit Touchscreen liegen bei etwa 15 bis 20 €. Ein hoher Preis ist kein Beleg für mehr Wärme, prüfe die Angaben im Datenblatt.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Nässe, Passform und Pflege</h2>
          <p>Wenn es nass wird, schau auf die Wasserdurchlässigkeit: Bei der Norm EN 511 bedeutet Stufe 1, dass der Handschuh nicht wasserdurchlässig ist. Stufe 0 heißt, dass nach 30 Minuten Wasser eindringt. Für Spaziergänge bei Schnee reicht oft ein Handschuh ohne Wasserprüfung, für Arbeiten im Regen ist Stufe 1 die bessere Wahl.</p>
          <p>Auf dem Fahrrad zählen Passform und Beweglichkeit: Du musst Bremse und Schalter bedienen können, ohne dass der Handschuh spannt. Folge bei der Pflege den Waschhinweisen des Herstellers und trockne nasse Handschuhe nach dem Tragen, bevor du sie weglegst.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Checkliste vor dem Kauf</h2>
          <ol>
            <li><strong>Einsatz festlegen:</strong> Arbeit, Fahrrad oder Alltag?</li>
            <li><strong>Norm prüfen:</strong> Bei Arbeitseinsatz EN 511 mit Stufen, bei Nässe die Wasserdurchlässigkeit.</li>
            <li><strong>Größe klären:</strong> EU- oder Asien-Größe, Größentabelle lesen.</li>
            <li><strong>Touchscreen beachten:</strong> Nur Modelle mit entsprechenden Fingerspitzen.</li>
            <li><strong>Preis pro Paar vergleichen.</strong></li>
          </ol>
          <div className="alert alert-info small">💡 <strong>Sparfuchs-Tipp:</strong> Bei sehr kalten Tagen helfen dünne Innenhandschuhe unter dem Winterhandschuh. Prüfe dann, ob die Größe weiterhin passt.</div>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h5 mb-2">Weiterlesen</h2>
          <ul className="small">
            <li><a href="/blog/arbeitskleidung-arbeitsschutz-kaufen/">Arbeitskleidung & Arbeitsschutz kaufen: Passform, Norm und Material im Überblick</a></li>
            <li><a href="/blog/werkstatt-ausstattung-was-du-wirklich-brauchst/">Werkstatt ausstatten: Was du wirklich brauchst (und was nicht)</a></li>
          </ul>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h5 mb-2">Quellen</h2>
          <ul className="small">
            <li><a href="https://www.dinmedia.de/de/norm/din-en-511/85537068" target="_blank" rel="noopener noreferrer">DIN: Schutzhandschuhe gegen Kälte, DIN EN 511</a></li>
            <li><a href="https://www.suva.ch/de-ch/praevention/lebenswichtige-regeln-und-bestimmungen/gut-geschuetzt-mit-persoenlicher-schutzausruestung/hautschutz-handschutz-armschutz/hitzeschutzhandschuhe-kalteschutzhandschuhe-normen" target="_blank" rel="noopener noreferrer">Suva: Hitzeschutz- und Kälteschutzhandschuhe, Normen</a></li>
          </ul>
        </section>

        <div className="card p-4 text-center mb-5" style={{ background: "var(--pg-blue-light)", border: "none" }}>
          <h3 className="h5 fw-bold mb-2">Winterhandschuhe im Preisvergleich</h3>
          <p className="text-muted small mb-3">
            Arbeits- und Fahrradhandschuhe für den Winter: aktuelle Preise auf Preisgucken.de vergleichen.
          </p>
          <a href="https://www.preisgucken.de/kategorie/arbeitskleidung-arbeitsschutz" className="btn btn-brand px-4" target="_blank" rel="noopener">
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
