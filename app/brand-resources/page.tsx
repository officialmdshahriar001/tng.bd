import { Downloads } from "@/components/Actions";
import { PageIntro } from "@/components/Pages";
import { Identity } from "@/components/Identity";
import { groupArtwork } from "@/content/identity";
import { brands, pageMeta } from "@/lib/content";
export const metadata = pageMeta("Brand identity guidelines", "/brand-resources", "Corporate brand identity guidance, approved portfolio marks, palette, typography and use.");
const colours = [
  ["Deep Forest Green", "#0A341E"], ["Lime Green", "#8EE52D"],
  ["White", "#FFFFFF"], ["Deep Tech Black", "#0B120F"],
];
export default function BrandResources() {
  const assets = [{ name: "TNG GROUP BD", logo: groupArtwork }, ...brands];
  return <main id="main" className="wrap detail">
    <PageIntro label="Corporate identity" title="Brand identity guidelines.">Use TNG GROUP BD for group communications and the individual brand artwork when referring to a portfolio business.</PageIntro>
    <section className="profile-block"><h2>Identity hierarchy</h2>
      <dl className="facts">
        <div><dt>Public group identity</dt><dd>TNG GROUP BD</dd></div>
        <div><dt>Corporate entity</dt><dd>TNG BD LTD (text only)</dd></div>
        <div><dt>Master tagline</dt><dd>Together for a Smarter Tomorrow</dd></div>
        <div><dt>Portfolio businesses</dt><dd>Use each approved brand name and descriptor; do not assign the group tagline to a sub-brand lockup.</dd></div>
      </dl>
    </section>
    <section className="profile-block"><h2>Brand artwork</h2>
      <p>Use the original marks with their colours, aspect ratios and lettering intact. Leave clear space around each mark; do not redraw, stretch, recolour or add unapproved effects. Placement must retain legibility and contrast.</p>
      <div className="brand-library">{assets.map(({ name, logo }) => <div key={name}>
        {logo ? <><Identity artwork={logo} className="record-logo" alt={name} compact lazy />
        <a className="text-link" href={process.env.NEXT_PUBLIC_EXPORT_MEDIA === "1" ? logo.src.replace("tng-artlab.webp","tng-artlab-original.webp") : logo.src} download>Download {name} artwork</a><Downloads src={logo.src}/></> :
        <><strong>{name}</strong><p>Official logo pending. Use the approved brand name as text.</p></>}
      </div>)}</div>
    </section>
    <section className="profile-block"><h2>Group colours and typography</h2>
      <p>White or a light background anchors the corporate experience. Forest green signals group identity; lime is an accent for prominent actions. Use dark text for legibility, not lime body copy on white.</p>
      <div className="identity-swatches">{colours.map(([name, value]) => <div key={value}>
        <span aria-hidden="true" className="identity-swatch" style={{backgroundColor:value}} />
        <strong>{name}</strong><p>{value}</p>
      </div>)}</div>
      <p>Corporate headings use Space Grotesk; supporting text uses the system sans-serif. TECH &amp; GEAR retains its approved retail identity and its distinct green and lime logo artwork.</p>
    </section>
    <section className="profile-block"><h2>Use in public communications</h2>
      <ul className="inline-scope"><li>State actual operating and development status; do not imply planned businesses are trading.</li><li>Use authentic approved brand assets and label concept imagery as illustrative.</li><li>Do not imply endorsement, investment or partnership without authorization.</li><li>Request permission before creating new variations or external co-branded materials.</li></ul>
    </section>
  </main>;
}
