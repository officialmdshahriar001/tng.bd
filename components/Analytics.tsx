"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { track } from "@/lib/analytics";
export function Analytics() {
  const path = usePathname().replace(/\/$/, "") || "/";
  useEffect(() => {
    window.dispatchEvent(new Event("tng-page"));
    if (path.startsWith("/portfolio") || path.startsWith("/brands/"))
      track("portfolio_view");
    if (path === "/corporate-profile" || path === "/profile")
      track("corporate_profile_view");
    function clicked(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const href = event.target
        .closest("a")
        ?.getAttribute("href")
        ?.replace(/\/$/, "");
      if (href?.startsWith("mailto:")) track("contact_click");
      if (href === "/portfolio" || href?.startsWith("/portfolio/"))
        track("portfolio_cta_click");
    }
    document.addEventListener("click", clicked);
    return () => document.removeEventListener("click", clicked);
  }, [path]);
  return null;
}
