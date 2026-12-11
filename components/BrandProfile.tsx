import Link from "next/link";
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
