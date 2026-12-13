import Link from "next/link";
import { PageIntro } from "@/components/Pages";
import { contact, pageMeta } from "@/lib/content";
export const metadata = pageMeta("Website terms of use", "/terms", "Website use, corporate information, brand materials, links and partnership enquiries.");
// Founder/legal review is required before the production release of this policy.
export default function Terms() {
  return <main id="main" className="wrap detail">
    <PageIntro label="Website information" title="Website terms of use.">These terms concern the TNG GROUP BD corporate information website (tng.bd). They do not set the retail sale, service or warranty terms of separate portfolio businesses.</PageIntro>
    <section className="profile-block"><h2>Corporate information</h2>
      <p>Portfolio descriptions and development statuses describe the group’s stated direction and may change. Concept illustrations, future workflows and planned services do not represent guarantees of availability, returns or completed deployments. Check with the office of the CEO for current information.</p>
    </section>
    <section className="profile-block"><h2>Enquiries and authorizations</h2>
      <p>Enquiry links open your email application. Sending an enquiry does not create a contract, investment, partnership or purchase. Material commitments require appropriate authorized review and agreement.</p>
    </section>
    <section className="profile-block"><h2>Brand materials</h2>
      <p>Brand resources are provided for reference. Follow the <Link className="text-link" href="/brand-resources">brand identity guidelines</Link> and seek authorization for external or co-branded use. Do not misrepresent affiliation or endorsement.</p>
    </section>
    <section className="profile-block"><h2>Responsible use and external links</h2>
      <p>Use the website for legitimate informational purposes. Do not attempt to interfere with its operation or gain unauthorized access. External services have their own policies, terms and information.</p>
    </section>
    <section className="profile-block"><h2>Questions and privacy</h2>
      <p>Contact <a className="text-link" href={"mailto:" + contact}>{contact}</a> about these terms or the site. See the <Link className="text-link" href="/site-information">privacy policy</Link> for information about visits and email enquiries.</p>
    </section>
  </main>;
}
