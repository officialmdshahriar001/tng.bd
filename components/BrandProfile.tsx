import Link from "next/link";
import { retailShowroom } from "@/content/history";
import { Identity } from "./Identity";
import type { Brand } from "@/lib/content";
import { StatusLabel } from "./Portfolio";
export function BrandProfile({ brand: b }: { brand: Brand }) {
  return (
    <main id="main" className={"wrap detail brand-detail " + b.slug}>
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
      <div className="profile-block">
        <h2>{b.tagline || "Portfolio role"}</h2>
        <p>{b.description}</p>
      </div>
      <section className="profile-block">
        <h2>{b.profile.title}</h2>
        <p>{b.profile.body}</p>
      </section>
      {b.slug === "tech-and-gear" && (
        <section className="profile-block">
          <p className="kicker">Dhaka showroom</p>
          <h2>Visit TECH &amp; GEAR</h2>
          <p>Founded by MD Shahriar in 2023, TECH &amp; GEAR serves customers at its Bashundhara City showroom.</p>
          <address>{retailShowroom.location}</address>
          <p>{retailShowroom.services}</p>
          <a className="text-link" href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(retailShowroom.location)}>Search for the showroom on Maps</a>
        </section>
      )}
      <div className="profile-block">
        <h2>Areas of focus</h2>
        <ul className="focus-list">
          {b.focus.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </div>
      <Link className="button" href="/portfolio">
        All portfolio entities
      </Link>
    </main>
  );
}
