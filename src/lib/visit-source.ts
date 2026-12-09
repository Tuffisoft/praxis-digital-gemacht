/**
 * Where this visit came from, for analytics events: worked out once per page load from the
 * landing URL and the referrer, kept only in memory (nothing stored on the device).
 *
 * - a QR or link code (utm_content, e.g. "FACEBOOK", "LAGE-01") wins,
 * - then utm_source (e.g. "flyer"),
 * - then the referring site (Facebook, Instagram, Google, another site, or our own site),
 * - otherwise "direkt" (typed in, bookmark, or an app that hides the referrer).
 */
let source: string | undefined

export function visitSource(): string {
  if (source) return source
  if (typeof window === "undefined") return "unbekannt"
  source = classify(window.location.search, document.referrer, window.location.host)
  return source
}

export function classify(search: string, referrer: string, ownHost: string): string {
  const params = new URLSearchParams(search)
  const code = params.get("utm_content")?.trim()
  if (code) return code.slice(0, 40).toUpperCase()
  const utm = params.get("utm_source")?.trim()
  if (utm) return utm.slice(0, 40).toLowerCase()
  if (!referrer) return "direkt"
  let host: string
  try {
    host = new URL(referrer).host.toLowerCase()
  } catch {
    return "direkt"
  }
  if (host === ownHost.toLowerCase()) return "eigene Website"
  if (
    /(^|\.)(facebook\.com|fb\.com|fb\.me)$/.test(host) ||
    host.startsWith("l.facebook") ||
    host.startsWith("lm.facebook")
  )
    return "Facebook"
  if (/(^|\.)instagram\.com$/.test(host)) return "Instagram"
  if (/(^|\.)google\./.test(host)) return "Google"
  return host.replace(/^www\./, "").slice(0, 40)
}
