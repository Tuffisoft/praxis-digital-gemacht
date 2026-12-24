import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRightIcon, CalendarCheckIcon, GiftIcon, MailIcon, RocketIcon } from "lucide-react"

import { Container, Eyebrow, Section, SectionTitle } from "@/components/site/blocks"
import { DaysLeft } from "@/components/site/motion/days-left"
import { GoldenCard } from "@/components/site/motion/golden-card"
import Counter from "@/components/site/motion/counter"
import { InfiniteSpiral } from "@/components/site/motion/infinite-spiral"
import { Ticker } from "@/components/site/motion/ticker"
import { DrawnCheck, Reveal, StaggerItem, StaggerList } from "@/components/site/reveal"
import { FunnelTracker } from "@/components/site/funnel-tracker"
import { campaign } from "@/content/campaign"
import { QuickDraw } from "@/app/umfrage/quick-draw"
import { featureGroups, formatEuro, packages } from "@/content/packages"

export const metadata: Metadata = {
  title: "Winter-Aktion: Praxis-Website gewinnen",
  description: `Wir verlosen unter Heilmittelpraxen eine neue Website im Wert von ${campaign.prize.value}: Paket Schaufenster mit Einrichtung und den ersten 12 Monaten kostenlos. Teilnahme in 30 Sekunden.`,
  alternates: { canonical: "/verlosung" },
  openGraph: { images: ["/aktion/og-website-check.jpg"] },
}

const EURO: Intl.NumberFormatOptions = { style: "currency", currency: "EUR", maximumFractionDigits: 0 }

/** The entry form in the hero of this page. */
const ENTER = "#schnell-teilnehmen"

const schaufenster = packages.find((p) => p.id === "schaufenster")!
const setup = schaufenster.setup ?? 0
const monthly = schaufenster.price ?? 0

/** Everything the prize includes, straight from the package table, so the page never promises more. */
const included = featureGroups.flatMap((g) => g.features.filter((f) => f.included.schaufenster).map((f) => f.label))

const tickerItems = [
  "Gut lesbar, auch auf dem Smartphone",
  "Vorlesefunktion auf jeder Seite",
  "Terminanfrage online",
  "Eintrag bei Google Maps",
  "E-Rechnungs-Eingang eingerichtet",
  "Hosting, Updates und Sicherheit",
  "Einfache Sprache",
  "Öffnungszeiten selbst ändern",
]

const spiralImages = [
  { src: "/beispielpraxis/lena-high-five.webp", alt: "" },
  { src: "/patients/gisela.webp", alt: "" },
  { src: "/beispielpraxis/handtherapie.webp", alt: "" },
  { src: "/patients/thomas.webp", alt: "" },
  { src: "/beispielpraxis/kinder-bausteine.webp", alt: "" },
  { src: "/patients/elif.webp", alt: "" },
  { src: "/beispielpraxis/senior-malen.webp", alt: "" },
  { src: "/patients/werner.webp", alt: "" },
  { src: "/beispielpraxis/knete.webp", alt: "" },
]

const steps = [
  {
    icon: MailIcon,
    title: "Eintragen",
    text: `Praxisname und E-Mail-Adresse, das dauert etwa 30 Sekunden. Möglich bis ${campaign.endsLabel}.`,
  },
  {
    icon: CalendarCheckIcon,
    title: "Auslosung",
    text: `Am ${campaign.drawLabel} losen wir aus und schreiben der Gewinnerpraxis eine E-Mail.`,
  },
  {
    icon: RocketIcon,
    title: "Ihre Website geht online",
    text: "In der Regel in fünf Tagen, sobald wir Ihre Angaben und Fotos haben. Wir richten alles für Sie ein.",
  },
]

const questions = [
  {
    q: "Kostet die Teilnahme etwas?",
    a: "Nein. Sie müssen nichts kaufen und gehen keinen Vertrag ein.",
  },
  {
    q: "Muss ich die Umfrage ausfüllen?",
    a: "Nein. Die drei Fragen sind freiwillig und haben keinen Einfluss auf Ihre Gewinnchance.",
  },

  {
    q: "Was passiert mit meinen Angaben?",
    a: "Wir nutzen sie nur für die Verlosung. Nach der Auslosung löschen wir die Angaben aller, die nicht gewonnen haben, außer Sie haben uns ausdrücklich E-Mails erlaubt.",
  },
]

