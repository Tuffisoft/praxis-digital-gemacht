import type { Metadata } from "next"
import Image from "next/image"
import { HandshakeIcon, SparklesIcon } from "lucide-react"

import { Container, Eyebrow, PrimaryLink, Section, SectionTitle } from "@/components/site/blocks"
import { OfferForm } from "@/components/site/offer-form"
import { DrawnCheck, Reveal, StaggerItem, StaggerList } from "@/components/site/reveal"
import { pilotPractices } from "@/content/offers"
import { personas } from "@/content/personas"

export const metadata: Metadata = {
  title: `Wir suchen ${pilotPractices.count} Pilotpraxen in ${pilotPractices.region}`,
  description:
    "Heilmittelpraxen in Lippe gesucht: Sagen Sie uns, was Ihren Praxisalltag leichter macht, und sehen Sie neue Funktionen als Erste.",
  alternates: { canonical: pilotPractices.path },
  // Shared on door cards and directly with practices; not meant for search results.
  robots: { index: false, follow: true },
}

export default function PilotpraxenPage() {
  const faces = personas.slice(0, 4)
  return (
    <>
      <div className="relative overflow-hidden border-b bg-muted/40">
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 -left-24 size-96 rounded-full bg-primary/10 blur-3xl"
        />
        <Container className="relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <Eyebrow>Winter 2026/27 · {pilotPractices.region}</Eyebrow>
            <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              Wir suchen {pilotPractices.count} Pilotpraxen in {pilotPractices.region}.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl">
              Sie kennen den Praxisalltag. Wir bauen die digitale Seite dazu. Als Pilotpraxis sagen Sie uns, was
              wirklich hilft, und sehen es als Erste.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <PrimaryLink href="#anfrage">Als Pilotpraxis melden</PrimaryLink>
              <p className="text-sm text-muted-foreground">Für Ergotherapie, Logopädie, Physiotherapie und Podologie.</p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <figure>
              <div className="mx-auto grid max-w-md grid-cols-2 gap-4">
                {faces.map((person, i) => (
                  <div
                    key={person.name}
                    className="overflow-hidden rounded-2xl border bg-white shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:rotate-0"
                    style={{ transform: `rotate(${[-2, 2, 1.5, -1.5][i]}deg)` }}
                  >
                    <Image
                      src={person.image}
                      alt={`${person.name}, ${person.role}`}
                      width={898}
                      height={1200}
                      sizes="(min-width: 1024px) 12rem, 45vw"
                      className="aspect-[4/5] h-auto w-full object-cover object-top"
                    />
                  </div>
                ))}
              </div>
              <figcaption className="mt-4 text-center text-sm text-muted-foreground">
                Anna, Kalli, Hektor und Thea sind erfundene Figuren. Die Pilotpraxen sind echt.
              </figcaption>
            </figure>
          </Reveal>
        </Container>
      </div>

      <Section aria-labelledby="pilot">
        <Reveal>
          <SectionTitle id="pilot">Was heißt Pilotpraxis?</SectionTitle>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Wenig Aufwand für Sie, viel Wirkung für Praxen wie Ihre.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Reveal className="rounded-2xl border bg-card p-6 sm:p-8">
            <p className="flex items-center gap-2 text-lg font-semibold">
              <HandshakeIcon className="size-5 text-primary" aria-hidden />
              Was Sie tun
            </p>
            <StaggerList className="mt-5 space-y-4">
              {pilotPractices.asks.map((text, i) => (
                <StaggerItem key={text} className="flex items-start gap-3 text-base">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border-2 border-primary text-primary">
                    <span className="text-xs font-semibold">{i + 1}</span>
                  </span>
                  {text}
                </StaggerItem>
              ))}
            </StaggerList>
          </Reveal>
          <Reveal delay={0.1} className="rounded-2xl border border-primary/30 bg-primary/5 p-6 sm:p-8">
            <p className="flex items-center gap-2 text-lg font-semibold">
              <SparklesIcon className="size-5 text-primary" aria-hidden />
              Was Sie davon haben
            </p>
            <ul className="mt-5 space-y-4">
              {pilotPractices.gets.map((text, i) => (
                <li key={text} className="flex items-start gap-3 text-base">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <DrawnCheck delay={0.2 + i * 0.15} />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section aria-labelledby="anfrage-titel" className="border-t bg-muted/30">
        <div id="anfrage" className="mx-auto max-w-3xl scroll-mt-28">
          <SectionTitle id="anfrage-titel">Als Pilotpraxis melden</SectionTitle>
          <p className="mt-4 mb-8 text-lg text-muted-foreground">
            Wir melden uns und vereinbaren ein kurzes Gespräch. Unverbindlich.
          </p>
          <OfferForm
            kind="pilot"
            successText="Wir melden uns bei Ihnen, um ein kurzes Gespräch zu vereinbaren. Eine Bestätigung ist unterwegs."
          />
        </div>
      </Section>
    </>
  )
}
