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

/** The campaign in Studio Fi (id or slug, as in the panel URL /leads/kampagnen/<slug>). Override with STUDIO_FI_CAMPAIGN. */
export const SCAN_CAMPAIGN = "praxis-digital-gemacht-winter-aktion-2026";
export const SCAN_SOURCE = "flyer";
export const SCAN_LANDING_PATH = "/umfrage";
export const SCAN_UTM = { utm_source: "flyer", utm_medium: "print", utm_campaign: "winter-aktion" } as const;
/**
 * The report runs after the visitor has been served (Next.js `after` / `waitUntil`), so a
 * generous timeout costs the visitor nothing. Studio Fi's database can need a few seconds to
 * wake up; 1.5 s lost scans.
 */
export const SCAN_TIMEOUT_MS = 8000;
/** A timed-out or failed (5xx, network) report is tried once more with the same event id. */
export const SCAN_ATTEMPTS = 2;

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

/**
 * Door cards for the two offers carry their own codes: CHECK-… goes to the website check,
 * PILOT-… to the pilot practices page. Every other code goes to the survey, as before.
 */
export const SCAN_OFFER_PATHS: ReadonlyArray<{ prefix: string; path: string; campaign: string }> = [
  { prefix: "CHECK", path: "/website-check", campaign: "website-check" },
  { prefix: "PILOT", path: "/pilotpraxen", campaign: "pilotpraxen" },
];

/** The landing page with UTM parameters (and the code as utm_content), on the same site as the request. */
export function scanTarget(requestUrl: string, code?: string): string {
  const offer = code ? SCAN_OFFER_PATHS.find((o) => code.toUpperCase().startsWith(o.prefix)) : undefined;
  const target = new URL(offer?.path ?? SCAN_LANDING_PATH, requestUrl);
  for (const [key, value] of Object.entries(SCAN_UTM)) target.searchParams.set(key, value);
  if (offer) target.searchParams.set("utm_campaign", offer.campaign);
  // The code itself (e.g. FACEBOOK, LAGE-01), so the page can tell visitors from each link apart.
  if (code) target.searchParams.set("utm_content", code);
  return target.toString();
}

export type ScanReportConfig = { url?: string; apiKey?: string; campaign?: string };

type Log = (message: string) => void;

/**
 * Sends one scan to Studio Fi. Never throws: failures are logged on the server and the result
 * is false. Timeouts, 5xx answers and network errors are retried once with the same event id,
 * which Studio Fi counts only once.
 */
