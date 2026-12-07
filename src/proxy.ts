import type { NextFetchEvent, NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { adVisit, directVisitCode, reportScan } from "./lib/qr-scan";

/**
 * Counts visits to the pages the first flyer print run links to (see directVisitCode), and
 * visits through tracked ad and post links (see adVisit).
 * The page is served as usual; the report runs after the response and never delays it.
 */
export function proxy(request: NextRequest, event: NextFetchEvent) {
  try {
    const config = { url: process.env.STUDIO_FI_URL, apiKey: process.env.STUDIO_FI_CAMPAIGNS_API_KEY, campaign: process.env.STUDIO_FI_CAMPAIGN };
    const code = directVisitCode(request);
    const visit = code ? { code } : adVisit(request);
    if (visit) event.waitUntil(reportScan(config, visit));
  } catch {
    console.error("[qr-scan] Could not check the visit; page served anyway.");
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    // Ad and post links: any page opened with utm_source (checked in adVisit).
    {
      source: "/((?!_next/|api/|q/|.*\\..*).*)",
      has: [{ type: "query", key: "utm_source" }],
      missing: [{ type: "header", key: "next-router-prefetch" }],
    },
    {
      source: "/",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "referer" },
      ],
    },
    {
      source: "/umfrage",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "referer" },
      ],
    },
  ],
};
