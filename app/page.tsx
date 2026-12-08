import Link from "next/link";
import Portfolio from "@/components/Portfolio";
import OperatingMap from "@/components/OperatingMap";
import { corporate, authorityModel } from "@/content/corporate";
import { brands, pageMeta } from "@/lib/content";
export const metadata = {
  ...pageMeta(corporate.name, "/"),
  title: { absolute: corporate.name },
};
export default function Home() {
  return (
    <main id="main">
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="kicker hero-kicker">
              <span aria-hidden="true" /> Bangladesh · Corporate headquarters
            </p>
            <h1>
              Businesses.
              <br />
              <em>Technology.</em>
              <br />
              Governance.
            </h1>
            <p className="hero-desc">{corporate.operatingIdea}</p>
            <div className="actions">
              <Link className="button accent" href="/group">
                Explore the group
              </Link>
              <Link className="button" href="/corporate-profile">
                Corporate profile
              </Link>
            </div>
          </div>
          <OperatingMap />
        </div>
      </section>
      <div className="metric-band">
        <div className="wrap metrics">
          {[
            [brands.length, "Portfolio entities"],
            [
              brands.filter((b) => b.status === "OPERATING").length,
              "Operating brand",
            ],
            [
              brands.filter((b) => b.status === "IN DEVELOPMENT").length,
              "In development",
            ],
            ["BD", "Group focus"],
          ].map(([v, l]) => (
            <div className="metric" key={l}>
              <strong>
                {typeof v === "number" ? String(v).padStart(2, "0") : v}
              </strong>
              <span>{l}</span>
            </div>
          ))}
        </div>
      </div>
      <section className="wrap home-section" id="portfolio">
        <div className="section-head">
          <div>
            <p className="kicker">Group portfolio</p>
            <h2>
              Our portfolio<span>.</span>
            </h2>
          </div>
          <p>
            Explore the businesses, developing capabilities and future ventures
            of TNG GROUP BD.
          </p>
        </div>
        <Portfolio />
      </section>
      <section className="doctrine" id="governance">
        <div className="wrap doctrine-inner">
          <div>
            <p className="kicker">The operating idea</p>
            <h2>
              AI assists.
              <br />
              Automation executes.
              <br />
              <em>TNG BD decides.</em>
            </h2>
            <Link className="button" href="/governance">
              Explore governance
            </Link>
          </div>
          <ol className="authority-flow">
            {authorityModel.map(([name, desc]) => (
              <li key={name}>
                <strong>{name}</strong>
                <p>{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="wrap home-section">
        <p className="kicker">Technology · In development</p>
        <h2>
          TNG OS<span>.</span>
        </h2>
        <p className="lead">
          TNG OS is being developed as the shared digital operating backbone of
          the ecosystem.
        </p>
        <Link className="button" href="/technology">
          Explore the architecture
        </Link>
      </section>
    </main>
  );
}
