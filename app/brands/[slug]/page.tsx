import { notFound } from "next/navigation";
import { BrandProfile } from "@/components/BrandProfile";
import { brands, pageMeta, portfolioPath } from "@/lib/content";
export const dynamicParams = false;
export function generateStaticParams() {
  return brands.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const b = brands.find((item) => item.slug === slug);
  return b ? pageMeta(b.name, portfolioPath(slug), b.description) : {};
}
export default async function BrandPage({ params }: Props) {
  const { slug } = await params;
  const b = brands.find((item) => item.slug === slug);
  if (!b) notFound();
  return <BrandProfile brand={b} />;
}
