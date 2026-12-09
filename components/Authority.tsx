import {
  aiRoles,
  authorityModel,
  corporate,
  governanceMatrix,
  technologyFlow,
} from "@/content/corporate";
import { founderProfile } from "@/content/history";
import { PageIntro } from "./Pages";
import Link from "next/link";
export function Governance() {
  return (
    <main id="main" className="wrap detail">
      <PageIntro label="Corporate governance" title="The operating idea.">
        {corporate.doctrine}
      </PageIntro>
      <h2>Human authority</h2>
      <p className="lead">
        TNG BD retains final control over material decisions. AI supports the
        decision. Authorized systems execute it.
      </p>
      <ul className="focus-list">
        {corporate.authority.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      <div className="profile-block">
        <h2>Decision workflow</h2>
        <ol className="steps">
          {authorityModel.map(([n, d]) => (
            <li key={n}>
              <strong>{n}</strong>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="profile-block">
        <h2>Governance matrix</h2>
        <p>
          These principles guide the design of future systems and the review of
          corporate actions.
        </p>
        <div
          className="table-scroll"
          role="region"
          aria-label="Governance principles"
          tabIndex={0}
        >
          <table>
            <thead>
              <tr>
                {[
                  "Principle",
                  "Purpose",
                  "System control",
                  "Human control",
                ].map((x) => (
                  <th key={x}>{x}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {governanceMatrix.map(([p, ...rest]) => (
                <tr key={p}>
                  <th scope="row">{p}</th>
                  {rest.map((x) => (
                    <td key={x}>{x}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
export function TechPage() {
  return (
    <main id="main" className="wrap detail">
      <PageIntro label="Technology · In development" title="TNG OS.">
        TNG OS is being developed as the shared digital operating backbone of
        the ecosystem.
      </PageIntro>
      <div className="profile-block">
        <h2>Conceptual architecture</h2>
        <p>
          The proposed flow places human approval before execution, with an
          audit record at the end.
        </p>
        <ol className="pipeline">
          {technologyFlow.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ol>
      </div>
      <div className="profile-block">
        <h2>AI governance architecture</h2>
        <p>
          These conceptual roles describe how a coordinated intelligence layer
          could support human operators. Select a role to explore its remit.
        </p>
        <div className="role-grid">
          {aiRoles.map(([n, d]) => (
            <details key={n}>
              <summary>{n}</summary>
              <p>{d}</p>
            </details>
          ))}
        </div>
      </div>
      <section className="profile-block">
        <h2>One workflow in the website repository</h2>
        <p>The corporate website includes a private drafting command. It gives the configured AI provider a brief and approved portfolio records, then returns draft text and references for a human reviewer. The public repository documents the command and includes an offline test of its review boundary.</p>
        <a className="text-link" href="https://github.com/officialmdshahriar001/tng.bd#private-gpt-drafting">Read the drafting workflow and its limits</a>
      </section>
      <div className="profile-block">
        <h2>Future business layer</h2>
        <p>
          Provider-independent AI services, workflow automation and content
          management sit behind approval policy. Corporate publishing requires
          evidence review and human authorization.
        </p>
        <Link className="button" href="/governance">
          Explore governance
        </Link>
      </div>
    </main>
  );
}
export function Leadership() {
  return (
    <main id="main" className="wrap detail">
      <PageIntro label="Group leadership" title={corporate.founder.name}>
        {corporate.founder.title}
      </PageIntro>
      <section className="profile-block founder-story">
        <h2>From the shop floor to group leadership</h2>
        {founderProfile.biography.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <a className="text-link" href={founderProfile.linkedIn}>MD Shahriar on LinkedIn</a>
      </section>
      <section className="profile-block">
        <h2>Leadership remit</h2>
        <p>
          The founder shapes business direction, systems architecture and
          creative strategy across TNG GROUP BD. Final authority for material
          corporate decisions remains with human leadership.
        </p>
        <ul className="focus-list">
          {corporate.founder.areas.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </section>
      <Link className="button" href="/contact">
        Contact the office of the CEO
      </Link>
    </main>
  );
}
