import type { Metadata } from "next";
import BlogProducts from "@/components/BlogProducts";

export const metadata: Metadata = {
  title: "MacBook kaufen: Air, Pro oder Neo?",
  description: "MacBook Air, Pro oder Neo? Linien, Chips, Arbeitsspeicher und SSD erklärt, dazu aktuelle Preisbeispiele, Zubehör und Tipps zum Gebrauchtkauf.",
  keywords: ["macbook kaufen", "macbook air oder pro", "macbook neo", "macbook preisvergleich", "macbook ram ssd"],
  openGraph: {
    title: "MacBook kaufen: Air, Pro oder Neo? Modelle, Konfiguration und Preise im Vergleich",
    description: "MacBook Air, Pro oder Neo? Linien, Chips, Arbeitsspeicher und SSD erklärt, dazu aktuelle Preisbeispiele, Zubehör und Tipps zum Gebrauchtkauf.",
    url: "https://www.preisgucken.com/blog/macbook-kaufen-air-pro-neo-guide/",
    type: "article",
    publishedTime: "2026-12-15",
    images: [{ url: "https://www.preisgucken.com/opengraph-image/", width: 1200, height: 630, alt: "MacBook kaufen: Air, Pro oder Neo? Modelle, Konfiguration und Preise im Vergleich" }],
  },
  alternates: { canonical: "https://www.preisgucken.com/blog/macbook-kaufen-air-pro-neo-guide/" },
  twitter: {
    card: "summary_large_image",
    title: "MacBook kaufen: Air, Pro oder Neo? Modelle, Konfiguration und Preise im Vergleich",
    description: "MacBook Air, Pro oder Neo? Linien, Chips, Arbeitsspeicher und SSD erklärt, dazu aktuelle Preisbeispiele, Zubehör und Tipps zum Gebrauchtkauf.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  image: "https://www.preisgucken.com/opengraph-image/",
  headline: "MacBook kaufen: Air, Pro oder Neo? Modelle, Konfiguration und Preise im Vergleich",
  datePublished: "2026-12-15",
  author: { "@type": "Organization", name: "Preisgucken" },
  publisher: {
    "@type": "Organization",
    name: "Preisgucken",
    url: "https://www.preisgucken.com",
    logo: { "@type": "ImageObject", url: "https://www.preisgucken.com/logo.png" },
  },
};

export default function MacbookKaufenAirProNeoGuidePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="container py-5" style={{ maxWidth: 820 }}>
        <nav className="mb-4 small text-muted">
          <a href="/" className="text-muted text-decoration-none">Startseite</a> › <a href="/blog/" className="text-muted text-decoration-none">Blog</a> › MacBook kaufen
        </nav>

        <header className="mb-5">
          <span className="tag mb-3 d-inline-block">Elektronik & Technik</span>
          <h1 className="brand-heading fw-bold display-6 mb-3">MacBook kaufen: Air, Pro oder Neo? Modelle, Konfiguration und Preise im Vergleich</h1>
          <p className="lead text-muted">Air, Pro oder das günstige Neo? Dieser Ratgeber hilft dir bei der Wahl der Linie, zeigt, wo sich die Konfiguration auf den Preis auswirkt, und liefert Preisbeispiele aus dem Vergleich.</p>
          <div className="d-flex gap-3 small text-muted mt-3">
            <span>📅 15. Dezember 2026</span>
            <span>⏱ 8 Min. Lesezeit</span>
            <span>✍️ Preisgucken-Redaktion</span>
          </div>
        </header>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Die MacBook-Familie im Überblick</h2>
          <p>
            Apple verkauft MacBooks in mehreren Linien. Die folgende Tabelle zeigt, was im Preisvergleich aktuell zu sehen ist und womit du je Linie rechnen kannst. Die Preise sind „ab“-Werte: Je nach Chip, Arbeitsspeicher und SSD liegt dieselbe Linie deutlich höher.
          </p>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark">
                <tr><th>Linie</th><th>Typische Wahl, wenn …</th><th>Preis ab ca.</th></tr>
              </thead>
              <tbody>
                <tr><td>MacBook Neo 13 Zoll</td><td>du das günstigste MacBook im Vergleich suchst</td><td>781,79 €</td></tr>
                <tr><td>MacBook Air 13 Zoll (M5)</td><td>du ein leichtes Gerät für Alltag, Studium und Büro willst</td><td>1.239,00 €</td></tr>
                <tr><td>MacBook Air 15 Zoll (M5)</td><td>du dieselbe Linie mit größerem Bildschirm möchtest</td><td>1.505,00 €</td></tr>
                <tr><td>MacBook Pro 14 Zoll (M5)</td><td>du dauerhaft mehr Leistung brauchst, etwa für Video oder Entwicklung</td><td>1.945,00 €</td></tr>
                <tr><td>MacBook Pro 14 Zoll (M5 Pro)</td><td>du viele Programme parallel nutzt oder große Projekte bearbeitest</td><td>2.567,00 €</td></tr>
                <tr><td>MacBook Pro 16 Zoll (M5 Pro / M5 Max)</td><td>du ein großes Display und die höchste Leistung willst</td><td>3.065,00 €</td></tr>
              </tbody>
            </table>
          </div>
          <p className="small text-muted">
            Stand 15. Dezember 2026, Beispiele aus dem Preisvergleich auf Preisgucken.de (u. a. 0815 DE, shifter DE). Die Zuordnung „typische Wahl“ ist eine Orientierung, keine Herstellerangabe; maßgeblich sind die Angaben auf der jeweiligen Produktseite.
          </p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Air oder Pro? So entscheidest du</h2>
          <p>
            Die Faustregel: Für Surfen, Office, Videokonferenzen und Studium reicht in der Regel ein Air. Zum Pro greifst du, wenn du regelmäßig Videos schneidest, große Fotobibliotheken bearbeitest, Software entwickelst oder lange unter hoher Last arbeitest. Die Zusätze „Pro“ und „Max“ beim Chip stehen für zusätzliche Leistung und steigen im Preis deutlich: Im Vergleich liegt ein 14-Zoll-Pro mit M5 Max bei über 4.200 €, ein 16-Zoll-Pro mit M5 Max teils über 5.500 €.
          </p>
          <ul>
            <li><strong>Display-Größe:</strong> 13 Zoll ist leicht, 15 Zoll im Air bietet mehr Platz, 14 und 16 Zoll gibt es beim Pro.</li>
            <li><strong>Gewicht und Mitnahme:</strong> Wer täglich pendelt, spürt jedes hundert Gramm.</li>
            <li><strong>Anschlüsse:</strong> Prüfe im Datenblatt, welche Ports vorhanden sind, und plane bei Bedarf einen Adapter ein.</li>
          </ul>
        </section>

        <BlogProducts slug="macbook-kaufen-air-pro-neo-guide" />

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Konfiguration: Hier entscheidet sich der Preis</h2>
          <p>
            Bei aktuellen MacBooks sind Arbeitsspeicher und SSD in der Regel fest verbaut und lassen sich später nicht nachrüsten. Wähle sie deshalb beim Kauf so, dass sie auch in einigen Jahren noch reichen. Teurer wird es durch:
          </p>
          <ul>
            <li><strong>Arbeitsspeicher:</strong> Mehr RAM ist bei vielen Programmen und Browser-Tabs spürbar, kostet aber Aufpreis.</li>
            <li><strong>SSD-Größe:</strong> Fotos, Videos und Projekte brauchen Platz. Externe Laufwerke helfen, siehe <a href="/blog/ssd-festplatte-usb-stick-kaufen-ratgeber/">SSD-Ratgeber</a>.</li>
            <li><strong>Chip-Variante:</strong> Innerhalb einer Linie gibt es Chips mit unterschiedlich vielen Kernen.</li>
            <li><strong>Tastaturlayout:</strong> Manche Angebote haben ein englisches oder internationales Layout und sind dadurch günstiger.</li>
          </ul>
          <p>
            Ein Beispiel aus dem Vergleich: Zwei Angebote für ein MacBook Air 13 Zoll mit M5, 16 GB und 512 GB liegen bei 1.259,00 € und 1.428,81 €. Unter anderem Layout und Chip-Variante können sich unterscheiden, deshalb lohnt der genaue Blick auf Titel und Datenblatt.
          </p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Mac mini und iMac als Alternative</h2>
          <p>
            Wenn du das Gerät nicht mitnehmen musst, sind Desktop-Modelle eine Überlegung wert. Der Mac mini startet im Vergleich bei etwa 932 €, der iMac mit 24 Zoll bei etwa 1.594 €. Für den Mac mini brauchst du zusätzlich Bildschirm, Tastatur und Maus; zur Bildschirmwahl hilft der <a href="/blog/monitor-oder-beamer-kaufratgeber/">Monitor-Ratgeber</a>.
          </p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Zubehör für das MacBook</h2>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark">
                <tr><th>Produkt</th><th>Nutzen</th><th>Preis ab ca.</th></tr>
              </thead>
              <tbody>
                <tr><td>LAUT Huex Hartschalencase für MacBook Air 13 Zoll</td><td>Schutz vor Kratzern</td><td>30,80 €</td></tr>
                <tr><td>Kensington MagPro Elite Blickschutzfilter für MacBook Air 13 Zoll</td><td>Sichtschutz in Zug und Café</td><td>79,90 €</td></tr>
                <tr><td>Satechi USB-C Multiport Adapter (8 in 1)</td><td>zusätzliche Anschlüsse</td><td>84,89 €</td></tr>
              </tbody>
            </table>
          </div>
          <p className="small text-muted">
            Preise aus dem Preisvergleich auf Preisgucken.de, Stand 15. Dezember 2026. Prüfe bei Hüllen und Filtern immer Modell und Baujahr: Ein Zubehörteil für einen älteren Air passt nicht zwangsläufig auf das aktuelle Modell. Mehr dazu in unserem Ratgeber <a href="/blog/kabel-und-adapter-kaufen-ratgeber/">Kabel und Adapter</a>.
          </p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Neu, Vorjahresmodell oder gebraucht?</h2>
          <p>
            Ältere Modelle sind oft günstiger und für den Alltag meist ausreichend. Bei gebrauchten Geräten gilt: Frage nach Zustand, Akku, Zubehör und Garantie, und achte darauf, dass das Gerät von der Apple-ID des Vorbesitzers abgemeldet ist, sonst bleibt es gesperrt. Gebrauchte und aufbereitete Angebote findest du unter <a href="https://www.preisgucken.de/kategorie/b-ware-gebrauchte-geraete" target="_blank" rel="noopener">B-Ware &amp; Gebrauchte Geräte</a>, sie tragen ein „Gebraucht“-Banner. Eine allgemeine Einführung gibt der <a href="/blog/laptop-kaufen-prozessor-ram-akku-guide/">Laptop-Ratgeber</a>.
          </p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Checkliste vor dem Kauf</h2>
          <ul>
            <li>Linie, Bildschirmgröße und Chip an deinen Einsatz anpassen</li>
            <li>Arbeitsspeicher und SSD großzügig wählen, da nicht nachrüstbar</li>
            <li>Tastaturlayout prüfen</li>
            <li>Gleiche Konfiguration in mehreren Shops vergleichen</li>
            <li>Rückgabe, Garantie und Versandkosten beachten</li>
          </ul>
          <div className="alert alert-info small">
            💡 <strong>Sparfuchs-Tipp:</strong> Setze lieber auf eine Linie kleiner, aber mit mehr Arbeitsspeicher und SSD, statt am Speicher zu sparen. Das lässt sich später nicht korrigieren.
          </div>
          <p className="small text-muted">
            Hinweis: Dieser Beitrag ist eine allgemeine Orientierung. Technische Daten und Verfügbarkeit nennt der jeweilige Shop, Apple und die Händler sind verbindlich.
          </p>
        </section>


        <div className="card p-4 text-center mb-5" style={{ background: "var(--pg-blue-light)", border: "none" }}>
          <h3 className="h5 fw-bold mb-2">MacBooks im Preisvergleich</h3>
          <p className="text-muted small mb-3">MacBook Air, Pro und Neo verschiedener Shops vergleichen.</p>
          <a href="https://www.preisgucken.de/kategorie/laptops" className="btn btn-brand px-4" target="_blank" rel="noopener">Zum Preisvergleich →</a>
        </div>

        <div className="mt-5 pt-4 border-top">
          <a href="/blog/" className="text-muted text-decoration-none small">← Zurück zum Blog</a>
        </div>
      </article>
    </>
  );
}
