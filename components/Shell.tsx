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
          <PageviewChoice />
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

function PageviewChoice() {
  const [status, setStatus] = useState("off");
  function toggle() {
    if (status === "on") {
      location.reload();
      return;
    }
    if (navigator.doNotTrack === "1" ||
        (navigator as Navigator & {globalPrivacyControl?: boolean}).globalPrivacyControl) {
      setStatus("blocked");
      return;
    }
    setStatus("loading");
    const script = document.createElement("script");
    script.src = "/_vercel/insights/script.js";
    script.referrerPolicy = "no-referrer";
    script.dataset.disableAutoTrack = "1";
    script.onerror = () => { script.remove(); setStatus("error"); };
    script.onload = () => {
      const va = (window as Window & {va?: (type: string, data: unknown) => void}).va;
      if (!va) { setStatus("error"); return; }
      va("beforeSend", (event: {type: string; url: string}) => {
        if (event.type !== "pageview") return null;
        return {...event, url: location.origin + location.pathname};
      });
      const view = () => va("pageview", {path: location.pathname});
      view();
      window.addEventListener("tng-page", view);
      setStatus("on");
    };
    document.head.appendChild(script);
  }
  return <div style={{maxWidth:"14rem"}}>
    <button className="button" disabled={status === "loading" || status === "blocked"} onClick={toggle}>
      {status === "on" ? "Stop analytics & reload" : status === "blocked" ? "Privacy signal respected" :
        status === "loading" ? "Loading…" : status === "error" ? "Retry analytics" : "Allow analytics"}
    </button>
    <p>Optional Vercel page counts until reload. <Link href="/site-information/">Privacy details</Link></p>
  </div>;
}
