import Link from "next/link";
import { businessProfiles } from "@/content/business-profiles";
import { Identity } from "./Identity";
import type { Brand } from "@/lib/content";
import { StatusLabel } from "./Portfolio";
export function BrandProfile({ brand: b }: { brand: Brand }) {
  const details = businessProfiles[b.slug];
  return (
    <main id="main" data-brand={b.slug} className={"wrap detail brand-detail " + b.slug}>
      <p className="breadcrumb">
        <Link href="/portfolio">Portfolio</Link> / {b.sector}
      </p>
      <div className="brand-intro">
        <div>
          <StatusLabel status={b.status} />
          <h1>{b.name}</h1>
          <p className="lead">{b.role}</p>
        </div>
        {b.logo ? (
          <Identity
            artwork={b.logo}
            alt={b.name + " logo"}
            className="brand-lockup"
          />
        ) : (
          <span className="asset-placeholder">Official logo pending</span>
        )}
      </div>
      {b.slug === "tech-and-gear" && <section className="profile-block"><h2>TECH &amp; GEAR customer support</h2><p>For product availability, orders and service, call <a className="text-link" href="tel:+8801836314795">01836314795</a> or email <a className="text-link" href="mailto:techandgear.ltd@gmail.com">techandgear.ltd@gmail.com</a>.</p></section>}
      <div className="profile-block">
        <h2>{b.tagline || "Portfolio role"}</h2>
        <p>{b.description}</p>
      </div>
      <section className="profile-block">
        <h2>{b.profile.title}</h2>
        <p>{b.profile.body}</p>
      </section>
      <div className="profile-block">
        <h2>Areas of focus</h2>
        <ul className="focus-list">
          {b.focus.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </div>
      {details && <section className="profile-block">
        <h2>Business profile</h2>
        <dl className="facts">
          <div><dt>Audience</dt><dd>{details.audience}</dd></div>
          <div><dt>{b.status === "OPERATING" ? "Operating scope" : "Intended scope"}</dt><dd><ul className="inline-scope">{details.scope.map(item => <li key={item}>{item}</li>)}</ul></dd></div>
          <div><dt>Direction</dt><dd>{details.direction}</dd></div>
        </dl>
        <div className="actions">
          {details.link && <Link className="button accent" href={details.link.href}>{details.link.label}</Link>}
          <Link className="button" href={"/contact#partnerships"}>Corporate enquiries</Link>
        </div>
      </section>}
      <Link className="button" href="/portfolio">
        All portfolio entities
      </Link>
    </main>
  );
}
