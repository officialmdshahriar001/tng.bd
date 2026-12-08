import { PageIntro } from "@/components/Pages";
import Link from "next/link";
import { pageMeta } from "@/lib/content";
export const metadata = pageMeta("Corporate updates", "/updates", "Corporate publications and verified announcements from TNG GROUP BD.");
export default function Updates() {
  return (
    <main id="main" className="wrap detail">
      <PageIntro label="Publications" title="Corporate updates.">
        No corporate announcements have been published here yet.
      </PageIntro>
      <Link className="button" href="/corporate-profile">
        Read the corporate profile
      </Link>
    </main>
  );
}
