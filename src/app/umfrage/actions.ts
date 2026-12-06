"use server"

import { Resend } from "resend"
import { z } from "zod"

import { campaign, campaignOpen } from "@/content/campaign"
import { fachrichtungOptions, groesseOptions, sorgenOptions, surveyQuestionTitles, zeitOptions } from "./questions"

export type SurveyState = {
  status: "idle" | "success" | "error"
  message?: string
  /** True when the visitor also entered the prize draw. */
  draw?: boolean
  /** Short reason for errors, for the funnel analytics (no personal data). */
  reason?: string
}

/**
 * One line per submission in the Vercel runtime logs, searchable with "[umfrage]".
 * Never contains answers, names or addresses.
 */
function logOutcome(outcome: string, details: Record<string, string | number | boolean> = {}) {
  const extra = Object.entries(details)
    .map(([key, value]) => `${key}=${value}`)
    .join(" ")
  console.log(`[umfrage] ${outcome}${extra ? ` ${extra}` : ""}`)
}

const optional = (value: FormDataEntryValue | null) =>
  typeof value === "string" && value.trim() !== "" ? value.trim() : undefined

const schema = z
  .object({
    zeit: z.array(z.enum(zeitOptions)).min(1).max(zeitOptions.length),
    zeitAndere: z.string().max(500).optional(),
    sorgen: z.array(z.enum(sorgenOptions)).min(1).max(sorgenOptions.length),
    sorgenAndere: z.string().max(500).optional(),
    wunsch: z.string().max(3000).optional(),
    fachrichtung: z.enum(fachrichtungOptions).optional(),
    fachrichtungAndere: z.string().max(200).optional(),
    groesse: z.enum(groesseOptions).optional(),
    email: z.email().max(200).optional(),
    einwilligung: z.string().optional(),
    newsletter: z.string().optional(),
    verlosung: z.string().optional(),
    name: z.string().max(200).optional(),
    praxis: z.string().max(200).optional(),
    bedingungen: z.string().optional(),
  })
  .refine((data) => !data.email || !!data.einwilligung || !!data.newsletter || !!data.verlosung, {
    path: ["einwilligung"],
  })
  .refine((data) => !(data.newsletter || data.einwilligung || data.verlosung) || !!data.email, { path: ["email"] })
  .refine((data) => !data.verlosung || ((data.name?.length ?? 0) >= 2 && (data.praxis?.length ?? 0) >= 2), {
    path: ["name"],
  })
  .refine((data) => !data.verlosung || !!data.bedingungen, { path: ["bedingungen"] })

/**
 * Bots fill hidden fields or submit within seconds. They get a fake success and nothing is sent.
 * Returns the reason, so the logs show whether real people are caught by mistake (e.g. autofill).
 */
function spamReason(formData: FormData): string | null {
  if (optional(formData.get("website"))) return "honeypot"
  const startedAt = Number(formData.get("startedAt"))
  if (!startedAt || Number.isNaN(startedAt)) return "no-start-time"
  if (Date.now() - startedAt < 4000) return "too-fast"
  return null
}

const errorMessage =
  "Ihre Antworten konnten gerade nicht gesendet werden. Bitte versuchen Sie es in einem Moment noch einmal."

