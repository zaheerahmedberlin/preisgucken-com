import type { Metadata } from "next";
import BlogProducts from "@/components/BlogProducts";

export const metadata: Metadata = {
  title: "Kurzhanteln kaufen: Gewicht, Material, Sets",
  description: "Welches Gewicht für den Start, Gusseisen oder Vinyl, feste oder verstellbare Hanteln? Kaufhilfe mit Preis pro Kilo und Beispielen.",
  keywords: ["kurzhanteln kaufen", "kurzhanteln anfänger gewicht", "kurzhanteln verstellbar", "hantelset kaufen", "kurzhanteln gusseisen", "hanteln für zuhause"],
  openGraph: {
    title: "Kurzhanteln kaufen: Gewicht, Material und Sets im Vergleich",
    description: "Gewicht, Material und Sets: der Kurzhantel-Guide mit Preis pro Kilogramm.",
    url: "https://www.preisgucken.com/blog/kurzhanteln-kaufen-gewicht-material-guide/",
    type: "article",
    publishedTime: "2026-12-21",
    images: [{ url: "https://www.preisgucken.com/opengraph-image/", width: 1200, height: 630, alt: "Kurzhanteln kaufen" }],
  },
  alternates: { canonical: "https://www.preisgucken.com/blog/kurzhanteln-kaufen-gewicht-material-guide/" },
  twitter: {
    card: "summary_large_image",
    title: "Kurzhanteln kaufen: Gewicht, Material und Sets im Vergleich",
    description: "Gewicht, Material und Sets: der Kurzhantel-Guide mit Preis pro Kilogramm.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  image: "https://www.preisgucken.com/opengraph-image/",
  headline: "Kurzhanteln kaufen: Gewicht, Material und Sets im Vergleich",
  datePublished: "2026-12-21",
  author: { "@type": "Organization", name: "Preisgucken" },
  publisher: {
    "@type": "Organization",
    name: "Preisgucken",
    url: "https://www.preisgucken.com",
    logo: { "@type": "ImageObject", url: "https://www.preisgucken.com/logo.png" },
  },
};

export default function KurzhantelnKaufenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="container py-5" style={{ maxWidth: 820 }}>
        <nav className="mb-4 small text-muted">
          <a href="/" className="text-muted text-decoration-none">Startseite</a> › <a href="/blog/" className="text-muted text-decoration-none">Blog</a> › Kurzhanteln kaufen
        </nav>

        <header className="mb-5">
          <span className="tag mb-3 d-inline-block">Sport & Fitness</span>
          <h1 className="brand-heading fw-bold display-6 mb-3">Kurzhanteln kaufen: Gewicht, Material und Sets im Vergleich</h1>
          <p className="lead text-muted">
            Zum Jahresanfang starten viele mit Krafttraining zu Hause. Bei Kurzhanteln entscheiden Gewicht, Material und Set-Art über Preis und Spaß am Training. Hier siehst du, worauf du achten solltest und wie du Angebote fair vergleichst.
          </p>
          <div className="d-flex gap-3 small text-muted mt-3">
            <span>📅 21. Dezember 2026</span>
            <span>⏱ 7 Min. Lesezeit</span>
            <span>✍️ Preisgucken-Redaktion</span>
          </div>
        </header>

        <div className="alert alert-warning small mb-5">
          🏋️ <strong>Hinweis:</strong> Das ist eine Kaufhilfe, keine Trainings- oder Gesundheitsberatung. Wenn du gesundheitliche Fragen hast, sprich vor dem Start mit deiner Ärztin oder deinem Arzt.
        </div>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Wie viel Gewicht für den Start?</h2>
          <p>Gängige Ratgeber empfehlen Anfängern je nach Übung etwa 2 bis 4 Kilogramm pro Hantel. Die Empfehlungen gehen auseinander, einzelne Quellen beginnen schon bei einem Kilogramm, andere nennen für Fortgeschrittene 5 bis 8 Kilogramm. Entscheidend ist, dass du saubere Technik ausführen kannst.</p>
          <p>Ein Set mit mehreren Gewichtsstufen ist deshalb sinnvoll: So kannst du dich steigern, ohne neue Hanteln zu kaufen. Rechne damit, dass du Armübungen und Beinübungen mit unterschiedlichen Gewichten ausführst.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Gusseisen, Vinyl oder Neopren?</h2>
          <p>Kurzhanteln bestehen meist aus Gusseisen, Gummi oder Kunststoff. Ein Überzug aus Neopren oder Vinyl schont laut FITBOOK den Boden beim Absetzen und liegt angenehmer in der Hand. Sechseckige Köpfe verhindern, dass die Hantel wegrollt.</p>
          <ul>
            <li><strong>Gusseisen mit Gummiüberzug:</strong> robust, bodenschonend, oft sechseckig.</li>
            <li><strong>Neopren oder Vinyl:</strong> angenehm im Griff, gängig für leichte Gewichte.</li>
            <li><strong>Gerändelter Griff:</strong> bessere Haftung, aber etwas rauer in der Hand.</li>
          </ul>
        </section>

        <BlogProducts slug="kurzhanteln-kaufen-gewicht-material-guide" />

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Feste oder verstellbare Hanteln?</h2>
          <p>Feste Paare sind einfach, stabil und sofort einsatzbereit. Verstellbare Sets mit Hantelscheiben sparen Platz und sind flexibel, benötigen aber Zeit zum Umbauen und einen sicheren Verschluss. Bei Schraubsystemen musst du die Verschlüsse regelmäßig auf festen Sitz prüfen.</p>
          <p>Wer klein anfängt und die Bewegungen kennenlernen will, startet oft mit einem festen Paar. Wer langfristig steigern möchte, profitiert von einem verstellbaren Set.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Preis pro Kilogramm: der faire Vergleich</h2>
          <p>Ein Hantelset wirkt oft günstig, ist aber pro Kilogramm sehr unterschiedlich teuer. Mit dem Preis pro Kilo vergleichst du Angebote direkt (Stand 21. Dezember 2026, Preise ändern sich):</p>
          <div className="table-responsive">
            <table className="table table-bordered small">
              <thead className="table-dark"><tr><th>Produkt</th><th>Gewicht gesamt</th><th>Preis</th><th>Preis pro kg</th></tr></thead>
              <tbody>
                <tr><td>SPORTNOW Kurzhanteln 2 × 3 kg</td><td>6 kg</td><td>25,90 €</td><td>4,32 €</td></tr>
                <tr><td>HOMCOM Hexagon Kurzhanteln 2 × 5 kg, Gusseisen mit Gummi</td><td>10 kg</td><td>28,90 €</td><td>2,89 €</td></tr>
                <tr><td>HOMCOM Hexagon Kurzhanteln 2 × 6 kg, Gusseisen mit Gummi</td><td>12 kg</td><td>33,90 €</td><td>2,83 €</td></tr>
                <tr><td>Bench Zement Hantelset 10 kg</td><td>10 kg</td><td>29,99 €</td><td>3,00 €</td></tr>
              </tbody>
            </table>
          </div>
          <p className="small text-muted">Im Beispiel sinkt der Preis pro Kilo mit dem Gewicht der Paare. Wer weiß, dass er sich steigert, kann mit dem schwereren Paar sparen. Ein Hantelständer ab rund 24 € schützt Boden und Hanteln.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Checkliste vor dem Kauf</h2>
          <ol>
            <li><strong>Startgewicht wählen:</strong> eher leichter beginnen und sauber trainieren.</li>
            <li><strong>Material prüfen:</strong> Gummi- oder Vinylüberzug für empfindliche Böden.</li>
            <li><strong>Form beachten:</strong> sechseckige Köpfe rollen nicht weg.</li>
            <li><strong>Set-Art entscheiden:</strong> festes Paar oder verstellbar?</li>
            <li><strong>Preis pro Kilo vergleichen:</strong> nicht nur den Setpreis.</li>
          </ol>
          <div className="alert alert-info small">💡 <strong>Sparfuchs-Tipp:</strong> Kaufe lieber zwei gut abgestufte Paare als ein sehr schweres. So trainierst du Arme und Beine mit passenden Gewichten.</div>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h5 mb-2">Quellen</h2>
          <ul className="small">
            <li><a href="https://www.t-online.de/ratgeber/id_84884522/kurzhanteln-fuenf-gute-und-guenstige-sets-im-vergleich.html" target="_blank" rel="noopener noreferrer">t-online: Kurzhanteln im Vergleich</a></li>
            <li><a href="https://www.fitbook.de/fitness/besten-kurzhantel-sets-fuer-zu-hause-vergleich" target="_blank" rel="noopener noreferrer">FITBOOK: Kurzhantel-Sets für zu Hause</a></li>
            <li><a href="https://www.vergleich.org/hantelset/" target="_blank" rel="noopener noreferrer">vergleich.org: Hantelset</a></li>
          </ul>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h4 mb-3">Platz, Boden und Aufbewahrung</h2>
          <p>Hanteln wiegen schnell mehr, als man denkt. Ein Ständer hält sie griffbereit und schützt Boden und Gelenke beim Aufnehmen. Im Vergleich gibt es Hantelständer für mehrere Paare ab etwa 24 €. Lege eine rutschfeste Unterlage unter die Hanteln, wenn du auf empfindlichem Boden trainierst, und hebe sie immer mit geradem Rücken aus den Beinen.</p>
          <p>Bei verstellbaren Sets gehört zur Aufbewahrung auch ein fester Platz für die Hantelscheiben und Verschlüsse. Fehlende Teile sind der häufigste Grund, warum ein Set unbrauchbar wird.</p>
        </section>

        <section className="mb-5">
          <h2 className="fw-bold h5 mb-2">Weiterlesen</h2>
          <ul className="small">
            <li><a href="/blog/heimtrainer-kaufen-fitnessbike-ergometer-rudergeraet-guide/">Heimtrainer kaufen: Bike, Ergometer, Rudergerät</a></li>
            <li><a href="/blog/walking-pad-kaufen-under-desk-treadmill/">Walking Pad kaufen: Der Under-Desk-Treadmill-Guide</a></li>
            <li><a href="/blog/smartwatch-kaufen-apple-watch-fitnesstracker-guide/">Smartwatch kaufen: Apple Watch oder Tracker?</a></li>
            <li><a href="/blog/fussballschuhe-kaufen-bodenbelag-guide/">Fußballschuhe kaufen: welche Sohle für welchen Boden?</a></li>
          </ul>
        </section>

        <div className="card p-4 text-center mb-5" style={{ background: "var(--pg-blue-light)", border: "none" }}>
          <h3 className="h5 fw-bold mb-2">Hanteln im Preisvergleich</h3>
          <p className="text-muted small mb-3">
            Kurzhanteln, Hantelsets und Ständer: aktuelle Preise auf Preisgucken.de vergleichen.
          </p>
          <a href="https://www.preisgucken.de/kategorie/fitness-krafttraining" className="btn btn-brand px-4" target="_blank" rel="noopener">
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
