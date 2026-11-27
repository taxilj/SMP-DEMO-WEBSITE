import Link from "next/link";
import { salesNumber } from "../business";

export const metadata = {
  title: "Why choose us",
  description: "A practical guide to working with SMB Enterprise: confirmed products, direct sales contact, and product-specific enquiries.",
};

const faqs = [
  ["How should I ask about grades?", "Tell sales what you are making, which paper or board you use, and where the product sits in your process. Ask sales to confirm the available grade."],
  ["Can I ask about pack sizes?", "Yes. Include your approximate quantity and ask sales which pack sizes are currently available for the product you selected."],
  ["Can I request a sample?", "Mention that you need a sample in the application notes. Sales can confirm whether a sample is available and what information they need."],
  ["How do I ask about delivery?", "Include the delivery city and approximate quantity. Sales should confirm delivery timing and terms for your requirement."],
];

export default function WhyChooseUsPage() {
  return (
    <main id="main">
      <section className="page-hero page-hero-navy"><div className="shell page-hero-grid"><div><p className="eyebrow eyebrow-light"><span /> Why choose SMB Enterprise</p><h1>Useful because it stays close to the real conversation.</h1><p>What we can verify is simple: a focused product range, a direct sales line, and an enquiry flow built around your application.</p></div><div className="page-hero-index"><span>WORKING NOTE / 01</span><strong>Direct<br />answers</strong></div></div></section>
      <section className="section shell proof-grid" aria-labelledby="proof-title"><h2 className="sr-only" id="proof-title">Reasons to choose SMB Enterprise</h2><article><span>01</span><h2>Focused range</h2><p>SMB manufactures the three products listed on its supplied business card: Corrugation Gum Powder, Pasting Gum Powder, and Dextgin.</p></article><article><span>02</span><h2>Direct sales</h2><p>Speak with the sales team by phone or email when your requirement needs more detail than a catalogue can provide.</p><a className="text-link" href={salesNumber.href}>Call sales <span aria-hidden="true">↗</span></a></article><article><span>03</span><h2>Specific enquiries</h2><p>Choose a product, share quantity and delivery city, then open a reviewed email draft. No guesswork is presented as a specification.</p><Link className="text-link" href="/request-a-quote">Prepare yours <span aria-hidden="true">↗</span></Link></article></section>
      <section className="section shell faq-section" aria-labelledby="faq-title"><div className="faq-intro"><p className="eyebrow"><span /> Buyer FAQ</p><h2 id="faq-title">Ask the questions that save a second email.</h2><p>Pricing, grades, pack sizes, samples, stock, and delivery are for sales to confirm.</p></div><div className="faq-list">{faqs.map(([question, answer], index) => <details key={question} open={index === 0}><summary><span>0{index + 1}</span>{question}<b aria-hidden="true">+</b></summary><p>{answer}</p></details>)}</div></section>
      <section className="section shell slim-cta"><div><p className="eyebrow"><span /> Clear next step</p><h2>Send the details once.</h2></div><Link className="button button-dark" href="/request-a-quote">Request a quote <span aria-hidden="true">↗</span></Link></section>
    </main>
  );
}
