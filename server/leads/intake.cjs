const { createHmac } = require("node:crypto");
const { isIP } = require("node:net");

function handler(save, env) {
  return async (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    const end = (code) => res.status(code).end();
    if (req.method !== "POST") {
      res.setHeader("Allow", "POST");
      return end(405);
    }
    if (
      !env.LEAD_DATABASE_URL ||
      (env.LEAD_RATE_KEY || "").length < 32 ||
      !env.LEAD_ORIGIN
    )
      return end(503);
    const h = req.headers;
    if (
      h.origin !== env.LEAD_ORIGIN ||
      (h["sec-fetch-site"] && h["sec-fetch-site"] !== "same-origin")
    )
      return end(403);
    if (!/^application\/json(?:;|$)/i.test(h["content-type"] || ""))
      return end(415);
    const ip = h["x-vercel-forwarded-for"];
    if (!ip || !isIP(ip)) return end(503);
    try {
      if (Number(h["content-length"]) > 8192) return end(413);
      let data = req.body;
      if (typeof data === "string") data = JSON.parse(data);
      if (
        !data ||
        typeof data !== "object" ||
        Array.isArray(data) ||
        Object.keys(data).length !== 6 ||
        data.consent !== true
      )
        return end(400);
      let { id, name, email, category, message } = data;
      if (
        ![id, name, email, category, message].every(
          (x) =>
            typeof x === "string" &&
            x.trim() &&
            !/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(x),
        )
      )
        return end(400);
      name = name.trim();
      email = email.trim();
      message = message.trim();
      if (
        !/^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i.test(
          id,
        ) ||
        name.length > 80 ||
        /[\r\n]/.test(name) ||
        email.length > 120 ||
        !/^([^\s@]+)@[^\s@]+\.[^\s@]+$/.test(email) ||
        message.length > 600 ||
        !["General", "Partnership", "Investment", "Technology"].includes(
          category,
        )
      )
        return end(400);
      const digest = (x) =>
        createHmac("sha256", env.LEAD_RATE_KEY).update(x).digest("hex");
      const result = await save([
        id,
        name,
        email,
        category,
        message,
        digest(ip),
        digest(email.toLowerCase()),
      ]);
      return end({ received: 201, conflict: 409, limited: 429 }[result] || 503);
    } catch (e) {
      return end(e instanceof SyntaxError ? 400 : 503);
    }
  };
}
module.exports = { handler };
