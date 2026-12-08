/**
 * Enquiries from the contact and offer forms also go to the Studio Fi CRM, with the channel they
 * came through, so every campaign shows which channel brought which practice. The email to
 * fi@studio-fi.com is still sent first; this report runs after the visitor has their answer.
 *
 * The channel comes from the page's own address (utm_source of an ad or flyer link the form was
 * reached through) or, failing that, from the optional question "Wie sind Sie auf uns aufmerksam
 * geworden?". No cookie or browser storage is used to remember it.
 *
 * This file has no Next.js imports, so it can be tested with Node alone.
 */
import { SCAN_CAMPAIGN, adSource, parseScanCode } from "./qr-scan.ts";

export const ENQUIRY_BRAND = "PRAXIS_DIGITAL_GEMACHT";
export const ENQUIRY_TIMEOUT_MS = 8000;
export const ENQUIRY_ATTEMPTS = 2;

/** Answers to "Wie sind Sie auf uns aufmerksam geworden?" (value → label). */
export const HEARD_FROM = [
  { value: "flyer", label: "Flyer oder Postkarte" },
  { value: "instagram", label: "Instagram" },
  { value: "facebook", label: "Facebook" },
  { value: "google", label: "Google-Suche" },
  { value: "referral", label: "Empfehlung" },
  { value: "other", label: "Anders" },
] as const;

const HEARD_FROM_VALUES = new Set<string>(HEARD_FROM.map((option) => option.value));

/** The channel: a tracked link the form was reached through wins over the visitor's own answer. */
export function enquiryChannel(input: {
  utmSource?: string | null;
  utmMedium?: string | null;
  utmContent?: string | null;
  heardFrom?: string | null;
}): { source?: string; code?: string } {
  const utm = input.utmSource?.trim().toLowerCase();
  // Flyer links from /q carry utm_source=flyer, utm_medium=print.
  const fromLink = utm === "flyer" ? "flyer" : adSource(utm);
  if (fromLink) {
    const code = parseScanCode(input.utmContent);
    return code ? { source: fromLink, code } : { source: fromLink };
  }
  const answer = input.heardFrom?.trim().toLowerCase();
  if (answer && HEARD_FROM_VALUES.has(answer)) return { source: answer };
  return {};
}

export type Enquiry = {
  form: "kontakt" | "check" | "pilot";
  name?: string;
  practice?: string;
  profession?: string;
  email?: string;
  phone?: string;
  message?: string;
  source?: string;
  code?: string;
};

export type EnquiryConfig = { url?: string; apiKey?: string; campaign?: string };

/** The JSON body for Studio Fi's POST /api/enquiries. */
export function enquiryBody(enquiry: Enquiry, config: EnquiryConfig, eventId: string) {
  const body: Record<string, string> = {
    eventId,
    brand: ENQUIRY_BRAND,
    campaign: config.campaign?.trim() || SCAN_CAMPAIGN,
    form: enquiry.form,
    // The CRM needs a name; the offer forms leave it optional.
    name: enquiry.name || enquiry.practice || enquiry.email || enquiry.phone || "Ohne Namen",
  };
  const optional: [string, string | undefined][] = [
    ["company", enquiry.practice],
    ["email", enquiry.email],
    ["phone", enquiry.phone],
    ["industry", enquiry.profession],
    ["message", enquiry.message],
    ["source", enquiry.source],
    ["code", enquiry.code],
  ];
  for (const [key, value] of optional) {
    if (value?.trim()) body[key] = value.trim().slice(0, key === "message" ? 5000 : 200);
  }
  body.country = "Germany";
  return body;
}

/**
 * Sends one enquiry to Studio Fi. Never throws: failures are logged without personal data and the
 * result is false. Timeouts, 5xx answers and network errors are retried once with the same event
 * id, which Studio Fi stores only once.
 */
export async function reportEnquiry(
  config: EnquiryConfig,
  enquiry: Enquiry,
  options: { fetchImpl?: typeof fetch; timeoutMs?: number; attempts?: number; eventId?: string; log?: (message: string) => void } = {},
): Promise<boolean> {
  const log = options.log ?? ((message: string) => console.error(message));
  const { url, apiKey } = config;
  if (!url || !apiKey) {
    log("[crm] STUDIO_FI_URL or STUDIO_FI_CAMPAIGNS_API_KEY is not set; enquiry not sent to the CRM.");
    return false;
  }
  // The CRM rejects an enquiry without any way to reach the person (e.g. phone given without permission to call).
  if (!enquiry.email?.trim() && !enquiry.phone?.trim()) {
    log(`[crm] ${enquiry.form}: no email or phone to store; enquiry not sent to the CRM (email still sent).`);
    return false;
  }
  const body = JSON.stringify(enquiryBody(enquiry, config, options.eventId ?? crypto.randomUUID()));
  const endpoint = `${url.replace(/\/+$/, "")}/api/enquiries`;
  const timeoutMs = options.timeoutMs ?? ENQUIRY_TIMEOUT_MS;
  const attempts = Math.max(1, options.attempts ?? ENQUIRY_ATTEMPTS);

  let reason = "not tried";
  for (let i = 1; i <= attempts; i += 1) {
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout> | undefined;
    const timeout = new Promise<"timeout">((resolve) => {
      timer = setTimeout(() => {
        controller.abort();
        resolve("timeout");
      }, timeoutMs);
    });
    let retry = false;
    try {
      const request = (options.fetchImpl ?? fetch)(endpoint, {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body,
        signal: controller.signal,
        cache: "no-store",
      });
      request.catch(() => undefined);
      const result = await Promise.race([request, timeout]);
      if (result === "timeout") {
        reason = `did not answer within ${timeoutMs} ms`;
        retry = true;
      } else if (result.ok) {
        return true;
      } else {
        reason = `answered ${result.status}`;
        retry = result.status >= 500;
      }
    } catch (error) {
      reason = `could not be reached (${error instanceof Error ? error.name : "unknown error"})`;
      retry = true;
    } finally {
      clearTimeout(timer);
    }
    if (!retry) break;
  }
  log(`[crm] Studio Fi ${reason}; enquiry not sent to the CRM (the email was sent).`);
  return false;
}
