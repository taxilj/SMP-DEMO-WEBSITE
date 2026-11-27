import Link from "next/link";

export default function NotFound() {
  return <main id="main" className="not-found"><p className="eyebrow"><span /> 404 / Not found</p><h1>That page is not in the catalogue.</h1><p>Use the main navigation or start with the product range.</p><Link className="button button-dark" href="/products">Browse products <span aria-hidden="true">↗</span></Link></main>;
}
