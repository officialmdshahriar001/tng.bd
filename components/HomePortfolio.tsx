import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { brands, portfolioPath, statuses } from "@/lib/content";
import { Identity } from "./Identity";

/** Editorial showcase only. The portfolio records and ordering in the directory remain canonical. */
const showcaseOrder = [
  "tech-and-gear", "tng-outfits", "tng-os", "tng-ait-bd",
  "tng-music", "tng-artlab", "tng-foods", "tng-ventures",
];

export function HomePortfolio() {
  const showcase = [...brands].sort((a, b) => showcaseOrder.indexOf(a.slug) - showcaseOrder.indexOf(b.slug));
  return (
    <section className="home-portfolio" id="portfolio" aria-labelledby="home-portfolio-heading">
      <div className="home-portfolio-inner">
        <div className="home-portfolio-heading">
          <h2 id="home-portfolio-heading">Our Business Portfolio</h2>
          <p>{brands.length} portfolio entities. One unified ecosystem.</p>
        </div>
        <div className="home-cards">
          {showcase.map((brand) => (
            <Link className="home-card" data-brand={brand.slug} href={portfolioPath(brand.slug)} key={brand.slug}>
              <div className="home-card-text">
                {brand.logo && (
                  <Identity artwork={brand.logo} alt="" className="home-card-logo" compact lazy />
                )}
                <h3>{brand.name}</h3>
                <p>{brand.role}</p>
                <span className={"home-status home-status-" + statuses.indexOf(brand.status)}>
                  <span className="home-status-dot" aria-hidden="true" />
                  {brand.status.toLowerCase()}
                </span>
              </div>
              <img
                className="home-card-photo"
                src={"/media/homepage/" + brand.slug + ".webp"}
                width={640} height={400} loading="lazy" alt="" decoding="async"
              />
              <span className="home-card-visit" aria-hidden="true">
                <ArrowRightIcon />
              </span>
            </Link>
          ))}
        </div>
        <Link className="home-directory-link" href="/portfolio">
          Explore the full portfolio <ArrowRightIcon aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
