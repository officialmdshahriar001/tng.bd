"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { groupArtwork } from "@/content/identity";
import { Identity } from "./Identity";
import { navigation } from "@/lib/content";

export function Header() {
  const path = usePathname().replace(/\/$/, "") || "/";
  const [open, setOpen] = useState(false);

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
          <ChatLauncher />
          <Link href="/corporate-profile">Corporate Profile</Link>
          <Link href="/updates/">Updates</Link>
          <Link href="/brand-resources/">Brand resources</Link>
          <Link href="/site-information/">Privacy policy</Link>
          <Link href="/terms/">Terms of use</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}

function ChatLauncher() {
  const [state, setState] = useState("idle");
  function loadChat() {
    if (state === "loading") return;
    setState("loading");
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://cdn.chatzy.ai/icons/5ab07987-b5db-477c-82ff-1287e0883acb";
    const script = document.createElement("script");
    script.id = "85b730ed-d868-4f41-8647-6061f1b2f654";
    script.className = "chatzy_widget_script";
    script.src = "https://cdn.chatzy.ai/icons/56706cc4-b3ba-4eba-9610-f2fb07008a5c";
    script.onload = () => setState("ready");
    script.onerror = css.onerror = () => {
      css.remove();
      script.remove();
      setState("error");
    };
    css.onload = () => document.body.appendChild(script);
    document.head.appendChild(css);
  }
  if (state === "ready") return null;
  return <button className="button" onClick={loadChat} disabled={state === "loading"}>
    {state === "loading" ? "Loading chat…" : state === "error" ? "Retry chat" : "Open chat"}
  </button>;
}
