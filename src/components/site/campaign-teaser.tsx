import Image from "next/image"
import Link from "next/link"
import { GiftIcon } from "lucide-react"

import { campaign } from "@/content/campaign"

import { PrimaryLink, SecondaryLink } from "./blocks"

/** December campaign on the homepage: survey, prize, and a pointer to the demo practice. */
export function CampaignTeaser() {
  if (!campaign.active) return null
  return (
    <div className="grid items-center gap-8 overflow-hidden rounded-3xl border bg-card p-6 shadow-sm sm:p-10 lg:grid-cols-[1fr_15rem]">
      <div>
        <p className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
          <GiftIcon className="size-4" aria-hidden />
          Dezember-Aktion bis {campaign.endsLabel}
        </p>
        <h2 id="aktion" className="mt-4 font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {campaign.name}
        </h2>
        <p className="mt-4 max-w-2xl text-lg">
          Beantworten Sie drei kurze Fragen zu Ihrem Praxisalltag. Unter allen Praxen, die mitmachen, verlosen wir{" "}
          {campaign.prize.short}. {campaign.prize.sentence}
        </p>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
          Wie einfach Ihr Alltag damit werden kann, sehen Sie in unserer Beispielpraxis.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <PrimaryLink href="/umfrage">Zur Umfrage, 2 Minuten</PrimaryLink>
          <SecondaryLink href="/beispielpraxis">Beispielpraxis ausprobieren</SecondaryLink>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Teilnahme kostenlos.{" "}
          <Link href="/umfrage/teilnahmebedingungen" className="underline underline-offset-4 hover:text-foreground">
            Teilnahmebedingungen
          </Link>
        </p>
      </div>
      <div className="mx-auto hidden w-56 overflow-hidden rounded-2xl bg-white lg:block">
        <Image src="/team/fi.webp" alt="" width={898} height={1200} sizes="15rem" className="h-auto w-full" />
      </div>
    </div>
  )
}
