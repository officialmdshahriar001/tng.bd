"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { groupArtwork } from "@/content/identity";
import { Identity } from "./Identity";
import { navigation } from "@/lib/content";
import { HomeHeader } from "./HomeHeader";

export function Header() {
  const path = usePathname().replace(/\/$/, "") || "/";
  const [open, setOpen] = useState(false);
  if (path === "/") return <HomeHeader />;
  return (
    <header className="header">
      <div className="wrap header-inner">
        <Link className="site-name" href="/" onClick={() => setOpen(false)}>
          <Identity artwork={groupArtwork} alt="TNG GROUP BD home" />
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}{" "}
          <span aria-hidden="true">{open ? "×" : "☰"}</span>
        </button>
        <nav
          id="site-nav"
          className={open ? "nav open" : "nav"}
          aria-label="Main navigation"
        >
          {navigation.map(([label, href]) => (
            <Link
              className={
                href === "/corporate-profile" ? "nav-profile" : undefined
              }
              href={href}
              key={href}
              onClick={() => setOpen(false)}
              aria-current={
                path === href ||
                (href === "/portfolio" &&
                  (path.startsWith("/brands/") ||
                    path.startsWith("/portfolio/")))
                  ? "page"
                  : undefined
              }
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="wrap footer-inner">
        <div>
          <Link className="site-name" href="/">
            <Identity artwork={groupArtwork} alt="TNG GROUP BD home" />
          </Link>
          <p>TNG BD LTD · Bangladesh</p>
        </div>
        <div className="footer-links">
          <Link href="/corporate-profile">Corporate Profile</Link>
          <Link href="/brand-resources/">Brand resources</Link>
          <Link href="/site-information/">Privacy policy</Link>
          <Link href="/terms/">Terms of use</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
