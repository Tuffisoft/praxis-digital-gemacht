import { scanRedirect, scanRedirectHead } from "@/lib/qr-scan-route";

// QR code with a code per print run or area, e.g. /q/LAGE-01
export async function GET(request: Request, ctx: RouteContext<"/q/[code]">) {
  const { code } = await ctx.params;
  return scanRedirect(request, code);
}

export function HEAD(request: Request) {
  return scanRedirectHead(request);
}
