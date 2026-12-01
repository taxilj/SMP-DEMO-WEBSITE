import Image from "next/image";
import Link from "next/link";
import ProductCard from "./components/product-card";
import { products } from "./data/products";
import { salesNumber } from "./business";

export const metadata = {
  title: "Gum powders for paper and packaging",
  description: "Meet SMB Enterprise, a manufacturer in Tundali, Mehsana, with gum powders for corrugation, packaging, paper and board, and auto plant applications.",
};

export default function HomePage() {
  return (
    <main id="main">
      <section className="home-hero">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Manufacturer / Tundali, Mehsana</p>
            <h1>Strong bond. Stronger business.<em>Talk to SMB sales.</em></h1>
            <p className="hero-lede">We manufacture premium gum powders for corrugation, packaging, paper and board, and auto plant applications in Mehsana. Choose a product, share your quantity and city, and ask for a quote.</p>
            <div className="hero-actions">
              <Link className="button button-dark" href="/request-a-quote">Request a quote <span aria-hidden="true">↗</span></Link>
              <Link className="button button-text" href="/products">See the product range</Link>
            </div>
            <div className="hero-facts">
              <div><span>01</span><strong>4 products</strong></div>
              <div><span>02</span><strong>Direct sales</strong></div>
              <div><span>03</span><strong>Tundali, Mehsana</strong></div>
            </div>
            <p className="hero-simple-note"><strong>How it works:</strong> choose a product → share quantity + city → sales confirms the next step.</p>
          </div>
          <figure className="hero-figure">
            <Image src="/assets/corrugated-kraft.webp" alt="Illustrative close-up of stacked corrugated kraft board" width={1200} height={900} priority sizes="(max-width: 760px) 100vw, 50vw" />
            <figcaption><span>Material study 01</span><strong>Corrugated kraft board</strong><small>Illustrative imagery</small></figcaption>
          </figure>
        </div>
      </section>

      <section className="section shell intro-section" aria-labelledby="range-title">
        <div className="section-marker">The range</div>
        <div>
          <h2 id="range-title">Choose a product. Share your requirement. Get a clear reply.</h2>
          <p className="section-lede">Use the catalogue as a starting point. SMB sales can confirm grade, pack size, sample, price, stock, and delivery.</p>
          <Link className="text-link" href="/applications">Find your starting point <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="section shell product-section" aria-labelledby="products-title">
        <div className="section-topline"><p className="eyebrow"><span /> Product catalogue</p><Link className="text-link" href="/products">View all products <span aria-hidden="true">↗</span></Link></div>
        <div className="product-grid">
          {products.map((product, index) => <ProductCard key={product.slug} product={product} index={index} featured={index === 0} />)}
        </div>
      </section>

      <section className="home-quote-band">
        <div className="shell quote-band-inner">
          <div><p className="eyebrow eyebrow-light"><span /> Simple enquiry</p><h2>Tell us what you make, how much you need, and where to deliver.</h2></div>
          <div className="quote-band-action"><p>Prefer a quick call?</p><a href={salesNumber.href}>{salesNumber.label}</a><Link className="button button-kraft" href="/request-a-quote">Prepare an enquiry</Link></div>
        </div>
      </section>

      <section className="section shell location-section" aria-labelledby="location-title">
        <div className="location-copy"><p className="eyebrow"><span /> Find SMB Enterprise</p><h2 id="location-title">A manufacturing address in Mehsana.</h2><p>SMB Enterprise is located at Someshwar Industrial Park, Tundali, Mehsana, Gujarat. Use the contact page for phone, email, and Maps details.</p><Link className="text-link" href="/contact">Contact the sales desk <span aria-hidden="true">↗</span></Link></div>
        <div className="location-mark"><span>SMB</span><strong>MEHSANA<br />GUJARAT</strong><small>TUNDALI / INDIA</small></div>
      </section>
    </main>
  );
}
