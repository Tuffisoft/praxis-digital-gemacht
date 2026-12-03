import type { NextFetchEvent, NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { directVisitCode, reportScan } from "./lib/qr-scan";

/**
 * Counts visits to the pages the first flyer print run links to (see directVisitCode).
 * The page is served as usual; the report runs after the response and never delays it.
 */
export function proxy(request: NextRequest, event: NextFetchEvent) {
  try {
    const code = directVisitCode(request);
    if (code) {
      event.waitUntil(
        reportScan({ url: process.env.STUDIO_FI_URL, apiKey: process.env.STUDIO_FI_CAMPAIGNS_API_KEY, campaign: process.env.STUDIO_FI_CAMPAIGN }, { code }),
      );
    }
  } catch {
    console.error("[qr-scan] Could not check the visit; page served anyway.");
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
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
