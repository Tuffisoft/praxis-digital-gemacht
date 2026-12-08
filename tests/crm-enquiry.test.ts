import assert from "node:assert/strict"
import { test } from "node:test"

import { CRM_BRAND, enquiryBody, reportEnquiry } from "../src/lib/crm-enquiry.ts"

const config = { url: "https://studio.example/", apiKey: "k".repeat(40) }
const quiet = () => {}

function fakeFetch(responses: Array<number | "throw">) {
  const calls: { url: string; init: RequestInit }[] = []
  const impl = (async (url: string, init: RequestInit) => {
    calls.push({ url, init })
    const next = responses.shift() ?? 200
    if (next === "throw") throw new TypeError("fetch failed")
    return new Response("{}", { status: next })
  }) as unknown as typeof fetch
  return { impl, calls }
}

test("body has brand, form and only filled fields", () => {
  const body = enquiryBody({ form: "kontakt", name: " Anna ", email: "a@b.de", phone: " ", company: "" }, "evt_12345678")
  assert.deepEqual(body, { eventId: "evt_12345678", brand: CRM_BRAND, form: "kontakt", name: "Anna", email: "a@b.de" })
})

test("name falls back to the practice, then to a placeholder", () => {
  assert.equal(enquiryBody({ form: "pilotpraxis", company: "Praxis Lage", phone: "1" }, "evt_12345678").name, "Praxis Lage")
  assert.equal(enquiryBody({ form: "pilotpraxis", phone: "1" }, "evt_12345678").name, "ohne Namen")
})

test("posts to /api/enquiries with the bearer key", async () => {
  const { impl, calls } = fakeFetch([200])
  const ok = await reportEnquiry(config, { form: "kontakt", name: "Anna", email: "a@b.de" }, { fetchImpl: impl, log: quiet })
  assert.equal(ok, true)
  assert.equal(calls.length, 1)
  assert.equal(calls[0].url, "https://studio.example/api/enquiries")
  assert.equal((calls[0].init.headers as Record<string, string>).Authorization, `Bearer ${config.apiKey}`)
})

test("retries once on 5xx and network errors with the same event id", async () => {
  const { impl, calls } = fakeFetch([503, 200])
  assert.equal(await reportEnquiry(config, { form: "kontakt", name: "A", email: "a@b.de" }, { fetchImpl: impl, log: quiet }), true)
  assert.equal(calls.length, 2)
  const ids = calls.map((c) => JSON.parse(String(c.init.body)).eventId)
  assert.equal(ids[0], ids[1])

  const failing = fakeFetch(["throw", "throw"])
  assert.equal(await reportEnquiry(config, { form: "kontakt", name: "A", email: "a@b.de" }, { fetchImpl: failing.impl, log: quiet }), false)
  assert.equal(failing.calls.length, 2)
})

test("does not retry a 400", async () => {
  const { impl, calls } = fakeFetch([400, 200])
  assert.equal(await reportEnquiry(config, { form: "kontakt", name: "A", email: "a@b.de" }, { fetchImpl: impl, log: quiet }), false)
  assert.equal(calls.length, 1)
})

test("sends nothing without config or without email and phone", async () => {
  const { impl, calls } = fakeFetch([200])
  assert.equal(await reportEnquiry({}, { form: "kontakt", name: "A", email: "a@b.de" }, { fetchImpl: impl, log: quiet }), false)
  assert.equal(await reportEnquiry(config, { form: "kontakt", name: "A" }, { fetchImpl: impl, log: quiet }), false)
  assert.equal(calls.length, 0)
})

test("gives up after a timeout and a second timeout", async () => {
  const hanging = (() => new Promise(() => {})) as unknown as typeof fetch
  const ok = await reportEnquiry(config, { form: "kontakt", name: "A", email: "a@b.de" }, { fetchImpl: hanging, timeoutMs: 20, log: quiet })
  assert.equal(ok, false)
})
