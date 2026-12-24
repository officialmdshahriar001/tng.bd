# Corporate enquiry pilot

Default is email only. The site must retain its fallback until a staging submission completes end to end. Run npm ci and node server/leads/check.mjs to test in ephemeral PostgreSQL (PGlite) with a mock webhook.

## Isolated setup

Use a dedicated, access-restricted PostgreSQL database. Apply schema.sql once as migration owner. Grant tng_intake, tng_ceo and tng_notifier to three different authenticated logins. Never grant schema owner or superuser privileges to these logins. Restrict the CEO login to the approved reviewer and use an MFA protected operator environment. Keep all database URLs server-side with verified TLS and no sslmode overrides. Do not expose the schema through a data API.

Set LEAD_DATABASE_URL to the intake login only, LEAD_RATE_KEY to an independent random secret of 32 bytes or more and LEAD_ORIGIN to the exact HTTPS origin without trailing slash. The endpoint relies on Vercel's trusted client IP header. Limit requests at the edge too. NEXT_PUBLIC_LEAD_INTAKE=1 enables the form and notice at build time. Test the deployed POST path, origin and real proxy header with synthetic data before production. Quotas are five attempts per IP or email per UTC database hour. Set the DB timezone to UTC. Require a documented retention policy, restore test and approved privacy copy before collecting real data. Delete expired enquiries using a separate maintenance identity. History and queued alerts cascade. Clean expired quota rows daily during idle periods.

## CEO review

Use CEO_DATABASE_URL only in the private operator environment.
Run node server/leads/operator.mjs followed by one of these arguments.

- list
- view UUID
- decide UUID reviewing
- decide UUID approved or decide UUID declined
- decide UUID closed

Treat content as untrusted. Approval records an internal decision only. No automatic outbound reply, agreement, payment or publishing occurs.

## Internal alerts

Run node server/leads/operator.mjs notify every five minutes on a private scheduler with NOTIFIER_DATABASE_URL, LEAD_WEBHOOK (approved internal HTTPS receiver), LEAD_WEBHOOK_TOKEN. Never put operator or notifier credentials on the public site. The receiver should deduplicate by Idempotency-Key. Delivery is at least once with ten-minute retry intervals and a six-attempt cap. Alert on nonzero exit. Inspect failed rows before manually requeuing. No contact fields go into alert bodies. Do not log request bodies or secrets.

To suspend intake, revoke the intake login and redeploy without the public flag. Preserve existing records and audit history under the approved retention policy.
