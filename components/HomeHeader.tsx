"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRightIcon, Bars3Icon, ChevronDownIcon, XMarkIcon,
} from "@heroicons/react/24/outline";
import { groupArtwork } from "@/content/identity";
import { brands, portfolioPath } from "@/lib/content";
import { Identity } from "./Identity";

const groups = [
  { key: "about", label: "About", links: [
    ["About the group", "/group"],
    ["Corporate profile", "/corporate-profile"],
    ["Leadership", "/leadership"],
    ["Governance", "/governance"],
  ] },
  { key: "brands", label: "Our Brands", links: [
    ["All portfolio entities", "/portfolio"],
    ...brands.map((brand) => [brand.name, portfolioPath(brand.slug)]),
  ] },
  { key: "technology", label: "Technology", links: [
    ["Technology architecture", "/technology"],
    ["TNG OS", "/portfolio/tng-os"],
    ["Governance & oversight", "/governance"],
  ] },
];

export function HomeHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const groupButtons = useRef<Record<string, HTMLButtonElement | null>>({});

  function closeAll() {
    setMobileOpen(false);
    setExpanded(null);
  }

  useEffect(() => {
    function onOutside(event: PointerEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        closeAll();
      }
    }
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (expanded) {
        groupButtons.current[expanded]?.focus();
        setExpanded(null);
      } else if (mobileOpen) {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [expanded, mobileOpen]);

  return (
    <header className="header home-header" ref={headerRef}>
      <div className="home-header-inner">
        <Link href="/" className="home-logo" onClick={closeAll}>
          <Identity artwork={groupArtwork} alt="TNG GROUP BD home" />
        </Link>
        <button ref={toggleRef} className="home-menu-toggle" type="button"
          aria-expanded={mobileOpen} aria-controls="home-nav"
          onClick={() => { setMobileOpen(!mobileOpen); setExpanded(null); }}>
          {mobileOpen ? <XMarkIcon aria-hidden="true" /> : <Bars3Icon aria-hidden="true" />}
          {mobileOpen ? "Close" : "Menu"}
        </button>
        <nav id="home-nav" className={"home-nav" + (mobileOpen ? " is-open" : "")} aria-label="Main navigation">
          <Link className="home-nav-link home-nav-active" href="/" aria-current="page" onClick={closeAll}>Home</Link>
          {groups.map((group) => (
            <div className="home-nav-group" key={group.key}>
              <button
                ref={(el) => { groupButtons.current[group.key] = el; }}
                className="home-nav-link" type="button"
                aria-expanded={expanded === group.key}
                aria-controls={"home-subnav-" + group.key}
                onClick={() => setExpanded(expanded === group.key ? null : group.key)}>
                {group.label}<ChevronDownIcon aria-hidden="true" />
              </button>
              <div className="home-subnav" id={"home-subnav-" + group.key} hidden={expanded !== group.key}>
                {group.links.map(([label, href]) => (
                  <Link href={href} key={label} onClick={closeAll}>{label}</Link>
                ))}
              </div>
            </div>
          ))}
          <Link className="home-nav-link" href="/portfolio/tng-ait" onClick={closeAll}>AI &amp; Automation</Link>
          <Link className="home-nav-link" href="/group#history" onClick={closeAll}>Roadmap</Link>
          <Link className="home-nav-link" href="/contact" onClick={closeAll}>Contact</Link>
          <Link className="home-partner" href="/contact" onClick={closeAll}>
            Partner With Us <ArrowRightIcon aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