export default function VerlosungPage() {
  if (!campaign.active) notFound()

  return (
    <>
      <FunnelTracker page="verlosung" />
      {/* Hero: heading, the entry form right here, and the golden ticket */}
      <div className="relative overflow-hidden border-b bg-muted/40">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 right-[-10rem] size-[32rem] rounded-full bg-primary/15 blur-3xl"
        />
        <Container className="relative grid items-start gap-8 py-12 sm:py-16 lg:grid-cols-2 lg:gap-x-14">
          <div className="lg:col-start-1 lg:row-start-1">
            <p className="inline-flex flex-wrap items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              <GiftIcon className="size-4" aria-hidden />
              Winter-Aktion
              <DaysLeft className="rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground" />
            </p>
            <h1 className="mt-5 font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              Gewinnen Sie eine neue Website für Ihre Praxis.
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Für Inhaber:innen und Leitungen von Physio-, Ergo-, Logopädie- und Podologiepraxen. Auslosung am{" "}
              {campaign.drawLabel}.
            </p>
          </div>

          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <QuickDraw headingLevel="h2" title="Jetzt teilnehmen" showSurveyHint={false} />
          </div>

          <GoldenCard
            href={ENTER}
            label="Goldenes Los"
            title="Paket Schaufenster: Einrichtung und 12 Monate kostenlos"
            value={campaign.prize.value.replace(" ", "\u00a0")}
            amount={campaign.prize.amount}
            footer={`Auslosung am ${campaign.drawLabel}`}
            className="mx-auto w-full max-w-md lg:col-start-1 lg:row-start-2 lg:mx-0"
          />
        </Container>
      </div>

      {/* Ticker: what the website can do */}
      <div className="border-b py-5">
        <Ticker
          items={tickerItems.map((t) => (
            <span key={t} className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-medium whitespace-nowrap shadow-xs">
              <span className="size-1.5 rounded-full bg-primary" aria-hidden />
              {t}
            </span>
          ))}
        />
      </div>

      {/* What the prize includes, with the spiral */}
      <Section aria-labelledby="gewinn">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_26rem]">
          <div>
            <Eyebrow>Der Gewinn</Eyebrow>
            <SectionTitle id="gewinn" className="scroll-mt-28">
              Eine Website, die Ihrer Praxis Arbeit abnimmt.
            </SectionTitle>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{schaufenster.summary}</p>
            <StaggerList className="mt-8 grid gap-3 sm:grid-cols-2">
              {included.map((label, i) => (
                <StaggerItem key={label} className="flex items-start gap-3 rounded-xl border bg-card p-4">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <DrawnCheck className="size-3.5" delay={0.15 + i * 0.06} />
                  </span>
                  <span>{label}</span>
                </StaggerItem>
              ))}
            </StaggerList>
            <Link
              href="/beispielpraxis"
              className="mt-6 inline-flex items-center gap-2 font-medium text-primary underline underline-offset-4 hover:text-primary/80"
            >
              So sieht eine Praxis-Website von uns aus
              <ArrowRightIcon className="size-4" aria-hidden />
            </Link>
          </div>
          <div className="hidden h-[34rem] sm:block">
            <InfiniteSpiral
              items={spiralImages}
              animationMode="auto"
              speed={0.55}
              radius={150}
              cardWidth={110}
              cardHeight={110}
              verticalSpacing={60}
              perspective={1000}
              cardRadius={14}
              centerScale={1.25}
              edgeBlur={5}
              cardsPerTurn={7}
              pauseOnHover
              direction="up"
              edgeFade={0.25}
              grayscale={1}
            />
          </div>
        </div>
      </Section>

      {/* What it is worth */}
      <Section aria-labelledby="wert" className="bg-muted/40">
        <Eyebrow>Der Wert</Eyebrow>
        <SectionTitle id="wert">Das zahlen Sie nicht.</SectionTitle>
        <div className="mt-8 grid gap-4 md:grid-cols-[1fr_auto_1fr_auto_1.2fr] md:items-center">
          <Reveal className="rounded-2xl border bg-card p-6">
            <p className="text-muted-foreground">Einrichtung</p>
            <p className="mt-1 font-heading text-3xl font-semibold">{formatEuro(setup)}</p>
          </Reveal>
          <p className="text-center font-heading text-3xl text-muted-foreground" aria-hidden>
            +
          </p>
          <Reveal delay={0.1} className="rounded-2xl border bg-card p-6">
            <p className="text-muted-foreground">12 Monate × {formatEuro(monthly)}</p>
            <p className="mt-1 font-heading text-3xl font-semibold">{formatEuro(monthly * 12)}</p>
          </Reveal>
          <p className="text-center font-heading text-3xl text-muted-foreground" aria-hidden>
            =
          </p>
          <Reveal delay={0.2} className="rounded-2xl bg-primary p-6 text-primary-foreground shadow-lg">
            <p className="opacity-90">Ihr Gewinn</p>
            <p className="mt-1 font-heading text-5xl font-semibold">
              <Counter value={setup + monthly * 12} locale="de-DE" format={EURO} fontSize="inherit" duration={0.9} />
            </p>
          </Reveal>
        </div>
        <p className="mt-6 max-w-3xl text-muted-foreground">{campaign.prize.detail}</p>
      </Section>

      {/* How it works */}
      <Section aria-labelledby="ablauf">
        <Eyebrow>So einfach geht es</Eyebrow>
        <SectionTitle id="ablauf">Drei Schritte, einer davon ist Ihrer.</SectionTitle>
        <StaggerList className="mt-8 grid gap-4 md:grid-cols-3">
          {steps.map((step, i) => (
            <StaggerItem key={step.title} className="rounded-2xl border bg-card p-6">
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <step.icon className="size-5" aria-hidden />
                </span>
                <span className="text-sm font-medium text-muted-foreground">Schritt {i + 1}</span>
              </div>
              <p className="mt-4 text-xl font-semibold">{step.title}</p>
              <p className="mt-2 text-muted-foreground">{step.text}</p>
            </StaggerItem>
          ))}
        </StaggerList>
      </Section>

      {/* Questions */}
      <Section aria-labelledby="fragen" className="pt-0 sm:pt-0">
        <SectionTitle id="fragen">Gut zu wissen</SectionTitle>
        <dl className="mt-8 grid gap-6 md:grid-cols-2">
          {questions.map((item) => (
            <div key={item.q}>
              <dt className="text-lg font-semibold">{item.q}</dt>
              <dd className="mt-1 text-muted-foreground">{item.a}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* Final call */}
      <Section className="pt-0 sm:pt-0">
        <Reveal className="rounded-2xl bg-primary px-6 py-12 text-primary-foreground sm:px-12 sm:py-16">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            30 Sekunden für eine neue Website.
          </h2>
          <Link
            href={ENTER}
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-md bg-background px-6 text-base font-medium text-foreground shadow-sm transition-colors hover:bg-background/90"
          >
            <GiftIcon className="size-5 text-primary" aria-hidden />
            Jetzt teilnehmen
          </Link>
        </Reveal>
      </Section>
    </>
  )
}
