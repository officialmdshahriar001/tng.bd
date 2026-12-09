import { PageIntro } from "@/components/Pages";
import { contact, pageMeta } from "@/lib/content";
export const metadata = pageMeta("Privacy and site information", "/site-information", "How the corporate website handles page visits, email, maps, portfolio information and accessibility feedback.");
export default function SiteInformation() {
  return <main id="main" className="wrap detail">
    <PageIntro label="Website information" title="Privacy and site use.">This notice covers the TNG GROUP BD corporate website.</PageIntro>
    <section className="profile-block"><h2>Visits, cookies and maps</h2>
      <p>Vercel serves the website and receives technical information needed to deliver a page, including the requested URL and the visitor’s IP address. The corporate application does not set analytics cookies or send events to an analytics provider.</p>
      <p>Loading the Dhaka map on the Contact page connects your browser to OpenStreetMap. Its services handle that request under their own privacy policy.</p>
      <a className="text-link" href="https://osmfoundation.org/wiki/Privacy_Policy">OpenStreetMap Foundation privacy policy</a>
    </section>
    <section className="profile-block"><h2>Email enquiries</h2>
      <p>Email links open your email application. When you send a message, the recipient receives your address and the information you include so they can respond. Send privacy questions to <a className="text-link" href={"mailto:" + contact}>{contact}</a>.</p>
    </section>
    <section className="profile-block"><h2>Using portfolio information</h2>
      <p>Status labels describe each entity’s stage. For product availability, partnership commitments or corporate documentation, contact the relevant business or the office of the CEO.</p>
    </section>
    <section className="profile-block"><h2>Accessibility</h2>
      <p>The site provides keyboard navigation, visible focus indicators and reduced motion support. If you encounter a barrier, include the page address and what you were trying to do.</p>
      <a className="text-link" href={"mailto:" + contact + "?subject=Website%20accessibility"}>Report an accessibility issue</a>
    </section>
  </main>;
}
