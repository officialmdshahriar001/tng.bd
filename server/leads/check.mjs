import { notifyBatch } from "./notify.mjs";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { handler } from "./intake.cjs";
import { PGlite } from "@electric-sql/pglite";
const db = new PGlite();
await db.exec(await readFile(new URL("schema.sql", import.meta.url), "utf8"));
await db.exec("set role tng_intake");
const save = async (args) =>
  (
    await db.query(
      "select tng_leads.receive($1,$2,$3,$4,$5,$6,$7) result",
      args,
    )
  ).rows[0].result;
const origin = "https://example.test";
const env = {
  LEAD_ORIGIN: origin,
  LEAD_RATE_KEY: "x".repeat(32),
  LEAD_DATABASE_URL: "test",
};
const body = {
  id: randomUUID(),
  name: "Test",
  email: "qa@example.test",
  category: "General",
  message: "Synthetic only",
  consent: true,
};
const send = (data = {}, headers = {}, config = env) =>
  handler(save, config)(
    {
      method: "POST",
      body: { ...body, ...data },
      headers: {
        origin,
        "content-type": "application/json",
        "x-vercel-forwarded-for": "192.0.2.10",
        ...headers,
      },
    },
    {
      setHeader() {},
      status(n) {
        return { end: () => n };
      },
    },
  );
assert.equal(await send({}, {}, {}), 503);
assert.equal(await send({}, { origin: "https://other.test" }), 403);
assert.equal(await send({ consent: false }), 400);
assert.equal(await send({ message: " " }), 400);
assert.equal(await send({ email: "bad" }), 400);
assert.equal(await send({ message: "y".repeat(601) }), 400);
assert.equal(await send(), 201);
assert.equal(await send(), 201);
assert.equal(await send({ message: "changed" }), 409);
await assert.rejects(
  db.query("select * from tng_leads.enquiry"),
  /permission denied/,
);
const decide = (next) =>
  db.query("select tng_leads.decide($1,$2)", [body.id, next]);
await assert.rejects(decide("reviewing"), /permission denied/);
await db.exec("reset role; set role tng_notifier");
assert.equal((await db.query("select * from tng_leads.outbox")).rows.length, 1);
await assert.rejects(
  db.query("select * from tng_leads.enquiry"),
  /permission denied/,
);
await db.exec("reset role; set role tng_ceo");
await assert.rejects(decide("approved"), /Invalid decision/);
for (const status of ["reviewing", "approved", "closed"]) await decide(status);
assert.equal(
  (await db.query("select * from tng_leads.history")).rows.length,
  4,
);
await db.exec("reset role; set role tng_intake");
for (const code of [201, 201, 429])
  assert.equal(await send({ id: randomUUID() }), code);
await db.exec("reset role; set role tng_notifier");
const env2 = {
  LEAD_WEBHOOK: "https://example.test",
  LEAD_WEBHOOK_TOKEN: "mock",
};
let receipts = [];
const mock = async (url, opts) => {
  receipts.push(JSON.parse(opts.body));
  return { ok: true };
};
await notifyBatch(db, env2, mock);
await notifyBatch(db, env2, mock);
assert.equal(receipts.length, 3);
assert.deepEqual(Object.keys(receipts[0]), ["event", "reference"]);
await db.close();
console.log(
  "Intake, duplicate protection, role separation, review, history and rate-limit checks passed",
);
