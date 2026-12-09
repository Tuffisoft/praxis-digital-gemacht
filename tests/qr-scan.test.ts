// Run with: npm test  (Node's built-in test runner, TypeScript types stripped by Node itself)
import { test } from "node:test";
import assert from "node:assert/strict";
import { handleScan, isBotOrPreview, parseScanCode, reportScan, scanTarget } from "../src/lib/qr-scan.ts";

const silent = () => {};
const config = { url: "https://studio-fi.example/", apiKey: "k".repeat(40) };

test("code validation: accepts A–Z, a–z, 0–9, - and _, up to 40 characters", () => {
  assert.equal(parseScanCode("LAGE-01"), "LAGE-01");
  assert.equal(parseScanCode("lage_2026"), "lage_2026");
  assert.equal(parseScanCode("a".repeat(40)), "a".repeat(40));
});

test("code validation: anything else counts as no code", () => {
  for (const raw of [undefined, null, "", "a".repeat(41), "LAGE 01", "LAGE.01", "Lügde", "x/y", "%E0%A4%A", "<script>", "a%20b"]) {
    assert.equal(parseScanCode(raw), undefined, String(raw));
  }
});

test("bots, link previews and HEAD requests are not counted", () => {
  assert.equal(isBotOrPreview("HEAD", "Mozilla/5.0 (iPhone)"), true);
  for (const ua of ["WhatsApp/2.23", "facebookexternalhit/1.1", "Googlebot/2.1", "SkypeUriPreview", "Some crawler", "TelegramBot"]) {
    assert.equal(isBotOrPreview("GET", ua), true, ua);
  }
  assert.equal(isBotOrPreview("GET", "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)"), false);
  assert.equal(isBotOrPreview("GET", null), false);
});

test("the target is the survey with UTM parameters on the same site", () => {
  assert.equal(
    scanTarget("https://praxis-digital-gemacht.de/q/LAGE-01"),
    "https://praxis-digital-gemacht.de/umfrage?utm_source=flyer&utm_medium=print&utm_campaign=winter-aktion",
  );
});

test("door-card codes lead to their own page; other codes to the survey", () => {
  assert.equal(
    scanTarget("https://praxis-digital-gemacht.de/q/CHECK-LAGE", "CHECK-LAGE"),
    "https://praxis-digital-gemacht.de/website-check?utm_source=flyer&utm_medium=print&utm_campaign=website-check&utm_content=CHECK-LAGE",
  );
  assert.equal(
    scanTarget("https://praxis-digital-gemacht.de/q/pilot-01", "pilot-01"),
    "https://praxis-digital-gemacht.de/pilotpraxen?utm_source=flyer&utm_medium=print&utm_campaign=pilotpraxen&utm_content=pilot-01",
  );
  assert.equal(
    scanTarget("https://praxis-digital-gemacht.de/q/FACEBOOK", "FACEBOOK"),
    "https://praxis-digital-gemacht.de/umfrage?utm_source=flyer&utm_medium=print&utm_campaign=winter-aktion&utm_content=FACEBOOK",
  );
});

test("report: sends only eventId, source, code and scannedAt, with the bearer key", async () => {
  let sent: { url: string; init: RequestInit } | undefined;
  const fetchImpl = (async (url: string, init: RequestInit) => {
    sent = { url, init };
    return new Response(JSON.stringify({ ok: true }), { status: 202 });
  }) as unknown as typeof fetch;
  const ok = await reportScan(config, { code: "LAGE-01" }, { fetchImpl, eventId: "evt-12345678", now: new Date("2026-12-03T09:15:00Z"), log: silent });
  assert.equal(ok, true);
  assert.equal(sent?.url, "https://studio-fi.example/api/campaigns/praxis-digital-gemacht-winter-aktion-2026/scans");
  const headers = sent?.init.headers as Record<string, string>;
  assert.equal(headers.Authorization, `Bearer ${config.apiKey}`);
  assert.deepEqual(Object.keys(headers).sort(), ["Authorization", "Content-Type"]);
  assert.deepEqual(JSON.parse(String(sent?.init.body)), { eventId: "evt-12345678", source: "flyer", scannedAt: "2026-12-03T09:15:00.000Z", code: "LAGE-01" });
});

test("report: without a code, no code field is sent", async () => {
  let body = "";
  const fetchImpl = (async (_url: string, init: RequestInit) => {
    body = String(init.body);
    return new Response(null, { status: 202 });
  }) as unknown as typeof fetch;
  await reportScan(config, {}, { fetchImpl, log: silent });
  assert.equal("code" in JSON.parse(body), false);
});

test("Studio Fi down: errors, 5xx, a hang and missing settings all end in false, never a throw", async () => {
  const refused = (async () => { throw new TypeError("fetch failed"); }) as unknown as typeof fetch;
  const error500 = (async () => new Response(null, { status: 500 })) as unknown as typeof fetch;
  const hang = (() => new Promise(() => {})) as unknown as typeof fetch;
  assert.equal(await reportScan(config, {}, { fetchImpl: refused, log: silent }), false);
  assert.equal(await reportScan(config, {}, { fetchImpl: error500, log: silent }), false);
  const started = Date.now();
  assert.equal(await reportScan(config, {}, { fetchImpl: hang, timeoutMs: 50, log: silent }), false);
  assert.ok(Date.now() - started < 1000, "the timeout ends the wait");
  assert.equal(await reportScan({}, {}, { fetchImpl: refused, log: silent }), false);
});

