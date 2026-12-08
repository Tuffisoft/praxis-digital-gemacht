/**
 * Winter campaign (December to January): take part in the survey, win a website.
 * Everything about it lives here: dates, prize and wording on all pages come from this file.
 * To end the campaign early, set `active` to false. After `endsAt` the draw form closes by itself.
 */
export const campaign = {
  active: true,
  name: "Mit neuer Website ins neue Jahr",
  /** Last moment to enter, German time */
  endsAt: "2027-01-31T23:59:59+01:00",
  endsLabel: "31. Januar 2027",
  drawLabel: "8. Februar 2027",
  /** Days the winner has to reply before we draw again */
  replyDays: 14,
  prize: {
    short: "eine neue Website für Ihre Praxis",
    /** One sentence for teasers */
    sentence: "Sie bekommen das Paket Schaufenster mit Einrichtung und den ersten 12 Monaten kostenlos, im Wert von 1.890 €.",
    title: "Paket Schaufenster: Einrichtung und die ersten 12 Monate kostenlos",
    value: "1.890 €",
    /** Same value as a number, for the rolling counter */
    amount: 1890,
    detail:
      "Die Einrichtung (1.290 €) und der Monatspreis für die ersten 12 Monate (zusammen 600 €) entfallen. Danach entscheiden Sie selbst, ob Sie zum normalen Preis weitermachen. Es entsteht kein Vertrag, den Sie kündigen müssten.",
  },
}

export function campaignOpen(now = new Date()) {
  return campaign.active && now <= new Date(campaign.endsAt)
}
