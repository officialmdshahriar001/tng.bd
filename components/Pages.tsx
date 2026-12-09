import Link from "next/link";
import { brands, contact, governance } from "@/lib/content";
import { corporate } from "@/content/corporate";
import { Ecosystem } from "./Ecosystem";
import Portfolio from "./Portfolio";
import { PrintButton } from "./PrintButton";

export function PageIntro({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="page-intro">
      <p className="kicker">{label}</p>
      <h1>{title}</h1>
      {children && <p className="lead">{children}</p>}
    </div>
  );
}
export function Group() {
  return (
    <main id="main" className="wrap detail">
      <PageIntro label="The group" title="Group architecture.">
        TNG GROUP BD brings distinct businesses together under TNG BD LTD. Each
        entity has a defined role and a visible development status.
      </PageIntro>
      <Ecosystem />
      <div id="foundation" className="editorial-list">
        {[
          [
            "Corporate entity",
            "TNG BD LTD",
            "The corporate foundation for group governance, leadership and strategic decisions.",
          ],
          [
            "Operating brand",
            "TECH & GEAR",
            "The group’s commercial foundation in consumer electronics, accessories and technology services.",
          ],
          [
            "Technology backbone",
            "TNG OS",
            "A shared operating system in development for business workflows and accountable automation.",
          ],
          [
            "Strategic arm",
            "TNG VENTURES",
            "Portfolio direction and venture development across the group.",
          ],
        ].map(([label, name, desc]) => (
          <article key={name}>
            <p className="kicker">{label}</p>
            <div>
              <h2>{name}</h2>
              <p>{desc}</p>
            </div>
          </article>
        ))}
      </div>
      <Link className="button accent" href="/portfolio">
        Explore the portfolio
      </Link>
    </main>
  );
}
export function PortfolioPage() {
  return (
    <main id="main" className="wrap detail">
      <PageIntro label="Group portfolio" title="Portfolio directory.">
        Explore the eight entities in the TNG GROUP BD portfolio by their
        current role and status.
      </PageIntro>
      <Portfolio />
    </main>
  );
}
export function Profile() {
  return (
    <main id="main" className="wrap detail print-profile">
      <PageIntro label="Corporate / investor profile" title="TNG GROUP BD">
        A Bangladesh-focused group developing businesses across commerce,
        technology, AI and the creative industries.
      </PageIntro>
      <PrintButton />
      <section className="profile-block">
        <h2>Corporate structure</h2>
        <dl className="facts">
          {[
            ["Public group identity", "TNG GROUP BD"],
            ["Corporate entity", "TNG BD LTD"],
            ["Main office", corporate.mainOffice],
            ["Founder & CEO", "MD Shahriar"],
            ["Technology backbone", "TNG OS · In development"],
            ["Operating brand", "TECH & GEAR"],
          ].map(([l, v]) => (
            <div key={l}>
              <dt>{l}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="profile-block">
        <h2>Mission and vision</h2>
        <p>{corporate.mission}</p>
        <p>{corporate.vision}</p>
      </section>
      <section className="profile-block">
        <h2>Portfolio status</h2>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Entity</th>
                <th>Role</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {brands.map((b) => (
                <tr key={b.slug}>
                  <th scope="row">{b.name}</th>
                  <td>{b.role}</td>
                  <td>{b.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="profile-block">
        <h2>Technology and strategic direction</h2>
        <p>
          TNG OS is being developed as the shared digital operating backbone.
          TNG AIT BD focuses on responsible AI and automation. Planned creative
          and consumer initiatives extend the portfolio under human oversight.
        </p>
      </section>
      <section className="profile-block">
        <h2>Governance</h2>
        <p>
          {governance} Material business and production decisions require human
          approval.
        </p>
        <p>
          Corporate enquiries · <a href={"mailto:" + contact}>{contact}</a>
        </p>
      </section>
    </main>
  );
}
export function Contact() {
  return (
    <main id="main" className="wrap detail">
      <PageIntro label="Corporate contact" title="Contact the group.">
        For corporate enquiries, partnerships and investor correspondence,
        contact the office of the founder and CEO.
      </PageIntro>
      <div className="contact-panel">
        <p className="kicker">Office of the CEO</p>
        <a className="contact-email" href={"mailto:" + contact}>
          {contact}
        </a>
        <p>
          MD Shahriar · TNG BD LTD
          <br />
          {corporate.mainOffice}
        </p>
      </div>
      <section className="profile-block"><h2>Main office</h2><address>{corporate.mainOffice}</address><a href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(corporate.mainOffice)}>Search address on map</a></section>
      <Link className="button" href="/corporate-profile">
        Read the corporate profile
      </Link>
    </main>
  );
}
