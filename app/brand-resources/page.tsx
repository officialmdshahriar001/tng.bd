import { PageIntro } from "@/components/Pages";
import { Identity } from "@/components/Identity";
import { groupArtwork } from "@/content/identity";
import { brands, pageMeta } from "@/lib/content";
export const metadata = pageMeta("Brand resources", "/brand-resources", "Find the original group and portfolio artwork, colours and corporate typography.");
export default function BrandResources() {
  const assets = [{ name: "TNG GROUP BD", logo: groupArtwork }, ...brands];
  return <main id="main" className="wrap detail">
    <PageIntro label="Corporate identity" title="Brand resources.">Use TNG GROUP BD for group communications and the individual brand artwork when referring to a portfolio business.</PageIntro>
    <section className="profile-block"><h2>Approved artwork</h2>
      <p>Keep each mark’s colours, proportions and lettering intact. TECH &amp; GEAR has its own retail identity.</p>
      <div className="brand-library">{assets.map(({ name, logo }) => logo && <div key={name}>
        <Identity artwork={logo} className="record-logo" alt={name} lazy />
        <a className="text-link" href={logo.src} download>Download {name} artwork</a>
      </div>)}</div></section>
    <section className="profile-block"><h2>Group colours and type</h2>
      <p>White (#FFFFFF) anchors the website, with deep tech black (#0B120F) for text and forest green (#004D26) for headings and actions. Lime (#00FF66 or #90C010) highlights active elements. Corporate headings use Space Grotesk.</p>
    </section>
  </main>;
}
