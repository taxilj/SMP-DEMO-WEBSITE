import Link from "next/link";
import { businessAddress, mapUrl } from "../business";

export const metadata = {
  title: "About us",
  description: "Learn about SMB Enterprise and its manufacturing location in Tundali, Mehsana, Gujarat.",
};

export default function AboutPage() {
  return (
    <main id="main">
      <section className="page-hero page-hero-cream"><div className="shell page-hero-grid"><div><p className="eyebrow"><span /> About SMB Enterprise</p><h1>A straightforward manufacturing story.</h1><p>SMB Enterprise is a B2B manufacturer in Tundali, Mehsana, Gujarat. Its supplied brochure presents gum powders for corrugation, packaging, paper and board, and auto plant applications.</p></div><div className="page-hero-index page-hero-index-dark"><span>ORIGIN / 01</span><strong>TUNDALI<br />MEHSANA</strong></div></div></section>
      <section className="section shell about-layout"><div className="about-lede"><p className="eyebrow"><span /> What is confirmed</p><h2>Products, place, and a direct line to sales.</h2><p>SMB Enterprise’s brochure is represented here as a clear catalogue. The website keeps commercial and technical details open for the sales team to confirm.</p></div><div className="about-list"><div><span>01</span><strong>Manufacturer</strong><p>SMB Enterprise manufactures the gum powder products shown in the supplied brochure.</p></div><div><span>02</span><strong>Location</strong><p>{businessAddress}</p></div><div><span>03</span><strong>Conversation</strong><p>Buyers can speak directly with sales and submit product-specific enquiries.</p></div></div></section>
      <section className="section shell address-panel"><div><p className="eyebrow eyebrow-light"><span /> Manufacturing location</p><h2>Someshwar Industrial Park.</h2><address>{businessAddress}</address></div><a className="button button-kraft" href={mapUrl} target="_blank" rel="noopener noreferrer">Open in Maps <span aria-hidden="true">↗</span></a></section>
      <section className="section shell slim-cta"><div><p className="eyebrow"><span /> Next step</p><h2>Have a requirement to discuss?</h2></div><Link className="button button-dark" href="/request-a-quote">Request a quote <span aria-hidden="true">↗</span></Link></section>
    </main>
  );
}
