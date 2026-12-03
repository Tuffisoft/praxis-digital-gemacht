/**
 * QR-code scans from printed material (flyers): count each scan in Studio Fi, then send the
 * visitor on to the landing page.
 *
 * Privacy: nothing about the visitor is read, sent or stored. No IP address, user agent,
 * referrer or cookie goes to Studio Fi, and the redirect sets no cookie. The user agent is only
 * looked at here, to leave out link previews and bots, and is not passed on.
 *
 * This file has no Next.js imports, so it can be tested with Node alone.
 */

export const SCAN_CAMPAIGN = "winter-aktion-heilmittelpraxen";
export const SCAN_SOURCE = "flyer";
export const SCAN_LANDING_PATH = "/umfrage";
export const SCAN_UTM = { utm_source: "flyer", utm_medium: "print", utm_campaign: "winter-aktion" } as const;
export const SCAN_TIMEOUT_MS = 1500;

const CODE = /^[A-Za-z0-9_-]{1,40}$/;

/** A code from the URL, if it is 1–40 characters of A–Z, a–z, 0–9, - and _. Anything else counts as no code. */
export function parseScanCode(raw: string | null | undefined): string | undefined {
  if (typeof raw !== "string") return undefined;
  let value = raw;
  try {
    value = decodeURIComponent(raw);
  } catch {
    return undefined;
  }
  return CODE.test(value) ? value : undefined;
}

const BOT = /bot|crawler|spider|preview|whatsapp|facebookexternalhit/i;

/** HEAD requests and link previews or crawlers are redirected, but not counted. */
export function isBotOrPreview(method: string, userAgent: string | null | undefined): boolean {
  if (method.toUpperCase() === "HEAD") return true;
  return BOT.test(userAgent ?? "");
}

/** The landing page with UTM parameters, on the same site as the request. */
export function scanTarget(requestUrl: string): string {
  const target = new URL(SCAN_LANDING_PATH, requestUrl);
  for (const [key, value] of Object.entries(SCAN_UTM)) target.searchParams.set(key, value);
  return target.toString();
}

export type ScanReportConfig = { url?: string; apiKey?: string };

type Log = (message: string) => void;

/**
 * Sends one scan to Studio Fi. Never throws and never takes longer than the timeout:
 * failures are logged on the server and the result is false.
 */
export async function reportScan(
  config: ScanReportConfig,
  scan: { code?: string },
  options: { fetchImpl?: typeof fetch; timeoutMs?: number; now?: Date; eventId?: string; log?: Log } = {},
): Promise<boolean> {
  const log = options.log ?? ((message: string) => console.error(message));
  const { url, apiKey } = config;
  if (!url || !apiKey) {
    log("[qr-scan] STUDIO_FI_URL or STUDIO_FI_CAMPAIGNS_API_KEY is not set; scan not reported.");
    return false;
  }
  const body: Record<string, string> = {
    eventId: options.eventId ?? crypto.randomUUID(),
    source: SCAN_SOURCE,
    scannedAt: (options.now ?? new Date()).toISOString(),
  };
  if (scan.code) body.code = scan.code;
  const endpoint = `${url.replace(/\/+$/, "")}/api/campaigns/${SCAN_CAMPAIGN}/scans`;
  const timeoutMs = options.timeoutMs ?? SCAN_TIMEOUT_MS;
  const controller = new AbortController();
  // Abort the request and also stop waiting, even if the fetch implementation ignores the signal.
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<"timeout">((resolve) => {
    timer = setTimeout(() => {
      controller.abort();
      resolve("timeout");
    }, timeoutMs);
  });
  try {
    const request = (options.fetchImpl ?? fetch)(endpoint, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
      cache: "no-store",
    });
    // A request that loses the race may still reject later; keep that from becoming unhandled.
    request.catch(() => undefined);
    const result = await Promise.race([request, timeout]);
    if (result === "timeout") {
      log(`[qr-scan] Studio Fi did not answer within ${timeoutMs} ms; scan not reported.`);
      return false;
    }
    if (!result.ok) {
      log(`[qr-scan] Studio Fi answered ${result.status}; scan not reported.`);
      return false;
    }
    return true;
  } catch (error) {
    const reason = error instanceof Error ? error.name : "unknown error";
    log(`[qr-scan] Could not reach Studio Fi (${reason}); scan not reported.`);
    return false;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Builds the redirect for a scan. The report is handed to `schedule`, which runs it after the
 * response is sent (Next.js `after`), so the visitor never waits for Studio Fi.
 */
export function handleScan(
  request: Request,
  rawCode: string | null | undefined,
  deps: { schedule: (task: () => Promise<unknown>) => void; report: (scan: { code?: string }) => Promise<unknown> },
): Response {
  const location = scanTarget(request.url);
  if (!isBotOrPreview(request.method, request.headers.get("user-agent"))) {
    const code = parseScanCode(rawCode);
    try {
      deps.schedule(async () => {
        try {
          await deps.report({ code });
        } catch {
          // reportScan never throws; this guards against any other report function.
        }
      });
    } catch {
      console.error("[qr-scan] Could not schedule the scan report; redirecting anyway.");
    }
  }
  // Built by hand rather than with Response.redirect, so the headers can be set:
  // no-store keeps browsers and CDNs from caching the redirect, so every scan reaches this route.
  return new Response(null, {
    status: 302,
    headers: { Location: location, "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" },
  });
}