export async function reportScan(
  config: ScanReportConfig,
  scan: { code?: string; source?: string },
  options: {
    fetchImpl?: typeof fetch;
    timeoutMs?: number;
    attempts?: number;
    now?: Date;
    eventId?: string;
    log?: Log;
  } = {},
): Promise<boolean> {
  const log = options.log ?? ((message: string) => console.error(message));
  const { url, apiKey } = config;
  if (!url || !apiKey) {
    log("[qr-scan] STUDIO_FI_URL or STUDIO_FI_CAMPAIGNS_API_KEY is not set; scan not reported.");
    return false;
  }
  const body: Record<string, string> = {
    eventId: options.eventId ?? crypto.randomUUID(),
    source: scan.source ?? SCAN_SOURCE,
    scannedAt: (options.now ?? new Date()).toISOString(),
  };
  if (scan.code) body.code = scan.code;
  const endpoint = `${url.replace(/\/+$/, "")}/api/campaigns/${encodeURIComponent(config.campaign?.trim() || SCAN_CAMPAIGN)}/scans`;
  const timeoutMs = options.timeoutMs ?? SCAN_TIMEOUT_MS;
  const attempts = Math.max(1, options.attempts ?? SCAN_ATTEMPTS);

  /** One request. Returns "ok", or why it failed and whether another try makes sense. */
  async function attempt(): Promise<{ ok: true } | { ok: false; reason: string; retry: boolean }> {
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
      if (result === "timeout") return { ok: false, reason: `did not answer within ${timeoutMs} ms`, retry: true };
      if (!result.ok) return { ok: false, reason: `answered ${result.status}`, retry: result.status >= 500 };
      return { ok: true };
    } catch (error) {
      const reason = error instanceof Error ? error.name : "unknown error";
      return { ok: false, reason: `could not be reached (${reason})`, retry: true };
    } finally {
      clearTimeout(timer);
    }
  }

  let last = { ok: false, reason: "not tried", retry: false } as Awaited<ReturnType<typeof attempt>>;
  for (let i = 1; i <= attempts; i += 1) {
    last = await attempt();
    if (last.ok) {
      if (i > 1) console.log(`[qr-scan] Reported on attempt ${i}.`);
      return true;
    }
    if (!last.retry) break;
  }
  log(`[qr-scan] Studio Fi ${last.ok ? "" : last.reason}; scan not reported.`);
  return false;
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
  const code = parseScanCode(rawCode);
  const location = scanTarget(request.url, code);
  if (!isBotOrPreview(request.method, request.headers.get("user-agent"))) {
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

/**
 * The flyers printed before /q existed link straight to these pages, without a code. A visit
 * that arrives with no link behind it (no referrer, no query string, opened outside the site)
 * is counted with the code for its page. This is an estimate: it also counts people who type the
 * address or use a bookmark. Only the same timestamp and code are sent as for /q scans.
 */
export const DIRECT_VISIT_CODES: Record<string, string> = {
  "/umfrage": "DIREKT-UMFRAGE",
  "/": "DIREKT-STARTSEITE",
};

type DirectVisitRequest = { method: string; url: string; headers: { get(name: string): string | null } };

/** The code to count a direct page visit under, or undefined if the visit is not counted. */
export function directVisitCode(request: DirectVisitRequest): string | undefined {
  if (request.method.toUpperCase() !== "GET") return undefined;
  const url = new URL(request.url);
  if (url.search !== "") return undefined; // UTM links, /q redirects, ad click ids
  const path = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, "") : url.pathname;
  const code = DIRECT_VISIT_CODES[path];
  if (!code) return undefined;
  const header = (name: string) => request.headers.get(name);
  if (header("referer")) return undefined; // came from a link on a page
  const site = header("sec-fetch-site");
  if (site && site !== "none") return undefined; // opened from a page, not from the camera or address bar
  const dest = header("sec-fetch-dest");
  if (dest && dest !== "document") return undefined;
  const mode = header("sec-fetch-mode");
  if (mode && mode !== "navigate") return undefined;
  if (/prefetch|prerender/i.test(`${header("sec-purpose") ?? ""} ${header("purpose") ?? ""}`)) return undefined;
  if (header("next-router-prefetch") || header("rsc")) return undefined;
  if (isBotOrPreview(request.method, header("user-agent"))) return undefined;
  return code;
}

/** utm_source values from ad and post links, and how Studio Fi names the channel. */
const AD_SOURCES: Record<string, string> = {
  instagram: "instagram",
  ig: "instagram",
  facebook: "facebook",
  fb: "facebook",
  meta: "facebook",
  google: "google",
  email: "email",
  newsletter: "email",
  linkedin: "linkedin",
  tiktok: "tiktok",
};

/** The channel for a utm_source value, or undefined for unknown ones and for flyers (counted on /q). */
export function adSource(raw: string | null | undefined): string | undefined {
  if (!raw) return undefined;
  return AD_SOURCES[raw.trim().toLowerCase()];
}

/**
 * A visit that arrives through a tracked ad or post link (utm_source=instagram …), counted in
 * Studio Fi under that channel with the ad name (utm_content) as its code. Only the channel, the
 * ad name and the time are sent; never the visitor's address, device or the ad network's click id.
 */
export function adVisit(request: DirectVisitRequest): { source: string; code?: string } | undefined {
  if (request.method.toUpperCase() !== "GET") return undefined;
  const url = new URL(request.url);
  const source = adSource(url.searchParams.get("utm_source"));
  if (!source) return undefined;
  if (url.searchParams.get("utm_medium")?.toLowerCase() === "print") return undefined;
  const header = (name: string) => request.headers.get(name);
  const dest = header("sec-fetch-dest");
  if (dest && dest !== "document") return undefined;
  if (/prefetch|prerender/i.test(`${header("sec-purpose") ?? ""} ${header("purpose") ?? ""}`)) return undefined;
  if (header("next-router-prefetch") || header("rsc")) return undefined;
  if (isBotOrPreview(request.method, header("user-agent"))) return undefined;
  const code = parseScanCode(url.searchParams.get("utm_content"));
  return code ? { source, code } : { source };
}
