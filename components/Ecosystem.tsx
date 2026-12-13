import Link from "next/link";
import { groupArtwork } from "@/content/identity";
import { Identity } from "./Identity";
import { brands, portfolioPath } from "@/lib/content";
const tiers = [
  { name: "Operating business", slugs: ["tech-and-gear"] },
  { name: "Technology backbone", slugs: ["tng-os", "tng-ait-bd"] },
  {
    name: "Lifestyle and future ventures",
    slugs: ["tng-outfits", "tng-music", "tng-artlab", "tng-foods"],
  },
  { name: "Strategic arm", slugs: ["tng-ventures"] },
];
export function Ecosystem() {
  return (
    <section aria-label="Clickable ecosystem map" className="map-groups">
      <div className="map-tier">
        <h3>Group identity</h3>
        <div>
          <Link href="/corporate-profile">
            <Identity
              artwork={groupArtwork}
              alt="TNG GROUP BD"
              className="ecosystem-logo"
            />
          </Link>
        </div>
      </div>
      <div className="map-tier">
        <h3>Corporate foundation</h3>
        <div>
          <a href="#foundation">TNG BD LTD</a>
          <span className="asset-placeholder">Logo pending</span>
        </div>
      </div>
      {tiers.map((t) => (
        <div key={t.name} className="map-tier">
          <h3>{t.name}</h3>
          <div>
            {t.slugs.map((slug) => {
              const b = brands.find((x) => x.slug === slug)!;
              return (
                <Link key={slug} href={portfolioPath(slug)} data-brand={slug}>
                  {b.logo && <Identity artwork={b.logo} alt="" className="record-logo" compact lazy />}
                  {b.name}
                  <small>{b.status}</small>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
}
