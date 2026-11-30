import type { Metadata } from "next"
import Link from "next/link"
import { BabyIcon, HomeIcon, PersonStandingIcon, UsersIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { OnlyIn } from "./_components/only-in"
import { PhoneLink } from "./_components/phone-link"
import { TextLink, Wrap } from "./_components/ui"
import { practice } from "./_data"

export const metadata: Metadata = { title: "Start" }

const groups = [
  {
    icon: BabyIcon,
    title: "Kinder",
    text: "Zum Beispiel, wenn ein Kind sich schwer konzentrieren kann oder beim Malen und Schreiben Mühe hat.",
  },
  {
    icon: PersonStandingIcon,
    title: "Erwachsene",
    text: "Zum Beispiel nach einem Unfall, einer Operation an der Hand oder einem Schlaganfall.",
  },
  {
    icon: UsersIcon,
    title: "Ältere Menschen",
    text: "Zum Beispiel, wenn Anziehen, Kochen oder Einkaufen schwerer geworden sind.",
  },
]

export default function DemoStart() {
  return (
    <>
      <section className="py-14 sm:py-20">
        <Wrap className="grid items-start gap-10 lg:grid-cols-[1fr_22rem]">
          <div>
            <h1 className="text-4xl leading-tight font-semibold text-balance sm:text-5xl">
              Ergotherapie für Kinder, Erwachsene und ältere Menschen.
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted-foreground">
              Wir üben mit Ihnen, was im Alltag schwerfällt. In Ruhe, in einfacher Sprache und mit Zeit für Ihre Fragen.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`${practice.base}/termin`} className={cn(buttonVariants(), "h-12 px-6 text-base")}>
                Termin anfragen
              </Link>
              <Link
                href={`${practice.base}/erste-stunde`}
                className={cn(buttonVariants({ variant: "outline" }), "h-12 px-6 text-base")}
              >
                Ihre erste Stunde
              </Link>
            </div>
          </div>

          <aside className="rounded-2xl border bg-card p-6">
            <h2 className="text-2xl font-semibold">So erreichen Sie uns</h2>
            <p className="mt-4 text-muted-foreground">Rufen Sie gerne an:</p>
            <div className="mt-1 text-xl">
              <PhoneLink />
            </div>
            <h3 className="mt-6 font-semibold">Öffnungszeiten</h3>
            <ul className="mt-2 space-y-1">
              {practice.hours.map((h) => (
                <li key={h.days}>
                  {h.days}
                  <br />
                  <span className="font-medium">{h.time}</span>
                </li>
              ))}
            </ul>
            <OnlyIn pkg="praxis">
              <p className="mt-6 rounded-lg bg-accent p-4 text-accent-foreground">
                Freie Plätze: Dienstag und Donnerstag nachmittags. Alle anderen Zeiten über die Warteliste.
              </p>
            </OnlyIn>
          </aside>
        </Wrap>
      </section>

      <section className="bg-muted/40 py-14 sm:py-20">
        <Wrap>
          <h2 className="text-3xl font-semibold">Für wen wir da sind</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {groups.map((g) => (
              <li key={g.title} className="rounded-xl border bg-card p-6">
                <g.icon className="size-8 text-primary" aria-hidden />
                <h3 className="mt-4 text-xl font-semibold">{g.title}</h3>
                <p className="mt-2 text-lg text-muted-foreground">{g.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 flex items-start gap-3 text-lg">
            <HomeIcon className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
            <span>
              Wenn Sie nicht in die Praxis kommen können, besuchen wir Sie auch zu Hause. Das muss auf Ihrer Verordnung
              stehen.
            </span>
          </p>
        </Wrap>
      </section>

      <section className="py-14 sm:py-20">
        <Wrap>
          <h2 className="text-3xl font-semibold">Neu bei uns? So geht es los.</h2>
          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              { title: "Verordnung holen", text: "Ihre Ärztin oder Ihr Arzt schreibt Ihnen eine Verordnung für Ergotherapie." },
              { title: "Termin anfragen", text: "Online oder am Telefon. Wir melden uns und finden eine passende Zeit." },
              { title: "Erste Stunde", text: "Wir lernen uns kennen und besprechen, was Ihnen wichtig ist." },
            ].map((step, i) => (
              <li key={step.title} className="rounded-xl border bg-card p-6">
                <span className="flex size-10 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground" aria-hidden>
                  {i + 1}
                </span>
                <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-lg text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-lg">
            Was Sie mitbringen und wie die erste Stunde abläuft, steht auf der Seite{" "}
            <TextLink href={`${practice.base}/erste-stunde`}>Ihre erste Stunde</TextLink>.
          </p>
        </Wrap>
      </section>
    </>
  )
}
