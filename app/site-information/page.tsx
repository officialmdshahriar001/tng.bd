import Link from "next/link";
import { PageIntro } from "@/components/Pages";
import { contact, pageMeta } from "@/lib/content";
export const metadata = pageMeta("Privacy policy and site information", "/site-information", "How the corporate website handles page visits, email, maps, portfolio information and accessibility feedback.");
export default function SiteInformation() {
  return <main id="main" className="wrap detail">
    <PageIntro label="Website information" title="Privacy policy.">This notice describes how this corporate website works and how enquiries are handled. It applies to tng.bd, not separate portfolio websites.</PageIntro>
    <section className="profile-block"><h2>Visits, cookies and maps</h2>
      <p>Vercel serves the website and receives technical information needed to deliver a page, including the requested URL and the visitor’s IP address. Optional Vercel Web Analytics starts only if you choose Allow analytics in the footer. It measures page views until you reload or leave the site. Stop analytics & reload ends collection and resets your choice. Do Not Track and Global Privacy Control prevent activation. The site sends page paths without query strings or fragments. Vercel may process referrer, browser, device and approximate location information. This feature sets no analytics cookies. Hosting and linked external services may process technical data under their own policies.</p>
      <p>Loading the Dhaka map on the Contact page connects your browser to OpenStreetMap. Its services handle that request under their own privacy policy.</p>
      <a className="text-link" href="https://osmfoundation.org/wiki/Privacy_Policy">OpenStreetMap Foundation privacy policy</a>
    </section>
    <section className="profile-block"><h2>Email enquiries and information you provide</h2>
      {process.env.NEXT_PUBLIC_LEAD_INTAKE==="1" && <p>When you select Send enquiry, we store your name, email address, topic and message for internal review and follow-up. We record review decisions and use temporary coded email and network identifiers to limit abuse. Internal alerts contain a reference only. You can request correction or deletion by emailing {contact}.</p>}
      <p>Email links open your email application. When you send a message, the recipient receives your address and the information you include so they can respond. Provide only information relevant to your enquiry. Please do not include passwords, payment details or confidential documents in an initial message. Send privacy questions, including requests to review or correct information you provided, to <a className="text-link" href={"mailto:" + contact}>{contact}</a>.</p>
    </section>
    <section className="profile-block"><h2>Using portfolio information</h2>
      <p>Status labels describe each entity’s stage. For product availability, partnership commitments or corporate documentation, contact the relevant business or the office of the CEO.</p>
    </section>
    <section className="profile-block"><h2>Website and external services</h2>
      <p>This site presents corporate information and uses links to open external websites. Separate services, including email providers and portfolio websites, operate under their own notices. See the <Link className="text-link" href="/terms">website terms of use</Link> for guidance on this corporate site.</p>
    </section>
    <section className="profile-block"><h2>Accessibility</h2>
      <p>The site provides keyboard navigation, visible focus indicators and reduced motion support. If you encounter a barrier, include the page address and what you were trying to do.</p>
      <a className="text-link" href={"mailto:" + contact + "?subject=Website%20accessibility"}>Report an accessibility issue</a>
    </section>
  </main>;
}
