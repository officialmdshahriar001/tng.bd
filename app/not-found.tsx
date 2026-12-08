import Link from "next/link";
import { PageIntro } from "@/components/Pages";
export default function NotFound() {
  return (
    <main id="main" className="wrap detail">
      <PageIntro label="404" title="Page not found.">
        This page is unavailable. You can return to the group overview.
      </PageIntro>
      <Link className="button accent" href="/">
        Return home
      </Link>
    </main>
  );
}
