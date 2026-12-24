const { Pool } = require("pg");
const { handler } = require("../server/leads/intake.cjs");
let db;
module.exports = handler(async (values) => {
  db ??= new Pool({
    connectionString: process.env.LEAD_DATABASE_URL,
    max: 2,
    connectionTimeoutMillis: 4000,
    query_timeout: 6000,
    ssl: { rejectUnauthorized: true },
  });
  const { rows } = await db.query(
    "select tng_leads.receive($1,$2,$3,$4,$5,$6,$7) as result",
    values,
  );
  return rows[0].result;
}, process.env);
