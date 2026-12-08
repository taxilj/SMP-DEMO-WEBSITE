"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/products", label: "Products" },
  { href: "/catalogue", label: "Catalogue" },
  { href: "/applications", label: "Applications" },
  { href: "/about", label: "About us" },
  { href: "/why-choose-us", label: "Why choose us" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="brand" href="/" aria-label="SMB Enterprise home" onClick={closeMenu}>
          <Image src="/assets/brand.png" width={216} height={87} alt="SMB Enterprise" priority />
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((current) => !current)}
        >
          <span className="sr-only">{open ? "Close" : "Open"} navigation</span>
          <span aria-hidden="true" className={`menu-icon${open ? " is-open" : ""}`}><i /><i /><i /></span>
        </button>

        <nav id="primary-navigation" className={`primary-nav${open ? " is-open" : ""}`} aria-label="Main navigation">
          {links.map((link) => {
            const active = pathname === link.href || (link.href === "/products" && pathname.startsWith("/products/"));
            return (
              <Link key={link.href} className={active ? "is-active" : undefined} href={link.href} aria-current={active ? "page" : undefined} onClick={closeMenu}>
                {link.label}
              </Link>
            );
          })}
        </nav>

        <Link className="button button-small header-quote" href="/request-a-quote" onClick={closeMenu}>
          <span className="header-quote-full">Request a quote</span>
          <span className="header-quote-short">Quote</span>
        </Link>
      </div>
    </header>
  );
}
