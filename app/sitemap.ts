import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap { const base="https://tng.bd"; return ["/","/profile","/ventures","/updates","/dashboard"].map(path=>({url:base+path,lastModified:new Date()})); }
