# TNG GROUP BD corporate website

Next.js 16 / React 19 / TypeScript. GitHub is the canonical source. The public site reads versioned corporate data at build time. It requires no database, AI account or external application runtime.

## Develop and review

Use Node 22 or newer. Run `npm ci`, `npm run dev`, then `npm run build` for the Vercel build. Run `TNG_STATIC_EXPORT=1 npm run build` for the Vercel static export and `node scripts/validate-export.mjs` to verify canonical routes, SEO metadata, required sections, media and robots rules. `npm audit` checks dependency advisories.

## Content and assets

- `content/corporate.ts` holds positioning, governance, leadership and conceptual architecture. `content/portfolio.ts` holds the portfolio records. `lib/content.ts` supplies public routes, status types, evidence attribution and metadata.
- Status, order and public wording follow the founder’s 9 December 2026 brief. Human review of the underlying source is required before changing a material claim.
- The group and all eight portfolio businesses use founder-supplied artwork. Keep full-size lossless WebP lockups in `public/media/brands` for profile pages and downloads. For larger marks, also export a lossless WebP copy in `cards/` fitted inside 400 × 184 without upscaling, recolouring or changing the aspect ratio. Do not publish the source boards.
- The corporate social preview uses Natural Earth public-domain land geometry. Space Grotesk is self-hosted under the included OFL.
- Primary pages and individual entity profiles are prerendered. Existing /brands, /ventures and /profile URLs retain access to equivalent content with canonical metadata. No admin UI or mutation API is exposed.

## Controlled extensions

The server-only workflow module defines provider-independent AI draft generation and human review, approval and publishing transitions. The private operator command supports OpenAI draft generation. Persistent storage is a future integration. A production adapter must authenticate principals, enforce authorization server-side, compare revision versions, persist immutable content and append the audit event in one transaction. Restore previous content as a new reviewed revision. Apply CSRF validation, secure session cookies and rate limits when authenticated HTTP writes are introduced. Never expose provider credentials to a client or give AI a publishing principal.

Analytics uses a consent-gated adapter, disabled by default. No analytics service is configured. Diagram flows describe design intent.

## Private GPT drafting

Use Node 22.13 or later. In the environment that runs the command, set the secret `OPENAI_API_KEY`, the provider selector `TNG_AI_PROVIDER=openai`, and `TNG_OPENAI_MODEL` to a Responses API model enabled for your project that supports structured outputs. The public website and preview build require none of these settings.

Run a first live check with a non-sensitive brief:

```sh
echo 'Name the operating commercial brand and give its current status.' | npm run --silent ai:draft
```

The command sends the brief and public corporate facts to OpenAI. It prints a JSON draft and references to the records used. A human reviewer verifies those references before approval. Run the command only in a private operator environment and keep briefs free of secrets. Draft generation has no publishing permissions. Run `node --conditions=react-server --experimental-strip-types --test server/openai.test.mjs` for offline verification.

## Release

Review changes on the draft PR and inspect the matching Vercel preview. Review professional and business claims, the privacy policy and website terms with authorized leadership before production; confirm the terms reflect actual operations. Check desktop and mobile navigation, all entities, print output, canonical URLs, sitemap, headers and accessibility. Record the current production deployment before promotion. After approval, merge through the PR and verify the actual response at https://tng.bd against the approved release. To roll back, restore the recorded known-good Vercel production deployment and revert the release commit through a reviewed GitHub PR.
