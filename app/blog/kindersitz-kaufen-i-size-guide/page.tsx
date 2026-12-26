import type { Metadata } from "next";
import BlogProducts from "@/components/BlogProducts";

export const metadata: Metadata = {
  title: "Kindersitz kaufen: i-Size und Einbau",
  description: "Welcher Kindersitz passt? Gesetzliche Pflicht, i-Size (UN R129), Babyschale bis Sitzerhöhung, Einbau und Preisbeispiele im Überblick.",
  keywords: ["kindersitz kaufen", "i-size kindersitz", "babyschale kaufen", "kindersitzpflicht deutschland", "isofix kindersitz"],
  openGraph: {
    title: "Kindersitz kaufen: i-Size, Größen und Einbau verständlich erklärt",
    description: "Welcher Kindersitz passt? Gesetzliche Pflicht, i-Size (UN R129), Babyschale bis Sitzerhöhung, Einbau und Preisbeispiele im Überblick.",
    url: "https://www.preisgucken.com/blog/kindersitz-kaufen-i-size-guide/",
    type: "article",
    publishedTime: "2026-12-04",
    images: [{ url: "https://www.preisgucken.com/opengraph-image/", width: 1200, height: 630, alt: "Kindersitz kaufen: i-Size, Größen und Einbau verständlich erklärt" }],
  },
  alternates: { canonical: "https://www.preisgucken.com/blog/kindersitz-kaufen-i-size-guide/" },
  twitter: {
    card: "summary_large_image",
    title: "Kindersitz kaufen: i-Size, Größen und Einbau verständlich erklärt",
    description: "Welcher Kindersitz passt? Gesetzliche Pflicht, i-Size (UN R129), Babyschale bis Sitzerhöhung, Einbau und Preisbeispiele im Überblick.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  image: "https://www.preisgucken.com/opengraph-image/",
  headline: "Kindersitz kaufen: i-Size, Größen und Einbau verständlich erklärt",
  datePublished: "2026-12-04",
  author: { "@type": "Organization", name: "Preisgucken" },
  publisher: {
    "@type": "Organization",
    name: "Preisgucken",
    url: "https://www.preisgucken.com",
    logo: { "@type": "ImageObject", url: "https://www.preisgucken.com/logo.png" },
  },
};

export default function KindersitzKaufenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="container py-5" style={{ maxWidth: 820 }}>
        <nav className="mb-4 small text-muted">
          <a href="/" className="text-muted text-decoration-none">Startseite</a> › <a href="/blog/" className="text-muted text-decoration-none">Blog</a> › Kindersitz kaufen
        </nav>

        <header className="mb-5">
          <span className="tag mb-3 d-inline-block">Familie & Kinder</span>
          <h1 className="brand-heading fw-bold display-6 mb-3">Kindersitz kaufen: i-Size, Größen und Einbau verständlich erklärt</h1>
          <p className="lead text-muted">Beim Kindersitz zählen Zulassung, Passform und korrekter Einbau mehr als Zusatzfunktionen. Dieser Ratgeber ordnet die Regeln ein und zeigt, worauf du vor dem Kauf achten solltest.</p>
          <div className="d-flex gap-3 small text-muted mt-3">
            <span>📅 4. Dezember 2026</span>
            <span>⏱ 7 Min. Lesezeit</span>
            <span>✍️ Preisgucken-Redaktion</span>
          </div>
        </header>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Wer braucht einen Kindersitz?</h2>
          <p>
            Nach <a href="https://www.gesetze-im-internet.de/stvo_2013/__21.html" target="_blank" rel="noopener">§ 21 Absatz 1a StVO</a> dürfen Kinder bis zum vollendeten 12. Lebensjahr, die kleiner als 150 cm sind, auf Sitzen mit Sicherheitsgurt nur mit geeigneten und amtlich genehmigten Rückhalteeinrichtungen mitfahren. Die Verordnung regelt außerdem einzelne Ausnahmen. Maßgeblich ist der aktuelle Gesetzestext.
          </p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">i-Size (UN R129) und die ältere Norm R44</h2>
          <p>
            Laut <a href="https://www.adac.de/rund-ums-fahrzeug/ausstattung-technik-zubehoer/kindersitze/kindersitzberater/kindersitz-normen/" target="_blank" rel="noopener">ADAC</a> dürfen neue Kindersitze seit September 2024 nur noch mit Zulassung nach UN Reg. 129 verkauft werden. Vorhandene Sitze nach UN Reg. 44 dürfen weiter genutzt werden; ein Verwendungsverbot ist nach ADAC-Angaben derzeit nicht geplant.
          </p>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark">
                <tr><th>Punkt</th><th>UN R129 (i-Size)</th><th>UN R44</th></tr>
              </thead>
              <tbody>
                <tr><td>Einteilung</td><td>Nach Körpergröße, vom Hersteller festgelegt</td><td>Nach festen Gewichtsklassen</td></tr>
                <tr><td>Fahrtrichtung beim Baby</td><td>Bis 15 Monate nicht in Fahrtrichtung</td><td>Vorwärts ab 9 kg möglich</td></tr>
                <tr><td>Neukauf</td><td>Aktuelle Norm</td><td>Kein Neuverkauf mehr</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            Der ADAC empfiehlt, Kinder möglichst bis etwa zwei Jahre rückwärtsgerichtet zu befördern.
          </p>
        </section>

        <BlogProducts slug="kindersitz-kaufen-i-size-guide" />

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Sitzarten: Von der Babyschale bis zur Sitzerhöhung</h2>
          <ul>
            <li><strong>Babyschale:</strong> Für Neugeborene, rückwärtsgerichtet. Häufig mit passender Basis erhältlich.</li>
            <li><strong>Reboarder:</strong> Erlaubt längeres Rückwärtsfahren und braucht entsprechend Platz im Fahrzeug.</li>
            <li><strong>Drehbarer Sitz:</strong> Erleichtert das Anschnallen. Prüfe, in welcher Stellung er während der Fahrt stehen darf.</li>
            <li><strong>Folgesitz mit Lehne:</strong> Für größere Kinder, führt den Fahrzeuggurt und bietet Seitenhalt.</li>
            <li><strong>Sitzerhöhung:</strong> Günstig und leicht, aber meist ohne Seitenschutz. Beachte den zugelassenen Größenbereich.</li>
          </ul>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Preisbeispiele aus dem aktuellen Vergleich</h2>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark">
                <tr><th>Produkt</th><th>Art</th><th>Preis ab ca.</th></tr>
              </thead>
              <tbody>
                <tr><td>Chicco Sitzerhöhung Quasar i-Size</td><td>Sitzerhöhung</td><td>31,48 €</td></tr>
                <tr><td>Osann Kindersitz Volpo SP i-Size</td><td>Kindersitz</td><td>79,95 €</td></tr>
                <tr><td>Maxi-Cosi Kindersitz Rodifix M</td><td>Folgesitz</td><td>105,89 €</td></tr>
                <tr><td>Maxi-Cosi Babyschale Pebble S</td><td>Babyschale</td><td>124,99 €</td></tr>
                <tr><td>Cybex Gold Kindersitz Pallas G3</td><td>Kindersitz</td><td>205,99 €</td></tr>
                <tr><td>Cybex Gold Kindersitz Sirona G3</td><td>Kindersitz</td><td>249,00 €</td></tr>
                <tr><td>Axkid Kindersitz One 3</td><td>Kindersitz</td><td>649,90 €</td></tr>
              </tbody>
            </table>
          </div>
          <p className="small text-muted">
            Die Preise sind Beispiele aus dem Preisvergleich auf Preisgucken.de mit Stand 4. Dezember 2026. Preise und Verfügbarkeit ändern sich laufend, Versandkosten kommen je nach Shop hinzu. Eine passende Basis ist nicht immer enthalten. Prüfe Zulassung und Größenbereich auf der Produktseite.
          </p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Einbau: Die häufigsten Stolperfallen</h2>
          <ul>
            <li><strong>Fahrzeug passt nicht:</strong> Prüfe die Fahrzeugliste des Herstellers und die Betriebsanleitung deines Autos, vor allem bei Isofix und Stützfuß.</li>
            <li><strong>Frontairbag:</strong> Eine rückwärtsgerichtete Babyschale gehört nicht auf einen Sitz mit aktivem Frontairbag.</li>
            <li><strong>Lose Gurte:</strong> Die Gurte sollen eng anliegen. Dicke Winterjacken vor dem Anschnallen ausziehen und das Kind danach zudecken.</li>
            <li><strong>Falsche Gurtführung:</strong> Folge den Markierungen am Sitz und der Anleitung.</li>
            <li><strong>Kopfstütze nicht angepasst:</strong> Höhe regelmäßig kontrollieren, Kinder wachsen schnell.</li>
          </ul>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Wann ist der Sitz zu klein?</h2>
          <p>
            Der Wechsel richtet sich nach dem zugelassenen Bereich des Sitzes, nicht allein nach dem Alter. Prüfe in der Anleitung regelmäßig diese Punkte:
          </p>
          <ul>
            <li><strong>Körpergröße oder Gewicht:</strong> Ist die Obergrenze des Sitzes erreicht, steht der Wechsel an.</li>
            <li><strong>Kopfposition:</strong> Wie weit der Kopf nach oben reichen darf, legt der Hersteller fest.</li>
            <li><strong>Gurte:</strong> Lassen sich Schultergurte nicht mehr passend einstellen, ist der Sitz ausgereizt.</li>
            <li><strong>Nicht zu früh wechseln:</strong> Der nächstgrößere Sitz bietet nur dann guten Halt, wenn das Kind in dessen zugelassenen Bereich passt.</li>
          </ul>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Gebraucht kaufen?</h2>
          <p>
            Bei gebrauchten Sitzen lässt sich ein Unfall oder falsche Lagerung oft nicht erkennen. Wenn gebraucht, dann nur mit bekannter Vorgeschichte, vollständiger Anleitung und ohne sichtbare Schäden. Nach einem Unfall solltest du die Vorgaben des Herstellers zum Austausch befolgen.
          </p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Checkliste vor dem Kauf</h2>
          <ul>
            <li>Größe und Gewicht des Kindes messen</li>
            <li>Zulassung auf dem Etikett prüfen (UN R129 bei Neuware)</li>
            <li>Kompatibilität mit dem Auto klären</li>
            <li>Unabhängige Testergebnisse lesen</li>
            <li>Möglichst Probeeinbau vor Ort oder Rückgabebedingungen prüfen</li>
          </ul>
          <div className="alert alert-info small">
            💡 <strong>Sparfuchs-Tipp:</strong> Vergleiche das komplette Set: Sitz, Basis und Zubehör werden je nach Shop einzeln oder gebündelt angeboten. Zur weiteren Ausstattung passt der <a href="/blog/kinderwagen-kaufen-typ-guide/">Kinderwagen-Ratgeber</a>.
          </div>
          <p className="small text-muted">
            Hinweis: Dieser Beitrag ist eine allgemeine Orientierung, keine Rechts- oder Sicherheitsberatung. Verbindlich sind Gesetzestext, Herstelleranleitung und Fahrzeughandbuch.
          </p>
        </section>

        <div className="card p-4 text-center mb-5" style={{ background: "var(--pg-blue-light)", border: "none" }}>
          <h3 className="h5 fw-bold mb-2">Kindersitze im Preisvergleich</h3>
          <p className="text-muted small mb-3">Babyschalen, Kindersitze und Sitzerhöhungen vergleichen.</p>
          <a href="https://www.preisgucken.de/kategorie/kindersitze" className="btn btn-brand px-4" target="_blank" rel="noopener">Zum Preisvergleich →</a>
        </div>

        <div className="mt-5 pt-4 border-top">
          <a href="/blog/" className="text-muted text-decoration-none small">← Zurück zum Blog</a>
        </div>
      </article>
    </>
  );
}
