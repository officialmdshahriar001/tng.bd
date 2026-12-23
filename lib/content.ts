import type { Artwork } from "@/content/identity";
import { corporate } from "@/content/corporate";
import { records } from "@/content/portfolio";
export const origin = "https://tng.bd";
export const contact = corporate.email;
export const governance = corporate.doctrine;
export const groupPositioning = corporate.positioning;
export const statuses = [
  "OPERATING",
  "IN DEVELOPMENT",
  "PLANNED",
  "CONCEPT / PLANNED",
  "STRATEGIC ARM",
] as const;
export type Status = (typeof statuses)[number];
export type Brand = {
  slug: string;
  name: string;
  status: Status;
  sector: string;
  role: string;
  description: string;
  focus: string[];
  profile: { title: string; body: string };
  tagline?: string;
  logo?: Artwork;
};
export const brands = records.map((entry, index) => ({
  ...entry,
  parent: "TNG GROUP BD",
  order: index + 1,
  visibility: "public" as const,
  evidenceSource: corporate.source,
  lastVerifiedAt: "2026-12-09",
  logoSource: entry.logo
    ? "Founder-supplied artwork for the corporate release"
    : null,
}));
export const navigation = [
  ["Home", "/"],
  ["Group", "/group"],
  ["Portfolio", "/portfolio"],
  ["Technology", "/technology"],
  ["Governance", "/governance"],
  ["Leadership", "/leadership"],
  ["Corporate Profile", "/corporate-profile"],
  ["Contact", "/contact"],
] as const;
export const corporateRoutes = navigation.map(([, href]) => href);
export function portfolioPath(slug: string) {
  return "/portfolio/" + (slug === "tng-ait-bd" ? "tng-ait" : slug);
}
export function pageMeta(title: string, path: string, description?: string) {
  const canonical = path.endsWith("/") ? path : path + "/";
  const brand = brands.find(item => portfolioPath(item.slug) === path);
  const image = brand ? `/media/homepage/${brand.slug}.webp` : "/media/corporate-preview.jpg";
  const summary = description ?? descriptions[path] ?? corporate.positioning;
  return {
    title,
    description: summary,
    alternates: { canonical },
    openGraph: {
      title,
      description: summary,
      url: canonical,
      siteName: corporate.name,
      type: "website" as const,
      images: [image],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description: summary,
      images: [image],
    },
  };
}
const descriptions: Record<string, string> = {
  "/group":
    "Explore TNG BD LTD, the operating brand, technology backbone and strategic arm of TNG GROUP BD.",
  "/technology":
    "Explore the proposed technical architecture, workflow controls and human approval model of TNG OS, the group’s digital operating backbone in development.",
  "/governance":
    "Understand evidence requirements, human approval and the controls guiding TNG GROUP BD.",
  "/leadership":
    "Read how MD Shahriar moved from frontline retail in 2015 to founding TECH & GEAR in 2023 and leading TNG GROUP BD from 2025.",
  "/contact":
    "Contact the office of the founder and CEO of TNG GROUP BD for corporate, technology, commercial and strategic partnership enquiries.",
  "/corporate-profile":
    "Read or print the TNG GROUP BD corporate profile, portfolio status, leadership and strategic direction.",
  "/portfolio":
    "Browse all eight TNG GROUP BD entities by their role and development status.",
};
