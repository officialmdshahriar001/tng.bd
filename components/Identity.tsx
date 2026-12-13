import type { Artwork } from "@/content/identity";

export function Identity({
  artwork,
  alt,
  className,
  lazy = false,
  compact = false,
}: {
  artwork: Artwork;
  alt: string;
  className?: string;
  lazy?: boolean;
  compact?: boolean;
}) {
  return (
    <img
      className={className}
      src={compact && artwork.cardSrc ? artwork.cardSrc : artwork.src}
      width={artwork.width}
      height={artwork.height}
      alt={alt}
      loading={lazy ? "lazy" : undefined}
      decoding="async"
    />
  );
}
