// Run with: npm test  (Node's built-in test runner, TypeScript types stripped by Node itself)
import { test } from "node:test";
import assert from "node:assert/strict";
import { enquiryBody, enquiryChannel, reportEnquiry } from "../src/lib/crm-enquiry.ts";
import { adVisit } from "../src/lib/qr-scan.ts";

const silent = () => {};
const config = { url: "https://studio-fi.example/", apiKey: "k".repeat(40) };

test("channel: a tracked link wins over the visitor's answer", () => {
  assert.deepEqual(enquiryChannel({ utmSource: "ig", utmContent: "video-1", heardFrom: "google" }), { source: "instagram", code: "video-1" });
  assert.deepEqual(enquiryChannel({ utmSource: "flyer", utmMedium: "print", heardFrom: "instagram" }), { source: "flyer" });
  assert.deepEqual(enquiryChannel({ utmSource: "", heardFrom: "referral" }), { source: "referral" });
  assert.deepEqual(enquiryChannel({ utmSource: "unknown-site", heardFrom: "" }), {});
  assert.deepEqual(enquiryChannel({ heardFrom: "<script>" }), {});
  // An invalid ad name is dropped, the channel kept.
  assert.deepEqual(enquiryChannel({ utmSource: "facebook", utmContent: "a b" }), { source: "facebook" });
});

test("body: brand, campaign and only the filled fields are sent", () => {
  const body = enquiryBody(
    { form: "pilot", practice: "Physio am Markt, Lemgo", phone: "05261 1", source: "flyer", message: "  " },
    { ...config, campaign: "" },
    "evt-12345678",
  );
  assert.equal(body.brand, "PRAXIS_DIGITAL_GEMACHT");
  assert.equal(body.campaign, "praxis-digital-gemacht-winter-aktion-2026");
  assert.equal(body.name, "Physio am Markt, Lemgo");
  assert.equal(body.company, "Physio am Markt, Lemgo");
  assert.equal(body.phone, "05261 1");
  assert.equal(body.source, "flyer");
  assert.equal("email" in body, false);
  assert.equal("message" in body, false);
});

test("report: posts to /api/enquiries with the key, retries a 5xx once with the same event id", async () => {
  const calls: { url: string; auth: string | null; body: Record<string, string> }[] = [];
  let answer = 503;
  const fetchImpl = (async (url: string, init: RequestInit) => {
    calls.push({ url, auth: new Headers(init.headers).get("authorization"), body: JSON.parse(String(init.body)) });
    const status = answer;
    answer = 201;
    return new Response(null, { status });
  }) as unknown as typeof fetch;
  const ok = await reportEnquiry(config, { form: "kontakt", name: "Anna", email: "anna@example.de" }, { fetchImpl, log: silent });
  assert.equal(ok, true);
  assert.equal(calls.length, 2);
  assert.equal(calls[0].url, "https://studio-fi.example/api/enquiries");
  assert.equal(calls[0].auth, `Bearer ${config.apiKey}`);
  assert.equal(calls[0].body.eventId, calls[1].body.eventId);
});

test("report: a 400 is not retried, and nothing throws without configuration", async () => {
  let count = 0;
  const fetchImpl = (async () => {
    count += 1;
    return new Response(null, { status: 400 });
  }) as unknown as typeof fetch;
  assert.equal(await reportEnquiry(config, { form: "kontakt", name: "A", email: "a@b.de" }, { fetchImpl, log: silent }), false);
  assert.equal(count, 1);
  assert.equal(await reportEnquiry({}, { form: "kontakt", name: "A" }, { log: silent }), false);
});

const visit = (url: string, headers: Record<string, string> = {}) =>
  adVisit({ method: "GET", url, headers: new Headers(headers) });

test("ad visits: counted per channel with the ad name; flyers, prefetches and bots are not", () => {
  assert.deepEqual(visit("https://p.de/?utm_source=instagram&utm_medium=paid&utm_content=video-1&fbclid=abc"), { source: "instagram", code: "video-1" });
  assert.deepEqual(visit("https://p.de/pakete?utm_source=FB"), { source: "facebook" });
  assert.equal(visit("https://p.de/umfrage?utm_source=flyer&utm_medium=print"), undefined);
  assert.equal(visit("https://p.de/?utm_source=instagram&utm_medium=print"), undefined);
  assert.equal(visit("https://p.de/?utm_source=somewhere"), undefined);
  assert.equal(visit("https://p.de/?utm_source=instagram", { "next-router-prefetch": "1" }), undefined);
  assert.equal(visit("https://p.de/?utm_source=instagram", { "user-agent": "facebookexternalhit/1.1" }), undefined);
  assert.equal(visit("https://p.de/?utm_source=instagram", { "sec-fetch-dest": "image" }), undefined);
  assert.equal(adVisit({ method: "HEAD", url: "https://p.de/?utm_source=instagram", headers: new Headers() }), undefined);
});
