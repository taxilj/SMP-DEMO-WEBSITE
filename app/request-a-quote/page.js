import QuoteForm from "../components/quote-form";
import { getProduct } from "../data/products";

export const metadata = {
  title: "Request a quote",
  description: "Prepare a product-specific quote enquiry for SMB Enterprise sales.",
};

export default async function RequestQuotePage({ searchParams }) {
  const params = await searchParams;
  const product = params?.product ? getProduct(params.product) : null;
  return (
    <main id="main">
      <section className="page-hero page-hero-navy quote-page-hero"><div className="shell page-hero-grid"><div><p className="eyebrow eyebrow-light"><span /> Request a quote</p><h1>Send the right details to sales.</h1><p>Fill in the short form. Review the message, then open it in your email app or copy it to WhatsApp.</p></div><div className="page-hero-index"><span>ENQUIRY / 01</span><strong>READY<br />TO SEND</strong></div></div></section>
      <section className="section shell quote-page-layout"><div className="quote-side"><p className="eyebrow"><span /> 3 things to share</p><h2>Product, quantity, and delivery city.</h2><p>Use approximate quantities. Sales will confirm grade, pack size, sample, price, stock, and delivery.</p><div className="quote-side-note"><span>Tip</span><p>If you came from a product page, that product is already selected below.</p></div></div><QuoteForm initialProduct={product?.name || ""} /></section>
    </main>
  );
}
