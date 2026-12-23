/* Emails each enquiry to the studio through Resend.
   Vercel serves this file at /api/leads; vite.config.js mounts it in development.

   Environment: RESEND_API_KEY and LEADS_FROM (a sender on a domain verified in
   Resend). LEADS_TO is optional and defaults to the studio inbox. */

const FIELDS = {
  name: ["Name", 120],
  phone: ["Phone", 40],
  email: ["Email", 200],
  project_type: ["Project type", 100],
  location: ["Location", 200],
  budget: ["Budget", 100],
  message: ["Message", 4000],
};
const SUBJECTS = {
  contact: "Website enquiry",
  project: "New project enquiry",
  newsletter: "Newsletter subscription",
};
const EMAIL = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;
const MAX_BODY = 20_000;

const reply = (res, status, body) => {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(body));
};

const readBody = async (req) => {
  if (req.body !== undefined) return typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > MAX_BODY) throw new Error("Body too large");
  }
  return JSON.parse(raw);
};

export default async function handler(req, res) {
  if (req.method !== "POST") return reply(res, 405, { ok: false, error: "method_not_allowed" });

  let body;
  try {
    body = await readBody(req);
  } catch {
    body = null;
  }
  if (!body || typeof body !== "object") return reply(res, 400, { ok: false, error: "bad_request" });

  // Honeypot: tell the bot it worked and send nothing.
  if (body.website) return reply(res, 200, { ok: true });

  const kind = Object.hasOwn(SUBJECTS, body.kind) ? body.kind : "contact";
  const lead = {};
  for (const [key, [, max]] of Object.entries(FIELDS)) {
    lead[key] = typeof body[key] === "string" ? body[key].trim().slice(0, max) : "";
  }

  const emailOk = EMAIL.test(lead.email);
  const complete = kind === "newsletter" ? emailOk : lead.name && lead.phone && (!lead.email || emailOk);
  if (!complete) return reply(res, 422, { ok: false, error: "invalid_fields" });

  const { RESEND_API_KEY, LEADS_FROM, LEADS_TO = "admin@pgsgreen.in" } = process.env;
  if (!RESEND_API_KEY || !LEADS_FROM) {
    console.error("Enquiry not sent: RESEND_API_KEY or LEADS_FROM is not set.");
    return reply(res, 503, { ok: false, error: "not_configured" });
  }

  const who = (lead.name || lead.email).replace(/\s+/g, " ");
  const text = Object.entries(FIELDS)
    .filter(([key]) => lead[key])
    .map(([key, [label]]) => `${label}: ${lead[key]}`)
    .join("\n");

  try {
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: LEADS_FROM,
        to: [LEADS_TO],
        subject: `${SUBJECTS[kind]}: ${who}`,
        text,
        ...(emailOk && { reply_to: lead.email }),
      }),
    });
    if (!sent.ok) throw new Error(`Resend responded ${sent.status}`);
  } catch (err) {
    console.error("Enquiry not sent:", err.message);
    return reply(res, 502, { ok: false, error: "send_failed" });
  }
  return reply(res, 200, { ok: true });
}
