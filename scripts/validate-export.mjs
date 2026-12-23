import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const base = "https://tng.bd";
const routes = [
  "/", "/group", "/portfolio", "/technology", "/governance", "/leadership",
  "/corporate-profile", "/contact", "/brand-resources", "/site-information",
  "/terms", "/updates", ...[
    "tech-and-gear", "tng-os", "tng-ait", "tng-outfits", "tng-music",
    "tng-artlab", "tng-foods", "tng-ventures",
  ].map((slug) => "/portfolio/" + slug),
];
const readRoute = (route) => readFileSync(join("out", route, "index.html"), "utf8");
const sitemap = readFileSync("out/sitemap.xml", "utf8");
for (const route of routes) {
  const html = readRoute(route);
  assert.match(html, /<h1[ >]/i, route + ": main heading");
  assert.match(html, /<title>[^<]+<\/title>/i, route + ": metadata title");
  assert.match(html, /name="description" content="[^"]+"/i, route + ": description");
  const escaped = (base + route).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  assert.match(html, new RegExp('rel="canonical" href="' + escaped + '/?"'), route + ": canonical");
  assert(sitemap.includes("<loc>" + base + route + (route === "/" ? "" : "/") + "</loc>"), route + ": sitemap");
}
assert.match(readRoute("/"), /Concept illustration/);
assert.match(readRoute("/leadership"), /Professional timeline/);
assert.match(readRoute("/contact"), /Corporate partnership enquiries/);
assert.match(readRoute("/technology"), /Technical architecture/);
assert.match(readRoute("/brand-resources"), /Brand identity guidelines/);
assert.match(readRoute("/site-information"), /Privacy policy/);
assert.match(readRoute("/terms"), /Website terms of use/);
for (const slug of ["tech-and-gear","tng-os","tng-ait-bd","tng-outfits","tng-music","tng-artlab","tng-foods","tng-ventures","hero"]) {
  assert(existsSync(join("out/media/homepage", slug + ".webp")), "Missing homepage artwork: " + slug);
}
for (const route of routes.filter(path => path.startsWith("/portfolio/"))) {
  const slug = route === "/portfolio/tng-ait" ? "tng-ait-bd" : route.split("/").pop();
  const vector = ["tng-ait-bd","tng-outfits","tng-foods","tng-ventures"].includes(slug);
  const master = "/media/brands/" + slug + (vector ? ".svg" : ".webp");
  const card = vector ? master.replace(".svg","-compact.svg") : slug === "tech-and-gear" ? master : "/media/brands/cards/" + slug + ".webp";
  assert(existsSync(join("out", master)) && existsSync(join("out", card)), slug + ": missing artwork");
  for (const list of ["/", "/portfolio", "/brand-resources", "/group"]) {
    assert(readRoute(list).includes('src="' + card + '"'), list + ": missing card logo for " + slug);
  }
  assert(readRoute(route).includes('src="' + master + '"'), slug + ": profile artwork");
  assert(readRoute("/brand-resources").includes('href="' + master + '"'), slug + ": download");
}
assert(!readRoute("/").includes('<script src="https://cdn.chatzy.ai/'));
assert(readRoute("/contact").includes('tel:+8801836314795'));
const robots = readFileSync("out/robots.txt", "utf8");
if (process.env.VERCEL_ENV === "preview") {
  assert.match(robots, /Disallow: \/(?:\r?\n|$)/);
} else {
  assert.match(robots, /Allow: \/(?:\r?\n|$)/);
}
console.log("Validated " + routes.length + " exported routes, canonical metadata, sitemap, essential sections, homepage media, portfolio logos and robots rules.");
