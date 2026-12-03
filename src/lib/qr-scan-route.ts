import { after } from "next/server";
import { handleScan, reportScan } from "./qr-scan";

// Server env only: never NEXT_PUBLIC_*, so the key never reaches the browser.
function report(scan: { code?: string }) {
  return reportScan({ url: process.env.STUDIO_FI_URL, apiKey: process.env.STUDIO_FI_CAMPAIGNS_API_KEY, campaign: process.env.STUDIO_FI_CAMPAIGN }, scan);
}

/** GET: count the scan after the response is sent, then redirect. */
export function scanRedirect(request: Request, code?: string) {
  return handleScan(request, code, { schedule: after, report });
}

/** HEAD: link checkers and previews; redirect without counting. */
export function scanRedirectHead(request: Request) {
  return handleScan(request, undefined, { schedule: () => {}, report });
}
