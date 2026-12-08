import type { MetadataRoute } from "next";
export const dynamic = "force-static";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "TNG GROUP BD",
    short_name: "TNG GROUP BD",
    start_url: "/",
    display: "browser",
    theme_color: "#0B120F",
    background_color: "#0B120F",
    icons: [{ src: "/site-icon.png", type: "image/png", sizes: "192x192" }],
  };
}