export async function sendSurvey(_prev: SurveyState, formData: FormData): Promise<SurveyState> {
  const spam = spamReason(formData)
  if (spam) {
    const seconds = Math.round((Date.now() - Number(formData.get("startedAt"))) / 1000)
    logOutcome("blocked-as-spam", { reason: spam, seconds: Number.isNaN(seconds) ? -1 : seconds })
    return { status: "success" }
  }

  const parsed = schema.safeParse({
    zeit: formData.getAll("zeit"),
    zeitAndere: optional(formData.get("zeitAndere")),
    sorgen: formData.getAll("sorgen"),
    sorgenAndere: optional(formData.get("sorgenAndere")),
    wunsch: optional(formData.get("wunsch")),
    fachrichtung: optional(formData.get("fachrichtung")),
    fachrichtungAndere: optional(formData.get("fachrichtungAndere")),
    groesse: optional(formData.get("groesse")),
    email: optional(formData.get("email")),
    einwilligung: optional(formData.get("einwilligung")),
    newsletter: optional(formData.get("newsletter")),
    // Entries after the closing date are not accepted, even from a page opened earlier.
    verlosung: campaignOpen() ? optional(formData.get("verlosung")) : undefined,
    name: optional(formData.get("name")),
    praxis: optional(formData.get("praxis")),
    bedingungen: optional(formData.get("bedingungen")),
  })

  if (!parsed.success) {
    const has = (field: string) => parsed.error.issues.some((issue) => issue.path[0] === field)
    const fields = [...new Set(parsed.error.issues.map((issue) => String(issue.path[0])))].join(",")
    logOutcome("invalid", { fields })
    return {
      status: "error",
      reason: `invalid:${fields}`,
      message: has("email")
        ? "Bitte prüfen Sie Ihre E-Mail-Adresse. Wir brauchen sie für das, was Sie angekreuzt haben."
        : has("name")
          ? "Für die Verlosung brauchen wir Ihren Namen und Ihre Praxis mit Ort."
          : has("bedingungen")
            ? "Für die Verlosung bestätigen Sie bitte noch die Teilnahmebedingungen."
            : has("einwilligung")
              ? "Wofür dürfen wir Ihre E-Mail-Adresse nutzen? Setzen Sie bitte ein Häkchen, oder lassen Sie das Feld leer."
              : "Bitte beantworten Sie die ersten beiden Fragen. Gehen Sie dafür mit „Zurück“ zu ihnen.",
    }
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  const from = process.env.CONTACT_FROM_EMAIL
  if (!apiKey || !to || !from) {
    console.error("Survey: RESEND_API_KEY, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL is missing.")
    logOutcome("not-sent", { reason: "missing-env", resend: !!apiKey, to: !!to, from: !!from })
    return { status: "error", message: errorMessage, reason: "missing-env" }
  }

  const d = parsed.data
  const list = (items: readonly string[]) => items.map((item) => `  • ${item}`).join("\n")

  const resend = new Resend(apiKey)

  // The draw entry goes in its own email, so the answers stay anonymous and separate from it.
  if (d.verlosung) {
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: d.email,
      subject: `Verlosung: ${d.praxis}`,
      text: [
        `Teilnahme an der Verlosung „${campaign.name}“`,
        "",
        `Name: ${d.name}`,
        `Praxis und Ort: ${d.praxis}`,
        `E-Mail: ${d.email}`,
        "",
        "Teilnahmebedingungen bestätigt.",
        `Werbe-E-Mails erlaubt: ${d.newsletter ? "ja" : "nein"}`,
        `Diese Daten nur für die Verlosung verwenden. Nach der Auslosung am ${campaign.drawLabel} löschen, außer beim Gewinner und bei erlaubten Werbe-E-Mails.`,
      ].join("\n"),
    })
    if (error) {
      console.error("Draw: Resend error", error)
      logOutcome("not-sent", { reason: "resend-draw", error: error.name })
      return { status: "error", message: errorMessage, reason: "resend-draw" }
    }
  }

  // Name and practice stay out of this email. The address is only included for what the visitor ticked.
  const { error } = await resend.emails.send({
    from,
    to,
    ...(d.email && (d.einwilligung || d.newsletter) ? { replyTo: d.email } : {}),
    subject: `Umfrage: neue Antwort${d.fachrichtung ? ` (${d.fachrichtung})` : ""}`,
    text: [
      `1. ${surveyQuestionTitles.zeit}`,
      list(d.zeit),
      ...(d.zeitAndere ? [`  Etwas anderes: ${d.zeitAndere}`] : []),
      "",
      `2. ${surveyQuestionTitles.sorgen}`,
      list(d.sorgen),
      ...(d.sorgenAndere ? [`  Etwas anderes: ${d.sorgenAndere}`] : []),
      "",
      `3. ${surveyQuestionTitles.wunsch}`,
      `  ${d.wunsch ?? "–"}`,
      "",
      `Fachrichtung: ${d.fachrichtung ?? "–"}${d.fachrichtungAndere ? ` (${d.fachrichtungAndere})` : ""}`,
      `Praxisgröße: ${d.groesse ?? "–"}`,
      `Ergebnisse per E-Mail: ${d.email && d.einwilligung ? d.email : "nein"}`,
      `Werbe-E-Mails erlaubt: ${d.newsletter && d.email ? `ja (${d.email})` : "nein"}`,
      `Nimmt an der Verlosung teil: ${d.verlosung ? "ja (eigene E-Mail)" : "nein"}`,
    ].join("\n"),
  })

  if (error) {
    console.error("Survey: Resend error", error)
    logOutcome("not-sent", { reason: "resend-survey", error: error.name, draw: !!d.verlosung })
    return { status: "error", message: errorMessage, reason: "resend-survey" }
  }

  logOutcome("sent", {
    draw: !!d.verlosung,
    email: !!d.email,
    fachrichtung: d.fachrichtung ?? "-",
    seconds: Math.round((Date.now() - Number(formData.get("startedAt"))) / 1000),
  })
  return { status: "success", draw: !!d.verlosung }
}
