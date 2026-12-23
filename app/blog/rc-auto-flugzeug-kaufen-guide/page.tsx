import type { Metadata } from "next";
import BlogProducts from "@/components/BlogProducts";

export const metadata: Metadata = {
  title: "RC-Auto & RC-Flugzeug kaufen: Ratgeber",
  description: "RC-Auto, Flugzeug, Drohne oder Boot? Altersangabe, 2,4 GHz, Akku, Maßstab und Regeln fürs Fliegen, mit Preisbeispielen aus dem Vergleich.",
  keywords: ["rc auto kaufen", "ferngesteuertes auto kinder", "rc flugzeug anfänger", "2,4 ghz fernsteuerung", "rc boot kaufen"],
  openGraph: {
    title: "RC-Auto, Flugzeug oder Boot: Ferngesteuertes Spielzeug richtig wählen",
    description: "RC-Auto, Flugzeug, Drohne oder Boot? Altersangabe, 2,4 GHz, Akku, Maßstab und Regeln fürs Fliegen, mit Preisbeispielen aus dem Vergleich.",
    url: "https://www.preisgucken.com/blog/rc-auto-flugzeug-kaufen-guide/",
    type: "article",
    publishedTime: "2026-12-04",
    images: [{ url: "https://www.preisgucken.com/opengraph-image/", width: 1200, height: 630, alt: "RC-Auto, Flugzeug oder Boot: Ferngesteuertes Spielzeug richtig wählen" }],
  },
  alternates: { canonical: "https://www.preisgucken.com/blog/rc-auto-flugzeug-kaufen-guide/" },
  twitter: {
    card: "summary_large_image",
    title: "RC-Auto, Flugzeug oder Boot: Ferngesteuertes Spielzeug richtig wählen",
    description: "RC-Auto, Flugzeug, Drohne oder Boot? Altersangabe, 2,4 GHz, Akku, Maßstab und Regeln fürs Fliegen, mit Preisbeispielen aus dem Vergleich.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  image: "https://www.preisgucken.com/opengraph-image/",
  headline: "RC-Auto, Flugzeug oder Boot: Ferngesteuertes Spielzeug richtig wählen",
  datePublished: "2026-12-04",
  author: { "@type": "Organization", name: "Preisgucken" },
  publisher: {
    "@type": "Organization",
    name: "Preisgucken",
    url: "https://www.preisgucken.com",
    logo: { "@type": "ImageObject", url: "https://www.preisgucken.com/logo.png" },
  },
};

export default function RcKaufenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="container py-5" style={{ maxWidth: 820 }}>
        <nav className="mb-4 small text-muted">
          <a href="/" className="text-muted text-decoration-none">Startseite</a> › <a href="/blog/" className="text-muted text-decoration-none">Blog</a> › RC-Modelle kaufen
        </nav>

        <header className="mb-5">
          <span className="tag mb-3 d-inline-block">Familie & Kinder</span>
          <h1 className="brand-heading fw-bold display-6 mb-3">RC-Auto, Flugzeug oder Boot: Ferngesteuertes Spielzeug richtig wählen</h1>
          <p className="lead text-muted">Vom Mini-Flitzer fürs Wohnzimmer bis zum Crawler fürs Gelände: Ferngesteuerte Modelle gibt es in sehr verschiedenen Klassen. So findest du das Modell, das zu Alter, Einsatzort und Budget passt.</p>
          <div className="d-flex gap-3 small text-muted mt-3">
            <span>📅 4. Dezember 2026</span>
            <span>⏱ 6 Min. Lesezeit</span>
            <span>✍️ Preisgucken-Redaktion</span>
          </div>
        </header>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Welcher Typ passt zu wem?</h2>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark">
                <tr><th>Typ</th><th>Einsatzort</th><th>Darauf kommt es an</th></tr>
              </thead>
              <tbody>
                <tr><td>Mini-RC-Auto</td><td>Wohnung, glatter Boden</td><td>Einfache Steuerung, kurze Ladezeit</td></tr>
                <tr><td>Buggy, Monstertruck, Crawler</td><td>Garten, Gelände</td><td>Federung, Reifen, Ersatzteile</td></tr>
                <tr><td>Traktor und Baufahrzeug</td><td>Kinderzimmer, Sandkasten</td><td>Funktionen wie Frontlader oder Kipper</td></tr>
                <tr><td>Flugzeug und Drohne</td><td>Freie Flächen im Freien</td><td>Wind, Gewicht, Versicherung, Regeln</td></tr>
                <tr><td>Boot</td><td>Teich oder See, wo erlaubt</td><td>Reichweite, Bergung bei leerem Akku</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Preisbeispiele aus dem aktuellen Vergleich</h2>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark">
                <tr><th>Modell</th><th>Altersangabe im Titel</th><th>Preis ab ca.</th></tr>
              </thead>
              <tbody>
                <tr><td>VEDES Racer R/C Formel-1-Fahrzeug, 2,4 GHz</td><td>–</td><td>11,87 €</td></tr>
                <tr><td>Carrera 2,4 GHz Mario Kart Mini RC</td><td>–</td><td>18,10 €</td></tr>
                <tr><td>Amewi RC Traktor mit Frontlader</td><td>ab 6</td><td>33,21 €</td></tr>
                <tr><td>Amewi RC Drohne Sparrow</td><td>ab 8</td><td>33,47 €</td></tr>
                <tr><td>Jamara RC 2,4 GHz Cessna 182, Gyro, 2 Kanäle</td><td>–</td><td>37,82 €</td></tr>
                <tr><td>Amewi AM38 RC Flugzeug</td><td>ab 14</td><td>65,83 €</td></tr>
                <tr><td>Amewi Speedboot 7012 Mono, 2,4 GHz</td><td>–</td><td>66,11 €</td></tr>
                <tr><td>Amewi RC Crawler Mini-D90, 4WD, 1:16</td><td>–</td><td>96,50 €</td></tr>
                <tr><td>Amewi RC Monstertruck Crusher, LiPo-Akku</td><td>ab 14</td><td>285,35 €</td></tr>
              </tbody>
            </table>
          </div>
          <p className="small text-muted">
            Die Preise sind Beispiele aus dem Preisvergleich auf Preisgucken.de mit Stand 4. Dezember 2026. Preise und Verfügbarkeit ändern sich laufend, Versandkosten kommen je nach Shop hinzu. Ein Strich bedeutet, dass der Produkttitel keine Altersangabe nennt. Prüfe sie dann auf der Produktseite oder der Verpackung.
          </p>
        </section>

        <BlogProducts slug="rc-auto-flugzeug-kaufen-guide" />

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Sechs Kriterien vor dem Kauf</h2>
          <ol>
            <li><strong>Altersangabe:</strong> Sie richtet sich nach Sicherheit und Anforderungen. Modelle ab 14 sind in der Regel keine Kinderspielzeuge für Grundschulkinder.</li>
            <li><strong>Fernsteuerung:</strong> 2,4 GHz ist heute weit verbreitet. Mehrere Fahrzeuge können damit in der Regel nebeneinander fahren.</li>
            <li><strong>Betriebsbereit oder Bausatz:</strong> „RTR“ (Ready to Run) oder „RTF“ (Ready to Fly) bedeutet weitgehend fahr- oder flugfertig. Lies trotzdem nach, was im Karton liegt.</li>
            <li><strong>Akku und Ladegerät:</strong> Bei Angaben wie „ohne Akku“ brauchst du Zubehör zusätzlich. Ein zweiter Akku verlängert den Spielspaß.</li>
            <li><strong>Maßstab:</strong> 1:64 passt auf den Schreibtisch, 1:16 oder 1:8 braucht deutlich mehr Platz, meist draußen.</li>
            <li><strong>Ersatzteile:</strong> Räder, Propeller und Tragflächen gehen am ehesten kaputt. Gut, wenn es sie einzeln gibt.</li>
          </ol>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Fliegen: Versicherung und Registrierung</h2>
          <p>
            Flugmodelle zählen rechtlich zu den Luftfahrzeugen (<a href="https://www.gesetze-im-internet.de/luftvg/__1.html" target="_blank" rel="noopener">§ 1 LuftVG</a>), und für Halter eines Luftfahrzeugs schreibt <a href="https://www.gesetze-im-internet.de/luftvg/__43.html" target="_blank" rel="noopener">§ 43 LuftVG</a> eine Haftpflichtversicherung vor. Frage deshalb vor dem ersten Start bei deiner Versicherung nach, ob Flugmodelle und Drohnen eingeschlossen sind. Nicht jede private Haftpflicht deckt sie ab.
          </p>
          <p>
            Wer eine Drohne ab 250 g betreibt oder eine, die mit Kamera oder Sensor personenbezogene Daten erfassen kann, muss sich in der Regel <a href="https://verwaltung.bund.de/leistungsverzeichnis/DE/leistung/99080133019000" target="_blank" rel="noopener">beim Luftfahrt-Bundesamt registrieren</a>. Für Spielzeug gelten nach der <a href="https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32019R0947" target="_blank" rel="noopener">EU-Verordnung 2019/947</a> teilweise Ausnahmen. Dazu kommen Flugverbotszonen und Abstandsregeln. Dieser Abschnitt ist eine Orientierung und keine Rechtsberatung.
          </p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Pflege und häufige Probleme</h2>
          <p>
            Mit etwas Pflege hält ein Modell deutlich länger. Wenn etwas nicht funktioniert, hilft oft eine kurze Prüfung:
          </p>
          <ul>
            <li><strong>Keine Reaktion:</strong> Batterien der Fernsteuerung und Ladestand des Akkus prüfen, dann Sender und Empfänger nach Anleitung neu koppeln.</li>
            <li><strong>Zieht zur Seite:</strong> Viele Fernsteuerungen haben eine Trimmung, mit der sich die Lenkung nachstellen lässt.</li>
            <li><strong>Nach der Fahrt:</strong> Sand, Haare und Nässe von Achsen und Antrieb entfernen. Wasserfest ist ein Modell nur, wenn der Hersteller das angibt.</li>
            <li><strong>Längere Pause:</strong> Akku nach Herstellerangabe lagern, nicht leer und nicht in der Hitze.</li>
          </ul>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Sicherheit im Alltag</h2>
          <ul>
            <li><strong>Akkus beaufsichtigt laden:</strong> Besonders LiPo-Akkus nur mit passendem Ladegerät laden und beschädigte Akkus nicht weiterverwenden.</li>
            <li><strong>Propeller und Antrieb:</strong> Hände fernhalten, solange der Akku verbunden ist.</li>
            <li><strong>Ort wählen:</strong> Nicht auf öffentlichen Straßen fahren und nicht über Menschen fliegen.</li>
            <li><strong>Kleinteile:</strong> Für jüngere Kinder zählt die Altersangabe. Mehr dazu im <a href="/blog/spielzeug-kaufen-sicherheit-alter/">Spielzeug-Ratgeber</a>.</li>
          </ul>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Als Weihnachtsgeschenk</h2>
          <p>
            Wer ein RC-Modell verschenkt, sollte Akku oder Batterien gleich mitbestellen und das Rückgaberecht im Blick behalten. Ob eine Lieferung noch vor Heiligabend ankommt, nennt der jeweilige Händler. Weitere Ideen stehen im Ratgeber <a href="/blog/weihnachtsgeschenke-ideen-guide/">Weihnachtsgeschenke nach Budget</a>.
          </p>
          <div className="alert alert-info small">
            💡 <strong>Sparfuchs-Tipp:</strong> Vergleiche beim selben Modell, ob Akku und Ladegerät enthalten sind. Ein günstiger Preis ohne Zubehör kann am Ende teurer sein.
          </div>
        </section>

        <div className="card p-4 text-center mb-5" style={{ background: "var(--pg-blue-light)", border: "none" }}>
          <h3 className="h5 fw-bold mb-2">RC-Modelle im Preisvergleich</h3>
          <p className="text-muted small mb-3">Autos, Flugzeuge, Boote und Zubehör aus deutschen Online-Shops vergleichen.</p>
          <a href="https://www.preisgucken.de/kategorie/modellbau-rc" className="btn btn-brand px-4" target="_blank" rel="noopener">Zum Preisvergleich →</a>
        </div>

        <div className="mt-5 pt-4 border-top">
          <a href="/blog/" className="text-muted text-decoration-none small">← Zurück zum Blog</a>
        </div>
      </article>
    </>
  );
}
