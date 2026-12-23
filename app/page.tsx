import Link from "next/link";
import { HomePortfolio } from "@/components/HomePortfolio";
import { ArrowRightIcon, BookOpenIcon } from "@heroicons/react/24/outline";
import { founderProfile } from "@/content/history";
import OperatingMap from "@/components/OperatingMap";
import { corporate, authorityModel } from "@/content/corporate";
import { pageMeta } from "@/lib/content";
export const metadata = {
  ...pageMeta(corporate.name, "/"),
  title: { absolute: "TNG GROUP BD | Commerce, Technology and Governance in Bangladesh" },
};
export default function Home() {
  return (
    <main id="main" className="home-landing">
      <section className="home-hero" aria-labelledby="home-title">
        <img className="home-hero-image" src="/media/homepage/hero.webp"
          width={2100} height={700} alt="" fetchPriority="high" decoding="async" />
        <div className="home-hero-shade" aria-hidden="true" />
        <div className="home-hero-inner">
          <p className="home-hero-kicker">Bangladesh-focused business ecosystem</p>
          <h1 id="home-title">{corporate.name}</h1>
          <p className="home-tagline">TOGETHER FOR A <em>SMARTER</em> TOMORROW</p>
          <p className="home-hero-description">
            A multi-vertical business ecosystem connecting commerce, technology,
            creativity and innovation — built in Bangladesh with accountable governance.
          </p>
          <div className="home-hero-actions">
            <Link className="home-cta home-cta-accent" href="#portfolio">
              Explore Our Portfolio <ArrowRightIcon aria-hidden="true" />
            </Link>
            <Link className="home-cta home-cta-outline" href="/corporate-profile">
              <BookOpenIcon aria-hidden="true" /> Explore Our Vision
            </Link>
          </div>
        </div>
        <p className="home-hero-credit">Concept illustration · not an actual group office</p>
      </section>
      <HomePortfolio />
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
      <section className="wrap home-section home-technology-section">
        <div>
          <p className="kicker">Technology · In development</p>
          <h2>TNG OS<span>.</span></h2>
          <p className="lead">
            TNG OS is being developed as the shared digital operating backbone of
            the ecosystem.
          </p>
          <Link className="button" href="/technology">Explore the architecture</Link>
        </div>
        <OperatingMap />
      </section>
    </main>
  );
}
