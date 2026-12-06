import type { Metadata } from "next"
import Image from "next/image"
import {
  CalendarCheckIcon,
  ContactIcon,
  EyeIcon,
  MailIcon,
  SearchCheckIcon,
  SmartphoneIcon,
  type LucideIcon,
  AccessibilityIcon,
} from "lucide-react"

import { Container, Eyebrow, PrimaryLink, Section, SectionTitle } from "@/components/site/blocks"
import { DataPromise, OfferForm } from "@/components/site/offer-form"
import { DrawnCheck, Reveal, StaggerItem, StaggerList } from "@/components/site/reveal"
import { websiteCheck } from "@/content/offers"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Kostenloser Website-Check für Heilmittelpraxen",
  description: `Wir prüfen Ihre Praxis-Website auf Lesbarkeit, Handy, Terminanfrage, Kontakt und Barrierefreiheit. Kostenlos, Bericht ${websiteCheck.turnaround}.`,
  alternates: { canonical: websiteCheck.path },
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: site.name,
    url: websiteCheck.path,
    title: "Wie gut ist Ihre Praxis-Website? Wir schauen kostenlos nach.",
    description: `Kurzer Bericht per E-Mail, ${websiteCheck.turnaround}. Für Heilmittelpraxen.`,
    images: [{ url: "/aktion/og-website-check.jpg", width: 1200, height: 630, alt: "Fi prüft eine Website mit der Lupe" }],
  },
  twitter: { card: "summary_large_image" },
  // Shared on door cards and directly with practices; not meant for search results.
  robots: { index: false, follow: true },
}

const icons: LucideIcon[] = [EyeIcon, SmartphoneIcon, CalendarCheckIcon, ContactIcon, AccessibilityIcon]

const steps = [
  { icon: SearchCheckIcon, title: "Sie fragen an", text: "Name, Praxis, Website-Adresse. Dauert eine Minute." },
  { icon: EyeIcon, title: "Wir schauen genau hin", text: "Auf dem Handy und am Computer, so wie Ihre Patienten." },
  {
    icon: MailIcon,
    title: "Sie bekommen den Bericht",
    text: `Per E-Mail, ${websiteCheck.turnaround}. Kurz, verständlich, ohne Fachchinesisch.`,
  },
]

export default function WebsiteCheckPage() {
  return (
    <>
      <div className="relative overflow-hidden border-b bg-muted/40">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 -right-32 size-96 rounded-full bg-primary/10 blur-3xl"
        />
        <Container className="relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <Eyebrow>Kostenlos für Heilmittelpraxen</Eyebrow>
            <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              Wie gut ist Ihre Praxis-Website? <span className="text-primary">Wir schauen nach.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl">
              Sie bekommen einen kurzen Bericht per E-Mail, {websiteCheck.turnaround}. Was gut ist, was Patienten
              stört und was sich leicht verbessern lässt.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <PrimaryLink href="#anfrage">Kostenlosen Check anfragen</PrimaryLink>
              <p className="text-sm text-muted-foreground">Kein Verkaufsgespräch. Kein Vertrag.</p>
            </div>
          </Reveal>

          {/* A preview of the report: what the practice gets, with Fi giving the thumbs-up. */}
          <Reveal delay={0.15} className="relative">
            <Image
              src="/aktion/fi-checkliste.webp"
              alt=""
              width={469}
              height={1074}
              sizes="10rem"
              priority
              className="pointer-events-none absolute -bottom-6 -left-16 z-10 hidden h-auto w-32 drop-shadow-sm xl:block 2xl:-left-20 2xl:w-36"
            />
            <div className="relative mx-auto w-full max-w-md rounded-2xl border bg-card p-6 shadow-lg sm:p-8 xl:ml-auto xl:mr-0">
              <div className="flex items-center justify-between gap-4 border-b pb-4">
                <div>
                  <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Ihr Bericht</p>
                  <p className="font-heading text-lg font-semibold">Website-Check</p>
                </div>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">1–2 Seiten</span>
              </div>
              <ul className="mt-4 space-y-3">
                {websiteCheck.items.map((item, i) => (
                  <li key={item.title} className="flex items-center gap-3 text-base">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <DrawnCheck delay={0.3 + i * 0.12} />
                    </span>
                    {item.title}
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t pt-4 text-sm text-muted-foreground">
                Keine Website? Dann zeigen wir Ihnen, was Patienten heute suchen.
              </p>
            </div>
          </Reveal>
        </Container>
      </div>

      <Section aria-labelledby="pruefen">
        <Reveal>
          <SectionTitle id="pruefen">Was wir uns ansehen</SectionTitle>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Fünf Dinge, die für Ihre Patienten zählen. Wir prüfen sie so, wie Patienten Ihre Seite nutzen.
          </p>
        </Reveal>
        <StaggerList className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {websiteCheck.items.map((item, i) => {
            const Icon = icons[i] ?? SearchCheckIcon
            return (
              <StaggerItem
                key={item.title}
                className="group rounded-2xl border bg-card p-6 transition-shadow hover:shadow-md"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform group-hover:-translate-y-0.5">
                  <Icon className="size-5" aria-hidden />
                </span>
                <p className="mt-4 text-lg font-semibold">{item.title}</p>
                <p className="mt-1 text-muted-foreground">{item.text}</p>
              </StaggerItem>
            )
          })}
        </StaggerList>
      </Section>

      <Section aria-labelledby="ablauf" className="border-y bg-muted/30">
        <Reveal>
          <SectionTitle id="ablauf">So läuft es ab</SectionTitle>
        </Reveal>
        <StaggerList className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <StaggerItem key={step.title} className="relative rounded-2xl border bg-card p-6">
              <span className="font-heading text-5xl font-semibold text-primary/20">{i + 1}</span>
              <p className="mt-2 flex items-center gap-2 text-lg font-semibold">
                <step.icon className="size-5 text-primary" aria-hidden />
                {step.title}
              </p>
              <p className="mt-1 text-muted-foreground">{step.text}</p>
            </StaggerItem>
          ))}
        </StaggerList>
      </Section>

      <Section aria-labelledby="anfrage-titel">
        <div id="anfrage" className="grid scroll-mt-28 gap-12 lg:grid-cols-[1fr_20rem]">
          <div>
            <SectionTitle id="anfrage-titel">Check anfragen</SectionTitle>
            <p className="mt-4 mb-8 text-lg text-muted-foreground">
              Nur zwei Angaben nötig: Ihre Website und eine E-Mail-Adresse für den Bericht.
            </p>
            <OfferForm
              kind="check"
              successText={`Wir schauen uns Ihre Website an und schicken Ihnen den Bericht ${websiteCheck.turnaround}. Eine Bestätigung ist unterwegs.`}
            />
          </div>
          <aside className="h-fit space-y-4 rounded-2xl border bg-muted/40 p-6 text-base" aria-label="Wer schaut nach?">
            <Image
              src="/aktion/fi-lupe.webp"
              alt=""
              width={421}
              height={1089}
              sizes="7rem"
              className="mx-auto h-auto w-28"
            />
            <p className="text-lg font-semibold">Wer schaut nach?</p>
            <p className="text-muted-foreground">
              Studio Fi aus {site.city}. Wir bauen Websites für Heilmittelpraxen und kennen die typischen Stolpersteine.
            </p>
            <p className="text-sm text-muted-foreground">Fi ist unser gezeichnetes Maskottchen.</p>
            <DataPromise className="border-t pt-4" />
          </aside>
        </div>
      </Section>
    </>
  )
}
