"use server"

import { after } from "next/server"
import { Resend } from "resend"
import { z } from "zod"

import { pilotPractices, websiteCheck } from "@/content/offers"
import { reportEnquiry } from "@/lib/crm-enquiry"
import { SCAN_CAMPAIGN } from "@/lib/qr-scan"

export type OfferKind = "check" | "pilot"

type FieldName = "name" | "practice" | "email" | "website" | "privacy" | "callOk"

export type OfferState = {
  status: "idle" | "success" | "error"
  message?: string
  errors?: Partial<Record<FieldName, string>>
  values?: Record<string, string>
  /** Short reason for the funnel analytics (no personal data). */
  reason?: string
}

const professions = ["Ergotherapie", "Logopädie", "Physiotherapie", "Podologie", "Andere"] as const

/** How long a request is kept if nothing comes of it. Also stated next to the forms and in the privacy policy. */
const RETENTION = "spätestens 3 Monate nach Ihrer Anfrage"

const base = {
  // Only what is needed is required; the rest is optional (people are careful with their data).
  name: z.string().trim().max(120).optional(),
  practice: z.string().trim().max(200).optional(),
  profession: z.enum(professions).optional(),
  email: z.email({ error: "Bitte geben Sie eine gültige E-Mail-Adresse an." }).max(200).optional(),
  phone: z.string().trim().max(60).optional(),
  callOk: z.string().optional(),
  note: z.string().trim().max(3000).optional(),
  privacy: z.string().min(1, { error: "Bitte bestätigen Sie den Hinweis zum Datenschutz." }),
}

const checkSchema = z
  .object({
    ...base,
    website: z.string().trim().max(300).optional(),
    noWebsite: z.string().optional(),
  })
  .refine((d) => !!d.website || !!d.noWebsite, {
    path: ["website"],
    error: "Bitte geben Sie Ihre Website an, oder kreuzen Sie an, dass Sie noch keine haben.",
  })
  .refine((d) => !d.noWebsite || (d.practice?.length ?? 0) >= 2, {
    path: ["practice"],
    error: "Ohne Website brauchen wir Ihre Praxis und den Ort.",
  })
  .refine((d) => !!d.email, { path: ["email"], error: "Bitte geben Sie eine E-Mail-Adresse für den Bericht an." })

const pilotSchema = z
  .object(base)
  .refine((d) => (d.practice?.length ?? 0) >= 2, { path: ["practice"], error: "Bitte geben Sie Ihre Praxis und den Ort an." })
  .refine((d) => !!d.email || !!d.phone, {
    path: ["email"],
    error: "Bitte geben Sie eine E-Mail-Adresse oder eine Telefonnummer an.",
  })
  .refine((d) => !!d.email || !d.phone || !!d.callOk, {
    path: ["callOk"],
    error: "Ohne E-Mail-Adresse brauchen wir Ihr Häkchen, dass wir Sie anrufen dürfen.",
  })

/** One line per request in the Vercel logs, searchable with "[anfrage]". No names or addresses. */
function logOutcome(kind: OfferKind, outcome: string, details: Record<string, string | number | boolean> = {}) {
  const extra = Object.entries(details)
    .map(([key, value]) => `${key}=${value}`)
    .join(" ")
  console.log(`[anfrage] ${kind} ${outcome}${extra ? ` ${extra}` : ""}`)
}

function spamReason(formData: FormData): string | null {
  if (String(formData.get("company_url") ?? "").trim() !== "") return "honeypot"
  const startedAt = Number(formData.get("startedAt"))
  if (!startedAt || Number.isNaN(startedAt)) return "no-start-time"
  if (Date.now() - startedAt < 3000) return "too-fast"
  return null
}

const text = (formData: FormData, key: string) => {
  const value = formData.get(key)
  return typeof value === "string" && value.trim() !== "" ? value.trim() : undefined
}

const failed = "Ihre Anfrage konnte gerade nicht gesendet werden. Bitte versuchen Sie es in einem Moment noch einmal, oder rufen Sie uns an."

