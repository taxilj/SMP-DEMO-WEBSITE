import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

export function generateStaticParams() {
  return [...products.map((product) => ({ slug: product.slug })), { slug: "dextgin" }];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return { title: product.name, description: `${product.name} for ${product.application.toLowerCase()} enquiries. Prepare a product-specific enquiry for SMB Enterprise sales.` };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <main id="main">
      <section className="detail-hero">
        <div className="shell detail-hero-grid">
          <div className="detail-copy"><Link className="back-link" href="/products">← All products</Link><p className="eyebrow"><span /> {product.application}</p><h1>{product.name}</h1><p>{product.summary}</p><p className="confirmation-note">{product.brochureClaim}</p><Link className="button button-dark" href={`/request-a-quote?product=${product.slug}`}>Enquire about {product.shortName} <span aria-hidden="true">↗</span></Link></div>
          <figure className="detail-image"><Image src={product.heroImage} alt={product.alt} width={1200} height={900} priority sizes="(max-width: 760px) 100vw, 50vw" /><figcaption>Illustrative imagery</figcaption></figure>
        </div>
      </section>
      <section className="section shell detail-content">
        <div className="detail-main"><p className="eyebrow"><span /> Buyer starting point</p><h2>Use the application to frame the enquiry.</h2><p>{product.applicationText}</p><p>SMB sales should confirm the available grade, pack size, sample availability, price, stock, and delivery before you place an order.</p><p className="detail-pack"><strong>Packing shown in the brochure:</strong> {product.packSizes.join(" · ")} (as required)</p></div>
        <aside className="ask-panel"><p className="card-label">Ask sales about</p><h3>Bring these details</h3><ul>{product.askSales.map((item) => <li key={item}>{item}</li>)}</ul><Link className="text-link" href={`/request-a-quote?product=${product.slug}`}>Start this product enquiry <span aria-hidden="true">↗</span></Link></aside>
      </section>
      <section className="section shell related-section"><div className="section-topline"><p className="eyebrow"><span /> More from the range</p><Link className="text-link" href="/applications">See applications <span aria-hidden="true">↗</span></Link></div><div className="related-links">{products.filter((item) => item.slug !== product.slug).map((item) => <Link key={item.slug} href={`/products/${item.slug}`}><span>{item.application}</span><strong>{item.name}</strong><b aria-hidden="true">↗</b></Link>)}</div></section>
    </main>
  );
}
