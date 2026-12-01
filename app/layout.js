import "./globals.css";
import SiteFooter from "./components/site-footer";
import SiteHeader from "./components/site-header";
import Link from "next/link";
import { salesNumber } from "./business";

export const metadata = {
  title: {
    default: "SMB Enterprise | Gum powders for paper and packaging",
    template: "%s | SMB Enterprise",
  },
  description: "Explore SMB Enterprise’s gum powders for corrugation, packaging, paper and board, and auto plant applications. Prepare a product enquiry for the sales team in Tundali, Mehsana.",
  robots: { index: false, follow: false },
  icons: { icon: "/assets/mark.png" },
};

export const viewport = { themeColor: "#102c38" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <div className="mobile-quick-actions" aria-label="Quick contact actions">
          <a href={salesNumber.href}>
            <span>Call sales</span>
            <strong>{salesNumber.label}</strong>
          </a>
          <Link href="/request-a-quote">
            <span>Need a price?</span>
            <strong>Request a quote <span aria-hidden="true">↗</span></strong>
          </Link>
        </div>
      </body>
    </html>
  );
}
