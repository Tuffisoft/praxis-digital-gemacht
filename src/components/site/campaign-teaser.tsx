import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon, MessageCircleQuestionIcon } from "lucide-react"

import { campaign } from "@/content/campaign"

import { GoldenCard } from "./motion/golden-card"
import { Reveal } from "./reveal"

/**
 * Winter campaign under the homepage hero: two cards side by side.
 * The draw (gold, the main action) and the survey (optional, quieter).
 */
export function CampaignTeaser() {
  if (!campaign.active) return null
  return (
    <div>
      <h2 id="aktion" className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        Winter-Aktion 2026
      </h2>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
        {campaign.name}. Mitmachen bis {campaign.endsLabel}.
      </p>

      <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="flex flex-col justify-center rounded-3xl border bg-card p-6 sm:p-8">
          <GoldenCard
            href="/verlosung"
            label="Verlosung"
            title="Eine neue Website für Ihre Praxis"
            value={campaign.prize.value.replace(" ", " ")}
            amount={campaign.prize.amount}
            footer={`Auslosung am ${campaign.drawLabel}`}
            className="mx-auto w-full max-w-md"
          />
        </div>

        <Reveal delay={0.1} className="h-full">
          <Link
            href="/umfrage#umfrage-fragen"
            className="group flex h-full items-end gap-4 overflow-hidden rounded-3xl border bg-card p-6 transition-colors hover:border-primary/40 sm:p-8"
          >
            <div className="flex-1 self-center">
              <p className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                <MessageCircleQuestionIcon className="size-4" aria-hidden />
                Umfrage, freiwillig
              </p>
              <p className="mt-4 font-heading text-2xl font-semibold tracking-tight text-balance">
                Was macht Ihren Praxisalltag schwer?
              </p>
              <p className="mt-2 text-muted-foreground">
                Drei kurze Fragen, anonym. Ihre Antworten zeigen uns, was wir zuerst einfacher machen sollten.
              </p>
              <p className="mt-5 inline-flex items-center gap-1 font-medium text-primary">
                Zu den Fragen
                <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </p>
            </div>
            <Image
              src="/aktion/fi-lupe.webp"
              alt=""
              width={421}
              height={1089}
              sizes="7rem"
              className="hidden h-auto w-24 shrink-0 sm:block lg:w-28"
            />
          </Link>
        </Reveal>
      </div>
    </div>
  )
}
