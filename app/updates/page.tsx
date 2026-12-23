import { PageIntro } from "@/components/Pages";
import Link from "next/link";
import { pageMeta } from "@/lib/content";
export const metadata = pageMeta("Corporate updates", "/updates", "Corporate publications and verified announcements from TNG GROUP BD.");
export default function Updates() {
  return (
    <main id="main" className="wrap detail">
      <PageIntro label="Publications" title="Corporate updates.">
        On 9 December 2026, TNG GROUP BD launched its independent corporate website with portfolio profiles, governance information and a printable corporate profile.
      </PageIntro>
      <section className="profile-block"><h2>Group and portfolio information</h2>
        <p>Explore the group’s history and the current stage of each business in the <Link className="text-link" href="/portfolio/">portfolio directory</Link>.</p></section>
      <Link className="button" href="/corporate-profile">
        Read the corporate profile
      </Link>
    </main>
  );
}
