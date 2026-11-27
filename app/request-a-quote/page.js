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
      <section className="page-hero page-hero-navy quote-page-hero"><div className="shell page-hero-grid"><div><p className="eyebrow eyebrow-light"><span /> Request a quote</p><h1>Make the first email useful.</h1><p>Share the basics below. Review the draft, then copy it or open it in your email app.</p></div><div className="page-hero-index"><span>ENQUIRY / 01</span><strong>READY<br />TO SEND</strong></div></div></section>
      <section className="section shell quote-page-layout"><div className="quote-side"><p className="eyebrow"><span /> Product-specific</p><h2>Sales can confirm what the catalogue cannot.</h2><p>Use approximate quantities. Ask about grades, pack sizes, samples, pricing, stock, and delivery in the same request.</p><div className="quote-side-note"><span>Tip</span><p>If you arrived from a product page, the product is already selected below.</p></div></div><QuoteForm initialProduct={product?.name || ""} /></section>
    </main>
  );
}
