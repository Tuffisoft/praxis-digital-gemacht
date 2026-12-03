import { scanRedirect, scanRedirectHead } from "@/lib/qr-scan-route";

// QR code on printed flyers without a code: /q
export function GET(request: Request) {
  return scanRedirect(request);
}

export function HEAD(request: Request) {
  return scanRedirectHead(request);
}
