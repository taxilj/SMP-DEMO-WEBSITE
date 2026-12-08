import Link from "next/link";

export const metadata = {
  title: "Catalogue",
  description: "View or download the five-page SMB Enterprise product brochure for gum powders used in corrugation and packaging applications.",
};

const brochurePath = "/catalogue/smb-enterprise-brochure.pdf";

export default function CataloguePage() {
  return (
    <main id="main">
      <section className="page-hero page-hero-navy">
        <div className="shell page-hero-grid">
          <div>
            <p className="eyebrow eyebrow-light"><span /> SMB Enterprise catalogue</p>
            <h1>View the product brochure.</h1>
            <p>Open the five-page brochure for product applications, packing options, business details, and direct sales contact.</p>
            <div className="catalogue-actions">
              <a className="button button-kraft" href={brochurePath} target="_blank" rel="noopener noreferrer">Open brochure <span aria-hidden="true">↗</span></a>
              <a className="button button-text" href={brochurePath} download="SMB-Enterprise-Brochure.pdf">Download PDF</a>
            </div>
          </div>
          <div className="page-hero-index"><span>DOCUMENT / 05 PAGES</span><strong>Product<br />brochure</strong></div>
        </div>
      </section>

      <section className="section shell catalogue-section" aria-labelledby="brochure-title">
        <div className="section-topline">
          <p className="eyebrow"><span /> Client-supplied brochure</p>
          <Link className="text-link" href="/products">Browse product details <span aria-hidden="true">↗</span></Link>
        </div>
        <h2 className="sr-only" id="brochure-title">SMB Enterprise five-page brochure</h2>
        <div className="catalogue-viewer">
          <iframe title="SMB Enterprise five-page brochure" src={`${brochurePath}#view=FitH`} />
        </div>
        <p className="catalogue-fallback">If the preview does not open on your device, use <a href={brochurePath} download="SMB-Enterprise-Brochure.pdf">Download PDF</a>.</p>
      </section>
    </main>
  );
}
