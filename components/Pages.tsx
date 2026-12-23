import { Enquiry } from "./Actions";
import Link from "next/link";
import { brands, contact, governance } from "@/lib/content";
import { corporate } from "@/content/corporate";
import { Ecosystem } from "./Ecosystem";
import Portfolio from "./Portfolio";
import { founderProfile, groupMilestones } from "@/content/history";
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
      <section id="history" className="profile-block">
        <h2>Group milestones</h2>
        <ol className="milestones">
          {groupMilestones.map((item) => (
            <li key={item.date}>
              <time dateTime={item.date}>{"displayDate" in item ? item.displayDate : item.date}</time>
              <div><h3>{item.label}</h3><p>{item.detail}</p>
                <a className="text-link" href={item.href}>{item.link}</a>
              </div>
            </li>
          ))}
        </ol>
      </section>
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
            ["Group main office", corporate.mainOffice],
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
        <h2>Founder and leadership</h2>
        <p>{founderProfile.summary} His retail experience informs the design of TNG OS, the group’s digital operating backbone in development.</p>
        <Link className="text-link" href="/leadership/">Read the founder’s biography</Link>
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
          Group main office · {corporate.mainOffice}

        </p>
      </div>
      <section className="profile-block" id="partnerships">
        <h2>Corporate enquiries</h2><Enquiry address={contact}/></section><section className="profile-block"><h2>TECH &amp; GEAR customer support</h2><p>For product availability, orders and service, call <a className="text-link" href="tel:+8801836314795">01836314795</a> or email <a className="text-link" href="mailto:techandgear.ltd@gmail.com">techandgear.ltd@gmail.com</a>.</p></section><section className="profile-block"><h2>Corporate partnership enquiries</h2>
        <p>Choose the subject closest to your proposal. Each option opens your email application with a prepared subject and enquiry outline; no message is sent by this site.</p>
        <div className="partnership-grid">
          {[
            ["Commercial partnerships", "Retail, distribution, technology products and commercial collaboration."],
            ["Technology & AI", "Enterprise workflows, AI assistance, systems integration and development collaboration."],
            ["Creative & consumer brands", "Creative production, apparel and consumer-brand collaboration."],
            ["Strategic & investor correspondence", "Group-level partnerships, venture opportunities and corporate documentation."],
          ].map(([title, detail]) => (
            <article key={title}>
              <h3>{title}</h3><p>{detail}</p>
              <a className="text-link" href={"mailto:" + contact + "?subject=" + encodeURIComponent("TNG GROUP BD — " + title) + "&body=" + encodeURIComponent("Organization:\nContact name and role:\nPortfolio entity of interest:\nProposal summary:\nPreferred next step:\n")}>Prepare enquiry email</a>
            </article>
          ))}
        </div>
        <p>Do not include passwords, payment details or confidential material in an initial enquiry. Enquiries do not establish a partnership or business commitment; any next step requires review and authorization.</p>
        <Link className="text-link" href="/site-information">Privacy information</Link>
      </section>
      <section
        className="contact-map-block"
        aria-labelledby="contact-map-title"
        style={{ display: "grid", gap: "1rem", marginBlock: "2.5rem" }}
      >
        <div>
          <p className="kicker">Bangladesh · Dhaka</p>
          <h2 id="contact-map-title" style={{ marginBottom: "0.8rem" }}>
            TECH &amp; GEAR in Dhaka
          </h2>
          <p style={{ maxWidth: "42rem" }}>
            The main office is in Sreenagar, Munshiganj. This map shows Dhaka for retail context and provides city-level context only; it does not identify a public shop or office address. Learn more about consumer technology retail services on the <Link className="text-link" href="/portfolio/tech-and-gear/">TECH &amp; GEAR profile</Link>.
          </p>
        </div>
        <iframe
          title="OpenStreetMap view of Dhaka, Bangladesh"
          src="https://www.openstreetmap.org/export/embed.html?bbox=90.305%2C23.69%2C90.47%2C23.86&layer=mapnik"
          loading="eager"
          referrerPolicy="no-referrer"
          allowFullScreen
          style={{
            width: "100%",
            height: "clamp(18rem, 38vw, 30rem)",
            border: "1px solid var(--line)",
            background: "var(--tint)",
          }}
        />
        <p className="contact-map-credit" style={{ fontSize: "0.82rem" }}>
          Map data © OpenStreetMap contributors ·{" "}
          <a
            href="https://www.openstreetmap.org/#map=12/23.78/90.39"
            target="_blank"
            rel="noreferrer"
          >
            View the map
          </a>
        </p>
      </section>
      <Link className="button" href="/corporate-profile">
        Read the corporate profile
      </Link>
    </main>
  );
}
