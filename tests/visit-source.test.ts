import { test } from "node:test"
import assert from "node:assert/strict"

import { classify } from "../src/lib/visit-source.ts"

const host = "praxis-digital-gemacht.de"

test("a QR or link code wins over everything else", () => {
  assert.equal(classify("?utm_source=flyer&utm_content=facebook", "https://l.facebook.com/", host), "FACEBOOK")
  assert.equal(classify("?utm_source=flyer&utm_content=LAGE-01", "", host), "LAGE-01")
})

test("without a code: utm_source, then the referring site", () => {
  assert.equal(classify("?utm_source=Flyer", "", host), "flyer")
  assert.equal(classify("", "https://lm.facebook.com/l.php?u=x", host), "Facebook")
  assert.equal(classify("", "https://www.instagram.com/", host), "Instagram")
  assert.equal(classify("", "https://www.google.de/", host), "Google")
  assert.equal(classify("", "https://praxis-digital-gemacht.de/", host), "eigene Website")
  assert.equal(classify("", "https://www.example.org/seite", host), "example.org")
})

test("no referrer, or a broken one, counts as direct", () => {
  assert.equal(classify("", "", host), "direkt")
  assert.equal(classify("", "kein-link", host), "direkt")
})
