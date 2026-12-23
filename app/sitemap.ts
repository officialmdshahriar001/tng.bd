import type { MetadataRoute } from "next";
import { brands, corporateRoutes, origin, portfolioPath } from "@/lib/content";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...corporateRoutes,
    "/updates",
    "/brand-resources",
    "/site-information",
    "/terms",
    ...brands.map((b) => portfolioPath(b.slug)),
  ].map((path) => ({ url: origin + (path.endsWith('/') ? path : path + '/') }));
}