/** Sends the enquiry to the Studio Fi CRM after the visitor has their answer. Server env only. */
function sendToCrm(enquiry: Enquiry) {
  after(() =>
    reportEnquiry(
      { url: process.env.STUDIO_FI_URL, apiKey: process.env.STUDIO_FI_CAMPAIGNS_API_KEY, campaign: process.env.STUDIO_FI_CAMPAIGN },
      enquiry,
    ),
  )
}

export async function sendOfferRequest(_prev: OfferState, formData: FormData): Promise<OfferState> {
  const kind: OfferKind = formData.get("kind") === "pilot" ? "pilot" : "check"
  const values: Record<string, string> = {}
  for (const key of ["name", "practice", "profession", "email", "phone", "website", "note", "heardFrom"]) {
    values[key] = text(formData, key) ?? ""
  }

  const spam = spamReason(formData)
  if (spam) {
    logOutcome(kind, "blocked-as-spam", { reason: spam })
    return { status: "success" }
  }

  const input = {
    name: text(formData, "name"),
    practice: text(formData, "practice"),
    profession: text(formData, "profession"),
    email: text(formData, "email"),
    phone: text(formData, "phone"),
    callOk: text(formData, "callOk"),
    note: text(formData, "note"),
    privacy: text(formData, "privacy") ?? "",
    website: text(formData, "website"),
    noWebsite: text(formData, "noWebsite"),
  }
  const parsed = kind === "check" ? checkSchema.safeParse(input) : pilotSchema.safeParse(input)

  if (!parsed.success) {
    const errors: OfferState["errors"] = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as FieldName
      if (!errors[key]) errors[key] = issue.message
    }
    const fields = Object.keys(errors).join(",")
    logOutcome(kind, "invalid", { fields })
    return { status: "error", message: "Bitte prüfen Sie die markierten Felder.", errors, values, reason: `invalid:${fields}` }
  }

  // Also store the request in the Studio Fi CRM, after the response. The email below stays the backup.
  // Whether we may call goes into the message, so nobody calls without permission.
  const valid = parsed.data as z.infer<typeof checkSchema>
  after(() =>
    reportEnquiry(
      { url: process.env.STUDIO_FI_URL, apiKey: process.env.STUDIO_FI_CAMPAIGNS_API_KEY },
      {
        form: kind === "check" ? "website-check" : "pilotpraxis",
        // The door cards for both offers belong to the winter campaign, like their QR scans.
        campaign: process.env.STUDIO_FI_CAMPAIGN?.trim() || SCAN_CAMPAIGN,
        name: valid.name,
        company: valid.practice,
        email: valid.email,
        phone: valid.phone,
        industry: valid.profession,
        source: "website",
        message: [
          kind === "check" ? "Anfrage Website-Check" : "Bewerbung als Pilotpraxis",
          ...(kind === "check" ? [`Website: ${valid.noWebsite ? "noch keine Website" : (valid.website ?? "–")}`] : []),
          valid.phone ? `Anruf erlaubt: ${valid.callOk ? "ja (Einwilligung auf der Website)" : "NEIN, nur E-Mail"}` : "",
          valid.note ? `Nachricht: ${valid.note}` : "",
        ]
          .filter(Boolean)
          .join("\n"),
      },
    ),
  )

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  const from = process.env.CONTACT_FROM_EMAIL
  if (!apiKey || !to || !from) {
    console.error("Offer request: RESEND_API_KEY, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL is missing.")
    logOutcome(kind, "not-sent", { reason: "missing-env" })
    return { status: "error", message: failed, values, reason: "missing-env" }
  }

  const d = parsed.data as z.infer<typeof checkSchema>
  const who = d.practice || d.website || d.email || d.phone || "ohne Angabe"
  const phoneLine = d.phone
    ? `${d.phone} – ${d.callOk ? "Anruf ausdrücklich erlaubt (Einwilligung auf der Website)" : "KEIN Anruf erlaubt, nur E-Mail"}`
    : "–"
  const title = kind === "check" ? "Website-Check" : "Pilotpraxis"
  const resend = new Resend(apiKey)

  const { error } = await resend.emails.send({
    from,
    to,
    ...(d.email ? { replyTo: d.email } : {}),
    subject: `${title}: ${who}`,
    text: [
      kind === "check"
        ? `Anfrage Website-Check (versprochen: ${websiteCheck.turnaround})`
        : `Bewerbung als Pilotpraxis (${pilotPractices.count} Praxen in ${pilotPractices.region} gesucht)`,
      "",
      `Name: ${d.name ?? "–"}`,
      `Praxis und Ort: ${d.practice ?? "–"}`,
      `Fachrichtung: ${d.profession ?? "–"}`,
      `E-Mail: ${d.email ?? "– (nur Telefon)"}`,
      `Telefon: ${phoneLine}`,
      ...(kind === "check" ? [`Website: ${d.noWebsite ? "noch keine Website" : d.website}`] : []),
      "",
      d.note ? `Nachricht:\n${d.note}` : "Keine Nachricht.",
      "",
      "Für Studio Fi: Lead in der Kampagne anlegen bzw. ergänzen. Einwilligung: Anfrage kam vom Betrieb selbst (eingehend).",
      `Versprochen: Daten nur für diese Anfrage, kein Newsletter, keine Weitergabe; löschen ${RETENTION}, wenn daraus nichts wird.`,
    ].join("\n"),
  })

  if (error) {
    console.error("Offer request: Resend error", error)
    logOutcome(kind, "not-sent", { reason: "resend", error: error.name })
    return { status: "error", message: failed, values, reason: "resend" }
  }

  // Short confirmation to the practice, without repeating what they wrote (only with an email address).
  if (d.email) {
    await resend.emails
      .send({
        from,
        to: d.email,
        subject:
          kind === "check"
            ? "Ihr Website-Check bei Praxis digital gemacht"
            : "Ihre Anfrage als Pilotpraxis bei Praxis digital gemacht",
        text: [
          d.name ? `Guten Tag ${d.name},` : "Guten Tag,",
          "",
          kind === "check"
            ? `vielen Dank. Wir schauen uns Ihre Praxis-Website an und schicken Ihnen den Bericht ${websiteCheck.turnaround}.`
            : "vielen Dank für Ihr Interesse. Wir melden uns bei Ihnen, um ein kurzes Gespräch zu vereinbaren.",
          "",
          `Ihre Angaben nutzen wir nur dafür und löschen sie ${RETENTION}, wenn daraus nichts wird.`,
          "",
          "Viele Grüße",
          "Praxis digital gemacht – ein Angebot von Studio Fi, Lage",
        ].join("\n"),
      })
      .catch((err) => console.error("Offer request: confirmation failed", err))
  }

  sendToCrm({
    form: kind,
    name: d.name,
    practice: d.practice,
    profession: d.profession,
    email: d.email,
    // Only with permission to call; otherwise the CRM must not suggest a call.
    phone: d.phone && d.callOk ? d.phone : undefined,
    message: [
      kind === "check" ? `Website: ${d.noWebsite ? "noch keine Website" : d.website}` : "Bewerbung als Pilotpraxis",
      d.phone && !d.callOk ? `Telefon ${d.phone} angegeben, aber KEIN Anruf erlaubt.` : "",
      d.note ?? "",
    ]
      .filter(Boolean)
      .join("\n\n"),
    ...enquiryChannel({
      utmSource: text(formData, "utmSource"),
      utmMedium: text(formData, "utmMedium"),
      utmContent: text(formData, "utmContent"),
      heardFrom: values.heardFrom,
    }),
  })

  logOutcome(kind, "sent", { phone: !!d.phone, callOk: !!d.callOk, profession: d.profession ?? "-" })
  return { status: "success" }
}
