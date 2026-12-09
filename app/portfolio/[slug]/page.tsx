import { notFound } from "next/navigation";
import { BrandProfile } from "@/components/BrandProfile";
import { brands, pageMeta, portfolioPath } from "@/lib/content";
export const dynamicParams = false;
export function generateStaticParams() {
  return brands.map((b) => ({ slug: portfolioPath(b.slug).split("/").pop()! }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const b = brands.find(
    (item) => portfolioPath(item.slug) === "/portfolio/" + slug,
  );
  return b ? pageMeta(b.name, portfolioPath(b.slug), b.description) : {};
}
export default async function BrandPage({ params }: Props) {
  const { slug } = await params;
  const b = brands.find(
    (item) => portfolioPath(item.slug) === "/portfolio/" + slug,
  );
  if (!b) notFound();
  return <BrandProfile brand={b} />;
}
