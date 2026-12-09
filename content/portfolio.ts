import { portfolioArtwork } from "./identity.ts";
import type { Brand } from "@/lib/content";
export const records: Brand[] = [
  {
    slug: "tech-and-gear",
    name: "TECH & GEAR",
    status: "OPERATING",
    sector: "Commerce",
    role: "Consumer electronics & retail",
    description:
      "The group’s operating commercial brand brings consumer electronics, accessories and technology services together across physical and digital retail.",
    focus: [
      "Consumer electronics",
      "Accessories",
      "Technology services",
      "Physical and digital retail",
    ],
    tagline: "Where Style Meets Innovation",
    logo: portfolioArtwork["tech-and-gear"],
  },
  {
    slug: "tng-os",
    logo: portfolioArtwork["tng-os"],
    name: "TNG OS",
    status: "IN DEVELOPMENT",
    sector: "Technology",
    role: "Digital operating backbone",
    description:
      "TNG OS is being developed as the shared foundation for business workflows, automation and governance across the group.",
    focus: [
      "Business operations",
      "Workflow automation",
      "AI orchestration",
      "Governance",
    ],
  },
  {
    slug: "tng-ait-bd",
    name: "TNG AIT BD",
    status: "IN DEVELOPMENT",
    sector: "Technology",
    role: "Artificial intelligence & automation",
    description:
      "A developing technology division focused on responsible AI, workflow automation and enterprise systems integration.",
    focus: ["Responsible AI", "Workflow automation", "Enterprise technology"],
  },
  {
    slug: "tng-outfits",
    name: "TNG OUTFITS",
    status: "IN DEVELOPMENT",
    sector: "Lifestyle",
    role: "Apparel & lifestyle",
    description:
      "A developing apparel brand for Bangladesh’s urban consumers, with a focus on structured silhouettes, functional details and everyday wear.",
    focus: ["Apparel design", "Lifestyle", "Product development"],
    tagline: "Engineered Aesthetics. Everyday Utility.",
  },
  {
    slug: "tng-music",
    logo: portfolioArtwork["tng-music"],
    name: "TNG MUSIC",
    status: "PLANNED",
    sector: "Creative",
    role: "Music & original sound",
    description:
      "A planned creative platform for original sound, artists and music production.",
    focus: ["Music production", "Artists", "Digital music"],
  },
  {
    slug: "tng-artlab",
    logo: portfolioArtwork["tng-artlab"],
    name: "TNG ARTLAB",
    status: "PLANNED",
    sector: "Creative",
    role: "Design & digital media",
    description:
      "A planned creative studio for design, branding and digital content within the group.",
    focus: ["Design", "Branding", "Digital media"],
  },
  {
    slug: "tng-foods",
    name: "TNG FOODS",
    status: "CONCEPT / PLANNED",
    sector: "Consumer",
    role: "Food & everyday essentials",
    description:
      "A consumer concept exploring food and grocery essentials for the Bangladesh market.",
    focus: ["Food essentials", "Consumer products", "Grocery concepts"],
  },
  {
    slug: "tng-ventures",
    name: "TNG VENTURES",
    status: "STRATEGIC ARM",
    sector: "Strategy",
    role: "Portfolio & venture development",
    description:
      "The group’s strategic arm for portfolio direction, venture building and the evaluation of new business opportunities.",
    focus: [
      "Portfolio strategy",
      "Venture development",
      "Opportunity evaluation",
    ],
  },
];