test("Studio Fi down: the redirect still works, without waiting for the report", async () => {
  const tasks: Array<() => Promise<unknown>> = [];
  const request = new Request("https://praxis-digital-gemacht.de/q/LAGE-01", { headers: { "user-agent": "Mozilla/5.0 (iPhone)" } });
  const response = handleScan(request, "LAGE-01", {
    schedule: (task) => tasks.push(task),
    report: async () => { throw new Error("Studio Fi is down"); },
  });
  // The redirect exists before the report has even run.
  assert.equal(response.status, 302);
  assert.equal(response.headers.get("location"), "https://praxis-digital-gemacht.de/umfrage?utm_source=flyer&utm_medium=print&utm_campaign=winter-aktion&utm_content=LAGE-01");
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.equal(response.headers.get("set-cookie"), null);
  assert.equal(tasks.length, 1);
  await assert.doesNotReject(tasks[0]());
});

test("a failing scheduler does not stop the redirect", () => {
  const request = new Request("https://praxis-digital-gemacht.de/q", { headers: { "user-agent": "Mozilla/5.0" } });
  const original = console.error;
  console.error = silent;
  try {
    const response = handleScan(request, undefined, { schedule: () => { throw new Error("no after()"); }, report: async () => true });
    assert.equal(response.status, 302);
  } finally {
    console.error = original;
  }
});

test("bots are redirected but not reported", () => {
  let scheduled = 0;
  const request = new Request("https://praxis-digital-gemacht.de/q/LAGE-01", { headers: { "user-agent": "WhatsApp/2.23" } });
  const response = handleScan(request, "LAGE-01", { schedule: () => { scheduled++; }, report: async () => true });
  assert.equal(response.status, 302);
  assert.equal(scheduled, 0);
});

test("an invalid code is reported as no code", async () => {
  let reported: { code?: string } | undefined;
  const request = new Request("https://praxis-digital-gemacht.de/q/x", { headers: { "user-agent": "Mozilla/5.0" } });
  handleScan(request, "not valid!", { schedule: (task) => { void task(); }, report: async (scan) => { reported = scan; return true; } });
  await new Promise((resolve) => setTimeout(resolve, 0));
  assert.deepEqual(reported, { code: undefined });
});

import { directVisitCode } from "../src/lib/qr-scan.ts";

const visit = (url: string, headers: Record<string, string> = {}, method = "GET") => ({
  method,
  url,
  headers: new Headers(headers),
});
const phone = { "user-agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)", "sec-fetch-site": "none", "sec-fetch-dest": "document", "sec-fetch-mode": "navigate" };

test("direct visits: a scan of the old flyer codes is counted with the page's code", () => {
  assert.equal(directVisitCode(visit("https://praxis-digital-gemacht.de/umfrage", phone)), "DIREKT-UMFRAGE");
  assert.equal(directVisitCode(visit("https://praxis-digital-gemacht.de/umfrage/", phone)), "DIREKT-UMFRAGE");
  assert.equal(directVisitCode(visit("https://praxis-digital-gemacht.de/", phone)), "DIREKT-STARTSEITE");
  assert.equal(directVisitCode(visit("https://praxis-digital-gemacht.de/umfrage", { "user-agent": "Mozilla/5.0" })), "DIREKT-UMFRAGE");
});

test("direct visits: links, /q redirects, other pages, prefetches and bots are not counted", () => {
  const base = "https://praxis-digital-gemacht.de";
  const cases = [
    visit(`${base}/umfrage`, { ...phone, referer: `${base}/` }),
    visit(`${base}/umfrage`, { ...phone, "sec-fetch-site": "same-origin" }),
    visit(`${base}/umfrage`, { ...phone, "sec-fetch-site": "cross-site" }),
    visit(`${base}/umfrage?utm_source=flyer&utm_medium=print&utm_campaign=winter-aktion`, phone),
    visit(`${base}/umfrage?fbclid=abc`, phone),
    visit(`${base}/pakete`, phone),
    visit(`${base}/umfrage`, { ...phone, "sec-purpose": "prefetch" }),
    visit(`${base}/umfrage`, { ...phone, "sec-fetch-dest": "empty", "sec-fetch-mode": "cors" }),
    visit(`${base}/umfrage`, { ...phone, "user-agent": "WhatsApp/2.23" }),
    visit(`${base}/umfrage`, phone, "HEAD"),
    visit(`${base}/umfrage`, phone, "POST"),
  ];
  for (const request of cases) assert.equal(directVisitCode(request), undefined, `${request.method} ${request.url}`);
});

test("a slow first try is retried once with the same event id; a 404 is not retried", async () => {
  const ids: string[] = [];
  let calls = 0;
  const slowThenOk = ((_url: string, init: RequestInit) => {
    calls += 1;
    ids.push(JSON.parse(String(init.body)).eventId);
    return calls === 1 ? new Promise(() => {}) : Promise.resolve(new Response(null, { status: 202 }));
  }) as unknown as typeof fetch;
  assert.equal(await reportScan(config, {}, { fetchImpl: slowThenOk, timeoutMs: 30, log: silent }), true);
  assert.equal(calls, 2);
  assert.equal(ids[0], ids[1]);

  let notFoundCalls = 0;
  const notFound = (async () => {
    notFoundCalls += 1;
    return new Response(null, { status: 404 });
  }) as unknown as typeof fetch;
  const messages: string[] = [];
  assert.equal(await reportScan(config, {}, { fetchImpl: notFound, log: (m) => messages.push(m) }), false);
  assert.equal(notFoundCalls, 1);
  assert.deepEqual(messages, ["[qr-scan] Studio Fi answered 404; scan not reported."]);
});
