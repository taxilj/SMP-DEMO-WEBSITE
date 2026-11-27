import Image from "next/image";
import Link from "next/link";

export default function ProductCard({ product, featured = false }) {
  return (
    <article className={`product-card${featured ? " is-featured" : ""}`}>
      <div className="product-card-media">
        <Image src={product.image} alt={product.alt} width={640} height={440} sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw" />
        <span className="image-note">Illustrative imagery</span>
      </div>
      <div className="product-card-body">
        <div className="product-index">0{product.slug === "dextgin" ? "3" : product.slug.startsWith("pasting") ? "2" : "1"}</div>
        <p className="card-label">{product.application}</p>
        <h3>{product.name}</h3>
        <p>{product.summary}</p>
        <Link className="text-link" href={`/products/${product.slug}`}>View product details <span aria-hidden="true">↗</span></Link>
      </div>
    </article>
  );
}
