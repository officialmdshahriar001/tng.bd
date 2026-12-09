import type { Artwork } from "@/content/identity";

export function Identity({
  artwork,
  alt,
  className,
  lazy = false,
}: {
  artwork: Artwork;
  alt: string;
  className?: string;
  lazy?: boolean;
}) {
  return (
    <img
      className={className}
      src={artwork.src}
      width={artwork.width}
      height={artwork.height}
      alt={alt}
      loading={lazy ? "lazy" : undefined}
      decoding="async"
    />
  );
}
