import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import handler from "../api/leads.js";

const LEAD = { kind: "project", name: "Test Person", phone: "0000000000", email: "test@example.com", message: "Hello" };
const realFetch = globalThis.fetch;
let calls;

const post = async (body, method = "POST") => {
  const res = { headers: {}, setHeader() {}, end(raw) { this.body = JSON.parse(raw); } };
  await handler({ method, body }, res);
  return { status: res.statusCode, ...res.body };
};

beforeEach(() => {
  calls = [];
  process.env.RESEND_API_KEY = "test";
  process.env.LEADS_FROM = "Site <site@example.com>";
  delete process.env.LEADS_TO;
  globalThis.fetch = async (url, init) => {
    calls.push({ url, ...JSON.parse(init.body) });
    return { ok: true, status: 200 };
  };
});
afterEach(() => { globalThis.fetch = realFetch; });

test("emails an enquiry to the studio inbox", async () => {
  assert.deepEqual(await post(LEAD), { status: 200, ok: true });
  assert.deepEqual(calls[0].to, ["admin@pgsgreen.in"]);
  assert.equal(calls[0].reply_to, "test@example.com");
  assert.equal(calls[0].subject, "New project enquiry: Test Person");
  assert.match(calls[0].text, /Phone: 0000000000/);
});

test("LEADS_TO overrides the inbox", async () => {
  process.env.LEADS_TO = "other@example.com";
  await post(LEAD);
  assert.deepEqual(calls[0].to, ["other@example.com"]);
});

test("email is optional for enquiries but required for the newsletter", async () => {
  assert.equal((await post({ ...LEAD, email: "" })).status, 200);
  assert.equal("reply_to" in calls[0], false);
  assert.equal((await post({ kind: "newsletter", email: "a@example.com" })).status, 200);
  assert.equal((await post({ kind: "newsletter" })).status, 422);
});

test("rejects incomplete, malformed and non-POST requests", async () => {
  assert.equal((await post({ ...LEAD, phone: " " })).status, 422);
  assert.equal((await post({ ...LEAD, email: "nope" })).status, 422);
  assert.equal((await post("{bad")).status, 400);
  assert.equal((await post(undefined, "GET")).status, 405);
  assert.equal(calls.length, 0);
});

test("a subject cannot carry line breaks", async () => {
  await post({ ...LEAD, name: "A\r\nBcc: x@example.com" });
  assert.doesNotMatch(calls[0].subject, /[\r\n]/);
});

test("honeypot submissions are dropped", async () => {
  assert.equal((await post({ ...LEAD, website: "spam" })).status, 200);
  assert.equal(calls.length, 0);
});

test("never reports success when the email was not sent", async () => {
  globalThis.fetch = async () => ({ ok: false, status: 403 });
  assert.deepEqual(await post(LEAD), { status: 502, ok: false, error: "send_failed" });
  delete process.env.RESEND_API_KEY;
  assert.equal((await post(LEAD)).status, 503);
});
