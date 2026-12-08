import Link from "next/link";
import { mapUrl, salesEmail, salesNumbers } from "../business";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <p className="footer-kicker">SMB Enterprise</p>
          <p className="footer-intro">Manufacturer of gum powders for corrugation, packaging, paper &amp; board, and auto plant applications in Tundali, Mehsana.</p>
        </div>
        <div>
          <p className="footer-label">Explore</p>
          <div className="footer-links">
            <Link href="/products">Products</Link>
            <Link href="/catalogue">Catalogue</Link>
            <Link href="/applications">Applications</Link>
            <Link href="/about">About us</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <p className="footer-label">Mobile numbers</p>
          <div className="footer-links">
            {salesNumbers.map((number) => <a key={number.href} href={number.href}>{number.label}</a>)}
            <a href={`mailto:${salesEmail}`}>{salesEmail}</a>
            <a href={mapUrl} target="_blank" rel="noopener noreferrer">Open in Maps</a>
          </div>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>Website demo · product and commercial details require sales confirmation.</span>
        <span>© SMB Enterprise</span>
      </div>
    </footer>
  );
}
