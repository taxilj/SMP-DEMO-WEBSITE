import Link from "next/link";
import ProductCard from "../components/product-card";
import { products } from "../data/products";

export const metadata = {
  title: "Products",
  description: "Browse SMB Enterprise’s corrugation gum powder, pasting gum powder, and Dextgin catalogue.",
};

export default function ProductsPage() {
  return (
    <main id="main">
      <section className="page-hero page-hero-navy">
        <div className="shell page-hero-grid">
          <div><p className="eyebrow eyebrow-light"><span /> Product catalogue</p><h1>Three names to take into a sales conversation.</h1><p>Choose the closest application, then use the detail page to prepare the questions that matter to your process.</p></div>
          <div className="page-hero-index"><span>SMB / 03</span><strong>Product<br />range</strong></div>
        </div>
      </section>
      <section className="section shell" aria-labelledby="catalogue-title">
        <div className="section-topline"><p className="eyebrow"><span /> Catalogue</p><p className="muted-copy">The information below is a starting point, not a specification sheet.</p></div>
        <h2 className="sr-only" id="catalogue-title">SMB Enterprise product catalogue</h2>
        <div className="product-grid product-grid-large">{products.map((product, index) => <ProductCard key={product.slug} product={product} featured={index === 0} />)}</div>
      </section>
      <section className="section shell slim-cta"><div><p className="eyebrow"><span /> Need a starting point?</p><h2>Tell sales what you are making.</h2></div><Link className="button button-dark" href="/request-a-quote">Request a quote <span aria-hidden="true">↗</span></Link></section>
    </main>
  );
}
