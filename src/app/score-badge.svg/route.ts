import { cacheLife } from "next/cache"

const badgeUrl = "https://scorebadge.com/badge/praxis-digital-gemacht.de.svg"

// Shown if scorebadge.com can't be reached. Same size as the real badge.
const fallback = `<svg xmlns="http://www.w3.org/2000/svg" width="148" height="22" role="img" aria-label="Website-Score"><rect width="148" height="22" rx="4" fill="#4a8c7f"/><text x="74" y="15" fill="#fff" font-family="sans-serif" font-size="11" text-anchor="middle">Website-Score</text></svg>`

/**
 * Our server fetches the badge, and visitors load it from our own domain.
 * That way no visitor data (such as the IP address) goes to scorebadge.com.
 */
async function getBadge() {
  "use cache"
  cacheLife("hours")
  try {
    const response = await fetch(badgeUrl)
    if (!response.ok) return fallback
    return await response.text()
  } catch {
    return fallback
  }
}

export async function GET() {
  return new Response(await getBadge(), {
    headers: { "content-type": "image/svg+xml", "cache-control": "public, max-age=3600" },
  })
}
