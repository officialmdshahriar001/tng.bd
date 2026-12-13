import { portfolioArtwork } from "./identity.ts";
import type { Brand } from "@/lib/content";
export const records: Brand[] = [
  {
    slug: "tech-and-gear",
    profile: {
      title: "Choosing and owning a device",
      body: "Customers can discuss a smartphone purchase, compare accessories or ask about exchanging a device. Customers can also ask TECH & GEAR about warranty and service after a purchase.",
    },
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
    tagline: "Your Trusted Tech Partner.",
    logo: portfolioArtwork["tech-and-gear"],
  },
  {
    slug: "tng-os",
    profile: {
      title: "How a retail event could travel through TNG OS",
      body: "A change to a supplier’s price illustrates the design. An operator would need to know which device and variant the price applies to, when it changed and who can approve its use. TNG OS is being developed to carry that context from the incoming record through review and execution.",
    },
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
    logo: portfolioArtwork["tng-ait-bd"],
    profile: {
      title: "Where AI assistance fits",
      body: "A proposed use case is preparing a product description from reviewed specifications. AI could draft the wording, an editor would check it against the source, and an authorized person would approve publication. This example illustrates the division’s development focus.",
    },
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
    logo: portfolioArtwork["tng-outfits"],
    profile: {
      title: "Design direction",
      body: "The apparel concept is intended for urban customers in Bangladesh. Its design brief pairs structured silhouettes with practical details for everyday wear. Product development is the current focus.",
    },
    name: "TNG OUTFITS",
    status: "IN DEVELOPMENT",
    sector: "Lifestyle",
    role: "Apparel & lifestyle",
    description:
      "A developing apparel brand for Bangladesh’s urban consumers, with a focus on structured silhouettes, functional details and everyday wear.",
    focus: ["Apparel design", "Lifestyle", "Product development"],
  },
  {
    slug: "tng-music",
    profile: {
      title: "Creative direction",
      body: "The planned platform brings writing, recording and digital music into the group’s creative portfolio. Original sound and collaboration with artists define the scope of the idea.",
    },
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
    profile: {
      title: "Studio direction",
      body: "The planned studio brings design, media and content into one practice. Its proposed role includes developing visual identities and translating them into materials that a brand can use across channels.",
    },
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
    logo: portfolioArtwork["tng-foods"],
    profile: {
      title: "The consumer concept",
      body: "The starting point is everyday food and grocery essentials for households in Bangladesh. At the concept stage, the assortment and the route from supplier to customer are open design questions.",
    },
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
    logo: portfolioArtwork["tng-ventures"],
    profile: {
      title: "How opportunities are considered",
      body: "The strategic arm examines how a proposed business fits the group and what it would take to develop it. Group leadership retains authority over financial decisions and business commitments.",
    },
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
