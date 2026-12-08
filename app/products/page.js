import Link from "next/link";
import ProductCard from "../components/product-card";
import { products } from "../data/products";

export const metadata = {
  title: "Products",
  description: "Browse SMB Enterprise’s four gum powder products for corrugation, packaging, paper and board, and auto plant applications.",
};

export default function ProductsPage() {
  return (
    <main id="main">
      <section className="page-hero page-hero-navy">
        <div className="shell page-hero-grid">
          <div><p className="eyebrow eyebrow-light"><span /> Product catalogue</p><h1>Our 4 products.</h1><p>Choose the product closest to your work. Then share your quantity and city so sales can guide you. Packing is available in 25 kg, 30 kg, 50 kg, or as required.</p><div className="catalogue-actions"><Link className="button button-kraft" href="/catalogue">View brochure <span aria-hidden="true">↗</span></Link></div></div>
          <div className="page-hero-index"><span>SMB / 03</span><strong>Product<br />range</strong></div>
        </div>
      </section>
      <section className="section shell" aria-labelledby="catalogue-title">
        <div className="section-topline"><p className="eyebrow"><span /> Catalogue</p><p className="muted-copy">The information below is a starting point, not a specification sheet.</p></div>
        <h2 className="sr-only" id="catalogue-title">SMB Enterprise product catalogue</h2>
        <div className="product-grid product-grid-large">{products.map((product, index) => <ProductCard key={product.slug} product={product} index={index} featured={index === 0} />)}</div>
      </section>
      <section className="section shell slim-cta"><div><p className="eyebrow"><span /> Need a starting point?</p><h2>Tell sales what you are making.</h2></div><Link className="button button-dark" href="/request-a-quote">Request a quote <span aria-hidden="true">↗</span></Link></section>
    </main>
  );
}
