export type Artwork = {
  src: string;
  cardSrc?: string;
  width: number;
  height: number;
};

export const groupArtwork: Artwork = {
  src: "/media/brands/tng-group-bd.webp",
  width: 562,
  height: 192,
};

export const groupSymbol: Artwork = {
  src: "/media/brands/tng-group-symbol.webp",
  width: 145,
  height: 160,
};

function portfolioMark(slug: string, width: number, height: number): Artwork {
  if (["tng-ait-bd", "tng-foods", "tng-outfits", "tng-ventures"].includes(slug)) {
    return { src: `/media/brands/${slug}.svg`, cardSrc: `/media/brands/${slug}-compact.svg`, width: 860, height: 260 };
  }
  const src = `/media/brands/${slug}.webp`;
  return {
    src, width, height,
    cardSrc: width <= 400 && height <= 184 ? src : `/media/brands/cards/${slug}.webp`,
  };
}

export const portfolioArtwork = {
  "tech-and-gear": portfolioMark("tech-and-gear", 357, 92),
  "tng-outfits": portfolioMark("tng-outfits", 378, 392),
  "tng-os": portfolioMark("tng-os", 785, 215),
  "tng-ait-bd": portfolioMark("tng-ait-bd", 788, 244),
  "tng-music": portfolioMark("tng-music", 576, 333),
  "tng-artlab": portfolioMark("tng-artlab", 1044, 804),
  "tng-foods": portfolioMark("tng-foods", 1060, 340),
  "tng-ventures": portfolioMark("tng-ventures", 624, 229),
} as const;
