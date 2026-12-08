import type { Metadata } from "next"
import { ClockIcon, HeartIcon, LayoutGridIcon } from "lucide-react"

import { Container, PageHeader } from "@/components/site/blocks"
import { campaign } from "@/content/campaign"

import { PrizeCard } from "./prize-card"
import { UmfrageFlow } from "./umfrage-flow"

export const metadata: Metadata = {
  title: "Umfrage für Heilmittelpraxen",
  description: "Drei kurze Fragen zu Ihrem Praxisalltag. Damit wir verstehen, was Heilmittelpraxen wirklich brauchen.",
  alternates: { canonical: "/umfrage" },
  // Shared directly with practices; not meant for search results.
  robots: { index: false, follow: true },
}

const points = [
  {
    icon: HeartIcon,
    title: "Wir hören zuerst zu",
    text: "Bevor wir etwas bauen, möchten wir verstehen, was Ihren Alltag schwer macht.",
  },
  {
    icon: ClockIcon,
    title: "Mehr Zeit für Ihre Patienten",
    text: "Viele kleine Aufgaben lassen sich leichter erledigen. Das schafft Luft für das, was Ihnen wichtig ist.",
  },
  {
    icon: LayoutGridIcon,
    title: "Alles an einem Ort",
    text: "Was Ihre Praxis braucht, bündeln wir an einer Stelle: auf Ihrer Website. Ohne fünf verschiedene Programme.",
  },
]

export default function UmfragePage() {
  return (
    <>
      {campaign.active ? (
        <PageHeader
          // Non-breaking space, so "1.890 €" stays on one line.
          title={`Website im Wert von ${campaign.prize.value.replace(" ", "\u00a0")} gewinnen`}
          lead="Praxisname und E-Mail eintragen, fertig. Die drei Fragen darunter sind freiwillig."
        />
      ) : (
        <PageHeader
          title="Was macht Ihren Praxisalltag schwer?"
          lead="Ihre Erfahrung zählt. Drei kurze Fragen, etwa eine Minute – auf Wunsch anonym."
        />
      )}

      <Container className="py-8 sm:py-12">
        <div className="grid min-w-0 gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
          <div className="self-start min-w-0">
            <UmfrageFlow />
          </div>

          <div className="min-w-0">
            <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">Worum es uns geht</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Telefon, Termine, Papierkram: Vieles davon lässt sich heute einfacher lösen, Schritt für Schritt und in
              Ihrem Tempo. Welche Aufgaben das bei Ihnen sind, wissen Sie am besten.
            </p>
            <ul className="mt-8 space-y-6">
              {points.map((point) => (
                <li key={point.title} className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <point.icon className="size-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-lg font-semibold">{point.title}</p>
                    <p className="mt-1 text-muted-foreground">{point.text}</p>
                  </div>
                </li>
              ))}
            </ul>

            {campaign.active && (
              <div className="mt-10">
                <PrizeCard />
              </div>
            )}
          </div>
        </div>
      </Container>
    </>
  )
}
