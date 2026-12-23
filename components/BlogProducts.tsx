// "<Keyword> auf preisgucken.de": a few real products inside a blog post, read
// from preisgucken.de's search. Server component, so visitors get finished
// HTML; the data is refreshed in the background at most once a day. If the
// search fails or finds fewer than two good matches, nothing is rendered.
import { BLOG_PRODUCTS } from "@/lib/blogProducts";

const API = process.env.PRODUCTS_API_URL ?? "https://www.preisgucken.de";
const SITE = "https://www.preisgucken.de";
const MIN_ITEMS = 2;
const MAX_ITEMS = 4;

type Product = { id: number; title: string; price: number | string; image: string | null; vendor: string };

const SIZE = /(?<![\p{L}\p{N}])((größe|gr\.?)\s*[\p{L}\p{N}]+|xxs|xs|s|m|l|xl|xxl|\d{2})(?![\p{L}\p{N}])/gu;
const words = (title: string) => new Set(title.toLowerCase().replace(SIZE, " ").match(/\p{L}{3,}/gu) ?? []);

// Two listings that share most of their words are usually one product in another size or colour.
function alike(a: Set<string>, b: Set<string>) {
  const shared = [...a].filter((w) => b.has(w)).length;
  return shared >= 0.75 * Math.max(1, Math.min(a.size, b.size));
}

// The affiliate network answers a dead shop image with a redirect to its
// "No image available" graphic, so anything that redirects is skipped.
async function imageWorks(url: string) {
  try {
    const res = await fetch(url, { method: "HEAD", redirect: "manual", next: { revalidate: 86400 }, signal: AbortSignal.timeout(5000) });
    return res.status < 300;
  } catch {
    return true;
  }
}

async function loadProducts(slug: string): Promise<Product[]> {
  const cfg = BLOG_PRODUCTS[slug];
  if (!cfg) return [];
  const params = new URLSearchParams({ q: cfg.q, limit: "40", minPrice: String(cfg.min) });
  if (cfg.category) params.set("category", cfg.category);
  if (cfg.max) params.set("maxPrice", String(cfg.max));
  try {
    const res = await fetch(`${API}/api/products?${params}`, {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) return [];
    const data: { products?: Product[] } = await res.json();
    const must = new RegExp(cfg.must, "i");
    const not = cfg.not ? new RegExp(cfg.not, "i") : null;
    // Marketplace listings (Voghion) have machine-translated titles, so they are left out.
    const matches = (data.products ?? []).filter(
      (p) => must.test(p.title) && !not?.test(p.title) && !p.vendor?.startsWith("Voghion") && p.image?.startsWith("https"),
    );
    const picked: Product[] = [];
    const seen: Set<string>[] = [];
    const perShop = new Map<string, number>();
    // First pass: at most two per shop. Second pass fills up if one shop dominates.
    for (const cap of [2, MAX_ITEMS]) {
      for (const p of matches) {
        const w = words(p.title);
        if (picked.length === MAX_ITEMS || picked.includes(p) || (perShop.get(p.vendor) ?? 0) >= cap) continue;
        if (seen.some((o) => alike(w, o))) continue;
        if (!(await imageWorks(p.image!))) continue;
        picked.push(p);
        seen.push(w);
        perShop.set(p.vendor, (perShop.get(p.vendor) ?? 0) + 1);
      }
    }
    return picked;
  } catch {
    return [];
  }
}

const euro = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });

export default async function BlogProducts({ slug }: { slug: string }) {
  const products = await loadProducts(slug);
  if (products.length < MIN_ITEMS) return null;
  const tag = `utm_source=preisgucken.com&utm_medium=blog-box&utm_campaign=${slug}`;
  const today = new Date().toLocaleDateString("de-DE", { timeZone: "Europe/Berlin" });

  return (
    <aside className="card p-3 p-md-4 mb-5" style={{ border: "1px solid var(--pg-blue-light)" }} aria-label="Anzeige: Produkte auf preisgucken.de">
      <p className="small text-muted text-uppercase mb-1">Anzeige</p>
      <h2 className="h5 fw-bold mb-3">{BLOG_PRODUCTS[slug].label} auf preisgucken.de</h2>
      <div className="row g-3">
        {products.map((p) => (
          <div className="col-6 col-md-3" key={p.id}>
            <a href={`${SITE}/produkt/${p.id}?${tag}`} className="d-flex flex-column h-100 text-decoration-none text-reset" target="_blank" rel="noopener">
              {/* eslint-disable-next-line @next/next/no-img-element -- shop images come from many hosts */}
              <img src={p.image!} alt={p.title} width={160} height={160} loading="lazy" decoding="async" className="mx-auto mb-2" style={{ objectFit: "contain", maxWidth: "100%" }} />
              <span className="small mb-1" style={{ display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{p.title}</span>
              <span className="fw-bold mt-auto">{euro.format(Number(p.price))}</span>
              <span className="small text-muted">{p.vendor}</span>
            </a>
          </div>
        ))}
      </div>
      <p className="small text-muted mt-3 mb-0">
        Preise vom {today}, inkl. MwSt., ggf. zzgl. Versand; beim Händler können sie inzwischen abweichen. Bei einem Kauf über
        Händler-Links erhalten wir ggf. eine Provision.
      </p>
    </aside>
  );
}
