import Link from "next/link";
import { businessAddress, mapUrl, officeNumber, salesEmail, salesNumber } from "../business";

export const metadata = {
  title: "Contact",
  description: "Contact SMB Enterprise sales and office in Tundali, Mehsana, Gujarat.",
};

export default function ContactPage() {
  return (
    <main id="main">
      <section className="page-hero page-hero-kraft"><div className="shell page-hero-grid"><div><p className="eyebrow"><span /> Contact SMB Enterprise</p><h1>Bring your requirement to the sales desk.</h1><p>Call, email, or prepare a product-specific enquiry. Phone and email links work directly from your device.</p></div><div className="page-hero-index page-hero-index-dark"><span>CONTACT / 01</span><strong>MEHSANA<br />GUJARAT</strong></div></div></section>
      <section className="section shell contact-layout"><div className="contact-lede"><p className="eyebrow"><span /> Contact details</p><h2>Talk to a person who can confirm the next detail.</h2><Link className="button button-dark" href="/request-a-quote">Request a quote <span aria-hidden="true">↗</span></Link></div><div className="contact-cards"><div className="contact-card"><span className="card-label">Sales</span><a className="contact-big" href={salesNumber.href}>{salesNumber.label}</a><p>Product questions and quote enquiries.</p></div><div className="contact-card"><span className="card-label">Office</span><a className="contact-big" href={officeNumber.href}>{officeNumber.label}</a><a href={`mailto:${salesEmail}`}>{salesEmail}</a></div><div className="contact-card contact-card-wide"><span className="card-label">Address</span><address>{businessAddress}</address><a className="text-link" href={mapUrl} target="_blank" rel="noopener noreferrer">Open location in Maps <span aria-hidden="true">↗</span></a></div></div></section>
      <section className="section shell contact-note"><p className="eyebrow"><span /> Before you call</p><h2>Have your product, approximate quantity, delivery city, and application notes nearby.</h2></section>
    </main>
  );
}
