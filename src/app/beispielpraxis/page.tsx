import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon, HomeIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { OnlyIn } from "./_components/only-in"
import { PhoneLink } from "./_components/phone-link"
import { TextLink, Wrap } from "./_components/ui"
import { photos, practice } from "./_data"

export const metadata: Metadata = { title: "Start" }

const groups = [
  {
    photo: photos.kinder,
    title: "Kinder",
    text: "Wenn ein Kind sich schwer konzentrieren kann oder beim Malen und Schreiben Mühe hat. Bei uns wird dabei viel gespielt.",
  },
  {
    photo: photos.erwachsene,
    title: "Erwachsene",
    text: "Nach einem Unfall, einer Operation an der Hand oder einem Schlaganfall. Wir üben, was Sie im Alltag brauchen.",
  },
  {
    photo: photos.aeltere,
    title: "Ältere Menschen",
    text: "Wenn Anziehen, Kochen oder Einkaufen schwerer geworden sind. Auf Wunsch auch bei Ihnen zu Hause.",
  },
]

/** A hand-drawn looking underline in the practice's sunny accent colour. */
function Swoosh({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block">
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden
        viewBox="0 0 200 20"
        preserveAspectRatio="none"
        className="absolute -bottom-1 left-0 z-0 h-4 w-full text-[var(--demo-sun)]"
      >
        <path d="M2 14 C 50 4, 120 4, 198 12" stroke="currentColor" strokeWidth="9" fill="none" strokeLinecap="round" />
      </svg>
    </span>
  )
}

export default function DemoStart() {
  return (
    <>
      {/* Hero: big photo, text beside it */}
      <section className="overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24">
        <Wrap className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <div>
            <p className="text-lg font-medium text-primary">Ergotherapie in Musterstadt</p>
            <h1 className="mt-3 text-4xl leading-[1.1] font-semibold text-balance sm:text-6xl">
              Schritt für Schritt <Swoosh>zurück</Swoosh> in den Alltag.
            </h1>
            <p className="mt-6 max-w-xl text-xl leading-relaxed text-muted-foreground">
              Wir üben mit Ihnen und Ihrem Kind, was im Alltag schwerfällt. In Ruhe, mit viel Geduld und mit Spaß an
              kleinen Fortschritten.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`${practice.base}/termin`} className={cn(buttonVariants(), "h-13 rounded-full px-7 text-base")}>
                Termin anfragen
              </Link>
              <Link
                href={`${practice.base}/erste-stunde`}
                className={cn(buttonVariants({ variant: "outline" }), "h-13 rounded-full px-7 text-base")}
              >
                Neu bei uns?
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[2.5rem_2.5rem_2.5rem_0.75rem] shadow-xl">
              <Image
                src={photos.hero.src}
                alt={photos.hero.alt}
                width={photos.hero.width}
                height={photos.hero.height}
                priority
                sizes="(min-width: 1024px) 600px, 100vw"
                className="h-auto w-full"
              />
            </div>
            <div className="absolute -bottom-6 left-4 max-w-[17rem] rounded-2xl border bg-card p-4 shadow-lg sm:-left-6">
              <p className="text-sm text-muted-foreground">Heute für Sie da</p>
              <p className="font-semibold">Montag bis Donnerstag 8 bis 18 Uhr</p>
              <div className="mt-1">
                <PhoneLink />
              </div>
            </div>
            <OnlyIn pkg="praxis">
              <div className="absolute -top-4 right-4 rounded-full bg-[var(--demo-sun)] px-4 py-2 text-sm font-semibold text-neutral-900 shadow-md">
                Freie Plätze: Di und Do nachmittags
              </div>
            </OnlyIn>
          </div>
        </Wrap>
      </section>

      {/* Personal greeting from the owner */}
      <section className="bg-accent/60 py-16 sm:py-24">
        <Wrap className="grid items-center gap-10 md:grid-cols-[14rem_1fr] lg:gap-16">
          <div className="mx-auto size-52 overflow-hidden rounded-full border-4 border-background shadow-lg md:size-56">
            <Image
              src={photos.portrait.src}
              alt={photos.portrait.alt}
              width={photos.portrait.width}
              height={photos.portrait.height}
              sizes="14rem"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold sm:text-4xl">Hallo, ich bin Lena.</h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed">
              <p>
                Seit 2014 gibt es unsere Praxis in der Lindenstraße. Wir sind vier Frauen, die ihren Beruf lieben: drei
                Ergotherapeutinnen und Sabine am Empfang.
              </p>
              <p>
                Mir ist wichtig, dass sich bei uns alle wohlfühlen. Kinder dürfen bei uns laut sein, und wer langsamer
                ist, bekommt mehr Zeit. Fragen Sie alles, was Sie wissen möchten. Es gibt keine dummen Fragen.
              </p>
            </div>
            <p className="mt-6 font-serif text-2xl text-primary italic">Ihre Lena Mustermann</p>
          </div>
        </Wrap>
      </section>

      {/* Who we help, with photos */}
      <section className="py-16 sm:py-24">
        <Wrap>
          <h2 className="text-3xl font-semibold sm:text-4xl">Für wen wir da sind</h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {groups.map((g) => (
              <li key={g.title} className="group overflow-hidden rounded-3xl border bg-card">
                <div className="aspect-[4/3] overflow-hidden">
                  <Image
                    src={g.photo.src}
                    alt={g.photo.alt}
                    width={g.photo.width}
                    height={g.photo.height}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold">{g.title}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-muted-foreground">{g.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-8 flex items-start gap-3 text-lg">
            <HomeIcon className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
            <span>
              Sie können nicht in die Praxis kommen? Dann besuchen wir Sie zu Hause. Das muss auf Ihrer Verordnung
              stehen.
            </span>
          </p>
        </Wrap>
      </section>

      {/* First steps */}
      <section className="pb-16 sm:pb-24">
        <Wrap>
          <div className="grid overflow-hidden rounded-[2.5rem] bg-primary text-primary-foreground md:grid-cols-[1.2fr_1fr]">
            <div className="p-8 sm:p-12">
              <h2 className="text-3xl font-semibold sm:text-4xl">Neu bei uns? So geht es los.</h2>
              <ol className="mt-8 space-y-6">
                {[
                  { title: "Verordnung holen", text: "Ihre Ärztin oder Ihr Arzt schreibt Ihnen eine Verordnung für Ergotherapie." },
                  { title: "Termin anfragen", text: "Online oder am Telefon. Wir melden uns und finden eine passende Zeit." },
                  { title: "Erste Stunde", text: "Wir lernen uns kennen und besprechen, was Ihnen wichtig ist." },
                ].map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span
                      aria-hidden
                      className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[var(--demo-sun)] font-semibold text-neutral-900"
                    >
                      {i + 1}
                    </span>
                    <span>
                      <span className="block text-xl font-semibold">{step.title}</span>
                      <span className="block text-lg opacity-90">{step.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <Link
                href={`${practice.base}/erste-stunde`}
                className="mt-8 inline-flex items-center gap-2 text-lg font-semibold underline underline-offset-4"
              >
                Was Sie zur ersten Stunde mitbringen
                <ArrowRightIcon className="size-5" aria-hidden />
              </Link>
            </div>
            <div className="relative min-h-64">
              <Image
                src={photos.knete.src}
                alt={photos.knete.alt}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Fragen zu Verordnung oder Zuzahlung? Die wichtigsten Wörter erklären wir auf der Seite{" "}
            <TextLink href={`${practice.base}/ergotherapie`}>Ergotherapie bei uns</TextLink>.
          </p>
        </Wrap>
      </section>
    </>
  )
}
