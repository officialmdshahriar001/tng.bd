import Link from "next/link";
import Portfolio from "@/components/Portfolio";
import { founderProfile } from "@/content/history";
import OperatingMap from "@/components/OperatingMap";
import { corporate, authorityModel } from "@/content/corporate";
import { pageMeta } from "@/lib/content";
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
      <section className="structure-band" aria-labelledby="structure-heading">
        <div className="wrap">
          <h2 id="structure-heading">Company structure</h2>
          <div className="structure-links">
            <Link href="/group#foundation">
              <span>Corporate entity</span>
              <strong>{corporate.entity}</strong>
              <p>Corporate governance, leadership and strategic direction.</p>
            </Link>
            <Link href="/portfolio/tech-and-gear">
              <span>Operating business</span>
              <strong>TECH &amp; GEAR</strong>
              <p>Consumer electronics, retail and technology services.</p>
            </Link>
            <Link href="/technology">
              <span>Technology backbone · In development</span>
              <strong>TNG OS</strong>
              <p>
                Shared digital systems for workflows, automation and governance.
              </p>
            </Link>
          </div>
        </div>
      </section>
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
      <section className="wrap founder-band" aria-labelledby="founder-heading">
        <div>
          <p className="kicker">Founder &amp; CEO</p>
          <h2 id="founder-heading">MD Shahriar</h2>
        </div>
        <div>
          <p className="lead">{founderProfile.summary}</p>
          <div className="actions">
            <Link className="button accent" href="/leadership/">Meet the founder</Link>
            <Link className="button" href="/group/#history">Group milestones</Link>
          </div>
        </div>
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
