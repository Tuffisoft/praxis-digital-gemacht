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
  .refine((data) => !data.verlosung || !!data.bedingungen, { path: ["bedingungen"] })

/**
 * Bots fill hidden fields or submit within seconds. They get a fake success and nothing is sent.
 * Returns the reason, so the logs show whether real people are caught by mistake (e.g. autofill).
 */
/**
 * Signs of a bot. These are never grounds to throw an entry away: autofill and password managers
 * can fill the hidden field or finish the form within seconds. A suspected entry is still sent,
 * with "[Spamverdacht: …]" in the subject, so you decide.
 */
function spamReason(formData: FormData, minMs = 4000): string | null {
  if (optional(formData.get("leer_lassen"))) return "honeypot"
  const startedAt = Number(formData.get("startedAt"))
  if (!startedAt || Number.isNaN(startedAt)) return "no-start-time"
  if (Date.now() - startedAt < minMs) return "too-fast"
  return null
}

const errorMessage =
  "Ihre Antworten konnten gerade nicht gesendet werden. Bitte versuchen Sie es in einem Moment noch einmal."

export async function sendSurvey(_prev: SurveyState, formData: FormData): Promise<SurveyState> {
  const spam = spamReason(formData)
  const flag = spam ? `[Spamverdacht: ${spam}] ` : ""
  if (spam) {
    const seconds = Math.round((Date.now() - Number(formData.get("startedAt"))) / 1000)
    logOutcome("suspected-spam (still sent)", { reason: spam, seconds: Number.isNaN(seconds) ? -1 : seconds })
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
      subject: `${flag}Verlosung: ${d.praxis ?? d.email}`,
      text: [
        `Teilnahme an der Verlosung „${campaign.name}“`,
        "",
        `Name: ${d.name ?? "– (freiwillig, nicht angegeben)"}`,
        `Praxis und Ort: ${d.praxis ?? "– (freiwillig, nicht angegeben; beim Gewinn erfragen)"}`,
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
    subject: `${flag}Umfrage: neue Antwort${d.fachrichtung ? ` (${d.fachrichtung})` : ""}`,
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

export type DrawState = {
  status: "idle" | "success" | "error"
  message?: string
  errors?: Partial<Record<"praxis" | "email" | "bedingungen", string>>
  values?: { praxis?: string; email?: string }
  reason?: string
}

const drawSchema = z.object({
  praxis: z
    .string({ error: "Bitte geben Sie den Namen Ihrer Praxis an." })
    .trim()
    .min(2, { error: "Bitte geben Sie den Namen Ihrer Praxis an." })
    .max(200),
  email: z.email({ error: "Bitte geben Sie eine gültige E-Mail-Adresse an." }).max(200),
  bedingungen: z.string({ error: "Bitte bestätigen Sie die Teilnahmebedingungen." }).min(1),
})

/**
 * Quick entry at the top of /umfrage: practice name and email, nothing else. The survey stays
 * optional and has no influence on the chance to win. Sent as its own email, like the draw
 * entry at the end of the survey.
 */
export async function enterDraw(_prev: DrawState, formData: FormData): Promise<DrawState> {
  const values = { praxis: optional(formData.get("praxis")), email: optional(formData.get("email")) }

  // Two fields and a tick can be done quickly with autofill, so a shorter minimum time here.
  const spam = spamReason(formData, 2000)
  const flag = spam ? `[Spamverdacht: ${spam}] ` : ""
  if (spam) {
    const seconds = Math.round((Date.now() - Number(formData.get("startedAt"))) / 1000)
    logOutcome("draw-only suspected-spam (still sent)", { reason: spam, seconds: Number.isNaN(seconds) ? -1 : seconds })
  }
  if (!campaignOpen()) {
    logOutcome("draw-only closed")
    return { status: "error", message: "Die Verlosung ist beendet. Vielen Dank für Ihr Interesse.", values, reason: "closed" }
  }

  const parsed = drawSchema.safeParse({ ...values, bedingungen: optional(formData.get("bedingungen")) })
  if (!parsed.success) {
    const errors: DrawState["errors"] = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof NonNullable<DrawState["errors"]>
      if (!errors[key]) errors[key] = issue.message
    }
    const fields = Object.keys(errors).join(",")
    logOutcome("draw-only invalid", { fields })
    return { status: "error", message: "Bitte prüfen Sie die markierten Felder.", errors, values, reason: `invalid:${fields}` }
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  const from = process.env.CONTACT_FROM_EMAIL
  if (!apiKey || !to || !from) {
    console.error("Draw: RESEND_API_KEY, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL is missing.")
    logOutcome("draw-only not-sent", { reason: "missing-env" })
    return { status: "error", message: errorMessage, values, reason: "missing-env" }
  }

  const d = parsed.data
  const { error } = await new Resend(apiKey).emails.send({
    from,
    to,
    replyTo: d.email,
    subject: `${flag}Verlosung (Schnellteilnahme): ${d.praxis}`,
    text: [
      `Teilnahme an der Verlosung „${campaign.name}“ – direkt oben auf /umfrage, ohne Umfrage.`,
      "",
      `Praxis: ${d.praxis}`,
      `E-Mail: ${d.email}`,
      "",
      "Teilnahmebedingungen bestätigt. Keine Werbe-E-Mails erlaubt.",
      `Diese Daten nur für die Verlosung verwenden. Nach der Auslosung am ${campaign.drawLabel} löschen, außer beim Gewinner.`,
    ].join("\n"),
  })
  if (error) {
    console.error("Draw: Resend error", error)
    logOutcome("draw-only not-sent", { reason: "resend", error: error.name })
    return { status: "error", message: errorMessage, values, reason: "resend" }
  }

  logOutcome("draw-only sent")
  return { status: "success" }
}
