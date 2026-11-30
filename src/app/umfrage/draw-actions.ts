"use server"

import { Resend } from "resend"
import { z } from "zod"

import { campaign, campaignOpen } from "@/content/campaign"

export type DrawState = { status: "idle" | "success" | "error"; message?: string }

const optional = (value: FormDataEntryValue | null) =>
  typeof value === "string" && value.trim() !== "" ? value.trim() : undefined

const schema = z.object({
  name: z.string().min(2).max(200),
  praxis: z.string().min(2).max(200),
  ort: z.string().min(2).max(120),
  email: z.email().max(200),
  bedingungen: z.literal("ja"),
})

/**
 * Entry for the prize draw. Sent separately from the survey answers,
 * so the answers stay anonymous and have no influence on the draw.
 */
export async function enterDraw(_prev: DrawState, formData: FormData): Promise<DrawState> {
  // Honeypot: bots get a fake success.
  if (optional(formData.get("website"))) return { status: "success" }

  if (!campaignOpen()) {
    return { status: "error", message: `Die Verlosung ist am ${campaign.endsLabel} zu Ende gegangen. Danke, dass Sie mitmachen wollten.` }
  }

  const parsed = schema.safeParse({
    name: optional(formData.get("name")),
    praxis: optional(formData.get("praxis")),
    ort: optional(formData.get("ort")),
    email: optional(formData.get("email")),
    bedingungen: optional(formData.get("bedingungen")),
  })

  if (!parsed.success) {
    const missingConsent = parsed.error.issues.some((i) => i.path[0] === "bedingungen")
    return {
      status: "error",
      message: missingConsent
        ? "Bitte bestätigen Sie noch die Teilnahmebedingungen."
        : "Bitte füllen Sie alle Felder aus und prüfen Sie Ihre E-Mail-Adresse.",
    }
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  const from = process.env.CONTACT_FROM_EMAIL
  if (!apiKey || !to || !from) {
    console.error("Draw: RESEND_API_KEY, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL is missing.")
    return { status: "error", message: "Ihre Teilnahme konnte gerade nicht gesendet werden. Bitte versuchen Sie es gleich noch einmal." }
  }

  const d = parsed.data
  const { error } = await new Resend(apiKey).emails.send({
    from,
    to,
    replyTo: d.email,
    subject: `Verlosung: ${d.praxis}, ${d.ort}`,
    text: [
      `Teilnahme an der Verlosung „${campaign.name}“`,
      "",
      `Name: ${d.name}`,
      `Praxis: ${d.praxis}`,
      `Ort: ${d.ort}`,
      `E-Mail: ${d.email}`,
      "",
      "Teilnahmebedingungen bestätigt.",
      `Werbe-E-Mails erlaubt: ${optional(formData.get("newsletter")) ? "ja" : "nein"}`,
      `Diese Daten nur für die Verlosung verwenden. Nach der Auslosung am ${campaign.drawLabel} löschen, außer beim Gewinner und bei erlaubten Werbe-E-Mails.`,
    ].join("\n"),
  })

  if (error) {
    console.error("Draw: Resend error", error)
    return { status: "error", message: "Ihre Teilnahme konnte gerade nicht gesendet werden. Bitte versuchen Sie es gleich noch einmal." }
  }
  return { status: "success" }
}
