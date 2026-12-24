import { notifyBatch } from "./notify.mjs";
import pg from "pg";
const [action, id, state] = process.argv.slice(2);
const notify = action === "notify";
const connectionString =
  process.env[notify ? "NOTIFIER_DATABASE_URL" : "CEO_DATABASE_URL"];
if (!connectionString) throw Error("Missing operator database connection");
const db = new pg.Client({
  connectionString,
  ssl: { rejectUnauthorized: true },
  connectionTimeoutMillis: 5000,
});
try {
  await db.connect();
  if (action === "list")
    console.table(
      (
        await db.query(
          "select id,created_at,category,status from tng_leads.enquiry where status!='closed' order by created_at",
        )
      ).rows,
    );
  else if (action === "view") {
    for (const table of ["enquiry", "history"])
      console.log(
        JSON.stringify(
          (
            await db.query(
              "select * from tng_leads." + table + " where id=$1 order by 2",
              [id],
            )
          ).rows,
          null,
          2,
        ),
      );
  } else if (action === "decide" && id && state) {
    await db.query("select tng_leads.decide($1,$2)", [id, state]);
    console.log("Decision recorded. No reply sent.");
  } else if (notify) {
    await notifyBatch(db, process.env);
  } else throw Error("Invalid command");
} catch {
  console.error(
    "Check operator permissions, configuration, queue and decision state.",
  );
  process.exitCode = 1;
} finally {
  await db.end();
}
