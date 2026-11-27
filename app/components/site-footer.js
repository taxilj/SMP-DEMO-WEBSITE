import Link from "next/link";
import { mapUrl, officeNumber, salesEmail, salesNumber } from "../business";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <p className="footer-kicker">SMB Enterprise</p>
          <p className="footer-intro">Manufacturer of corrugation gum powder, pasting gum powder, and Dextgin in Tundali, Mehsana.</p>
        </div>
        <div>
          <p className="footer-label">Explore</p>
          <div className="footer-links">
            <Link href="/products">Products</Link>
            <Link href="/applications">Applications</Link>
            <Link href="/about">About us</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <p className="footer-label">Sales desk</p>
          <div className="footer-links">
            <a href={salesNumber.href}>{salesNumber.label}</a>
            <a href={officeNumber.href}>{officeNumber.label}</a>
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
