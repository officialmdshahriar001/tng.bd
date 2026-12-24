export async function notifyBatch(db, env, request = fetch) {
  const url = new URL(env.LEAD_WEBHOOK);
  if (url.protocol !== "https:" || !env.LEAD_WEBHOOK_TOKEN)
    throw Error("Missing notification settings");
  let failed = false;
  const jobs =
    await db.query(`update tng_leads.outbox set due=now()+interval '10 minutes',attempts=attempts+1
    where id in (select id from tng_leads.outbox where delivered is null and attempts<6 and due<=now() order by due limit 10 for update skip locked) returning id`);
  for (const job of jobs.rows) {
    try {
      const response = await request(url, {
        method: "POST",
        redirect: "error",
        signal: AbortSignal.timeout(5000),
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + env.LEAD_WEBHOOK_TOKEN,
          "Idempotency-Key": job.id,
        },
        body: JSON.stringify({
          event: "enquiry.awaiting_review",
          reference: job.id,
        }),
      });
      if (!response.ok) throw Error();
      await db.query(
        "update tng_leads.outbox set delivered=now() where id=$1",
        [job.id],
      );
    } catch {
      console.error("Internal alert failed");
      failed = true;
    }
  }
  if (
    (
      await db.query(
        "select 1 from tng_leads.outbox where attempts>=6 and delivered is null limit 1",
      )
    ).rowCount
  )
    throw Error("Alert requires inspection");
  if (failed) throw Error("Delivery incomplete");
}
