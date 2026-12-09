export type Artwork = {
  src: string;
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

export const portfolioArtwork: Readonly<Partial<Record<string, Artwork>>> = {
  "tech-and-gear": {
    src: "/media/brands/tech-and-gear.webp",
    width: 357,
    height: 92,
  },
  "tng-os": { src: "/media/brands/tng-os.webp", width: 785, height: 215 },
  "tng-music": { src: "/media/brands/tng-music.webp", width: 576, height: 333 },
  "tng-artlab": {
    src: "/media/brands/tng-artlab.webp",
    width: 1044,
    height: 804,
  },
};
