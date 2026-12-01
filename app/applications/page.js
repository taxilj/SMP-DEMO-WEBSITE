import Link from "next/link";
import { products } from "../data/products";

export const metadata = {
  title: "Applications",
  description: "Use your corrugation, packaging, paper and board, or auto plant application to choose the right SMB Enterprise product conversation.",
};

const applications = [
  { number: "01", name: "Corrugated box manufacturing", product: products[0], description: "If you are joining fluted paper and liners in corrugated board work, begin with Corrugation Gum Powder." },
  { number: "02", name: "Paper pasting", product: products[1], description: "If your process involves pasting paper or board, begin with Pasting Gum Powder and share the materials you need to bond." },
  { number: "03", name: "Paper & board industry", product: products[2], description: "For paper and board applications that need strong and durable bonding, begin with Dextrin Gum Powder and share the end use." },
  { number: "04", name: "Auto plant application", product: products[3], description: "For auto plant work, begin with Auto Plant Gum Powder and share the process details so sales can confirm the suitable option." },
];

export default function ApplicationsPage() {
  return (
    <main id="main">
      <section className="page-hero page-hero-kraft"><div className="shell page-hero-grid"><div><p className="eyebrow"><span /> Applications guide</p><h1>Start with what you are making.</h1><p>These are buyer starting points, not claims about SMB’s clients. Use the closest application to make your first product question clearer.</p></div><div className="page-hero-index page-hero-index-dark"><span>FIELD NOTE / 01</span><strong>Application<br />first</strong></div></div></section>
      <section className="section shell application-list" aria-labelledby="application-title"><div className="section-topline"><p className="eyebrow"><span /> Four starting points</p><p className="muted-copy">When in doubt, use the enquiry form and choose “Help me choose”.</p></div><h2 className="sr-only" id="application-title">Applications</h2>{applications.map((item) => <article className="application-row" key={item.number}><div className="application-number">{item.number}</div><div><p className="card-label">Ask about {item.product.name}</p><h2>{item.name}</h2><p>{item.description}</p></div><Link className="text-link" href={`/products/${item.product.slug}`}>Open product guide <span aria-hidden="true">↗</span></Link></article>)}</section>
      <section className="section shell application-note"><div className="note-stamp">NO<br />ASSUMPTIONS</div><div><p className="eyebrow"><span /> What to include</p><h2>Paper or board. Process. Quantity. Delivery city.</h2><p>That small set of details gives sales a useful starting point without guessing at grades, pack sizes, stock, or delivery commitments.</p><Link className="button button-dark" href="/request-a-quote">Prepare an enquiry <span aria-hidden="true">↗</span></Link></div></section>
    </main>
  );
}
