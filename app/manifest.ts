import { groupSymbol } from "@/content/identity";
import type { MetadataRoute } from "next";
export const dynamic = "force-static";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "TNG GROUP BD",
    short_name: "TNG GROUP BD",
    start_url: "/",
    display: "browser",
    theme_color: "#FFFFFF",
    background_color: "#FFFFFF",
    icons: [
      {
        src: groupSymbol.src,
        type: "image/webp",
        sizes: `${groupSymbol.width}x${groupSymbol.height}`,
      },
    ],
  };
}
