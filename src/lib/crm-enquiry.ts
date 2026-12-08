/**
 * Enquiries from the website's forms are also stored in the Studio Fi CRM (POST /api/enquiries),
 * with this site's brand key. The email to Studio Fi is still sent as before, so nothing is lost
 * if the CRM can't be reached.
 *
 * Only what the person typed into the form is sent: no IP address, user agent or cookie.
 * The CRM deletes enquiries that lead to nothing after 3 months, the same promise as on the forms.
 *
 * This file has no Next.js imports, so it can be tested with Node alone.
 */

export const CRM_BRAND = "PRAXIS_DIGITAL_GEMACHT";
/** The CRM's database can need a few seconds to wake up. The report runs after the response, so this costs the visitor nothing. */
export const CRM_TIMEOUT_MS = 8000;
export const CRM_ATTEMPTS = 2;

export type CrmConfig = { url?: string; apiKey?: string };

export type CrmEnquiry = {
  /** Which form: "kontakt", "website-check" or "pilotpraxis". */
  form: string;
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  industry?: string;
  message?: string;
  /** Campaign id or slug in Studio Fi; without one the lead is stored with the brand only. */
  campaign?: string;
  /** Channel, e.g. "website" or "flyer". */
  source?: string;
};

type Log = (message: string) => void;

/** The body for /api/enquiries. Empty fields are left out; the CRM needs a name and an email or phone. */
export function enquiryBody(enquiry: CrmEnquiry, eventId: string): Record<string, string> {
  const body: Record<string, string> = {
    eventId,
    brand: CRM_BRAND,
    form: enquiry.form,
    // The CRM requires a name; the offer forms make it optional.
    name: enquiry.name?.trim() || enquiry.company?.trim() || "ohne Namen",
  };
  const optional: (keyof CrmEnquiry)[] = ["company", "email", "phone", "industry", "message", "campaign", "source"];
  for (const key of optional) {
    const value = enquiry[key]?.trim();
    if (value) body[key] = key === "message" ? value.slice(0, 5000) : value;
  }
  return body;
}

/**
 * Sends one enquiry to Studio Fi. Never throws: failures are logged and the result is false.
 * Timeouts, 5xx answers and network errors are tried once more with the same event id,
 * which the CRM stores only once.
 */
export async function reportEnquiry(
  config: CrmConfig,
  enquiry: CrmEnquiry,
  options: { fetchImpl?: typeof fetch; timeoutMs?: number; attempts?: number; eventId?: string; log?: Log } = {},
): Promise<boolean> {
  const log = options.log ?? ((message: string) => console.error(message));
  const { url, apiKey } = config;
  if (!url || !apiKey) {
    log("[crm-enquiry] STUDIO_FI_URL or STUDIO_FI_CAMPAIGNS_API_KEY is not set; enquiry not stored in the CRM (email still sent).");
    return false;
  }
  if (!enquiry.email?.trim() && !enquiry.phone?.trim()) {
    log(`[crm-enquiry] ${enquiry.form}: no email or phone, not sent to the CRM.`);
    return false;
  }
  const body = enquiryBody(enquiry, options.eventId ?? crypto.randomUUID());
  const endpoint = `${url.replace(/\/+$/, "")}/api/enquiries`;
  const timeoutMs = options.timeoutMs ?? CRM_TIMEOUT_MS;
  const attempts = Math.max(1, options.attempts ?? CRM_ATTEMPTS);

  async function attempt(): Promise<{ ok: true } | { ok: false; reason: string; retry: boolean }> {
    const controller = new AbortController();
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

  let last: Awaited<ReturnType<typeof attempt>> = { ok: false, reason: "not tried", retry: false };
  for (let i = 1; i <= attempts; i += 1) {
    last = await attempt();
    if (last.ok) {
      console.log(`[crm-enquiry] ${enquiry.form} stored${i > 1 ? ` on attempt ${i}` : ""}.`);
      return true;
    }
    if (!last.retry) break;
  }
  log(`[crm-enquiry] ${enquiry.form}: Studio Fi ${last.reason}; enquiry not stored in the CRM (email still sent).`);
  return false;
}
