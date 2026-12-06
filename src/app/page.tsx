import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon, GiftIcon } from "lucide-react";

import {
  Container,
  CtaSection,
  PrimaryLink,
  SecondaryLink,
  Section,
  SectionTitle,
} from "@/components/site/blocks";
import { FaqList } from "@/components/site/faq-list";
import { CampaignTeaser } from "@/components/site/campaign-teaser";
import { DemoPreview } from "@/components/site/demo-preview";
import { campaign } from "@/content/campaign";
import { HomeHero } from "@/components/site/home-hero";
import { MeetFi } from "@/components/site/meet-fi";
import { PatientsOverview } from "@/components/site/patients";
import { Services, Steps } from "@/components/site/services";
import { faqsById } from "@/content/faq";
import { PersonaCard } from "@/components/site/persona";
import { JsonLd } from "@/components/site/json-ld";
import { personas } from "@/content/personas";
import { professionNav, site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} – Websites für Heilmittelpraxen` },
  description: site.description,
  alternates: { canonical: "/" },
};

const homepageStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      name: site.name,
      url: site.url,
      description: site.description,
      areaServed: { "@type": "Country", name: "Deutschland" },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Grabbestr. 3",
        postalCode: "32791",
        addressLocality: site.city,
        addressCountry: "DE",
      },
      telephone: site.phone,
      email: site.email,
      parentOrganization: { "@type": "Organization", name: site.parent },
    },
    {
      "@type": "WebPage",
      "@id": `${site.url}/#webpage`,
      url: `${site.url}/`,
      dateModified: "2026-11-30",
    },
  ],
};

const highlights = [
  "Gut lesbar für alle Altersgruppen",
  "Vorlesefunktion auf jeder Seite",
  "Terminanfrage statt Telefonschleife",
  "E-Rechnungs-Empfang eingerichtet",
];

export default function HomePage() {
  const faqItems = faqsById([
    "technik",
    "e-rechnung-schreiben",
    "barrierefrei",
  ]);

  return (
    <>
      <JsonLd data={homepageStructuredData} />
      <div className="border-b bg-muted/40">
        <Container className="py-14 sm:py-20">
          <HomeHero>
            {campaign.active && (
              <Link
                href="/umfrage"
                className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/15 sm:text-base"
              >
                <GiftIcon className="size-4 shrink-0" aria-hidden />
                <span>
                  Winter-Aktion: Praxis-Website im Wert von{" "}
                  {campaign.prize.value} gewinnen
                </span>
                <ArrowRightIcon className="size-4 shrink-0" aria-hidden />
              </Link>
            )}
            <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
              Ihre Praxis,{" "}
              <span className="text-primary">digital gemacht.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
              Wir bauen Websites für Heilmittelpraxen: gut lesbar, mit
              Vorlesefunktion und Terminanfrage. Und wir richten ein, was in
              Ihrer Praxis sonst digital anfällt. Sie behandeln weiter.
            </p>
            <ul className="mt-6 grid max-w-2xl gap-x-6 gap-y-2 sm:grid-cols-2">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <CheckIcon className="size-3.5" aria-hidden />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            {campaign.active ? (
              <>
                <div className="mt-8 flex flex-wrap gap-3">
                  <PrimaryLink href="/umfrage">
                    <GiftIcon className="size-5" aria-hidden />
                    Mitmachen: 3 Fragen, 2 Minuten
                  </PrimaryLink>
                  <SecondaryLink href="/kontakt">Erstgespräch anfragen</SecondaryLink>
                </div>
                <p className="mt-4 max-w-xl text-sm text-muted-foreground">
                  Unter allen Praxen, die bis {campaign.endsLabel} mitmachen,
                  verlosen wir {campaign.prize.short}. Teilnahme kostenlos.{" "}
                  <Link
                    href="/umfrage/teilnahmebedingungen"
                    className="underline underline-offset-4 hover:text-foreground"
                  >
                    Teilnahmebedingungen
                  </Link>
                  . Ein Angebot von Studio Fi aus Lage.
                </p>
              </>
            ) : (
              <>
                <div className="mt-8 flex flex-wrap gap-3">
                  <PrimaryLink href="/kontakt">Erstgespräch anfragen</PrimaryLink>
                  <SecondaryLink href="/beispielpraxis">Beispielpraxis ansehen</SecondaryLink>
                </div>
                <p className="mt-4 max-w-xl text-sm text-muted-foreground">
                  Wir melden uns {site.replyTime} und hören erst einmal zu.
                  Ein Angebot von Studio Fi aus Lage.
                </p>
              </>
            )}
          </HomeHero>
        </Container>
      </div>

      {campaign.active && (
        <Section aria-labelledby="aktion" className="pb-0 sm:pb-0">
          <CampaignTeaser />
        </Section>
      )}

      <Section aria-labelledby="alltag">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionTitle id="alltag">Wir kennen Ihren Alltag.</SectionTitle>
          </div>
          <div className="space-y-5 text-lg">
            <p>
              Ihr Tag gehört Ihren Patientinnen und Patienten. Trotzdem kommt
              das Digitale dazu: die Website, Terminanfragen, die E-Rechnung.
              Oft alles gleichzeitig und jedes Mal mit einem anderen Programm.
            </p>
            <p className="font-medium">
              Wir nehmen Ihnen das ab. Aus einer Hand, mit einem
              Ansprechpartner.
            </p>
          </div>
        </div>
        <p className="mt-12 text-lg text-muted-foreground">
          Lernen Sie Anna, Kalli, Hektor und Thea kennen. Vielleicht erkennen Sie sich wieder.
        </p>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {professionNav.map((item) => {
            const persona = personas.find((p) => `/${p.profession}` === item.href)
            if (!persona) return null
            return (
              <li key={item.href}>
                <PersonaCard persona={persona} href={item.href} label={item.label} />
              </li>
            )
          })}
        </ul>
      </Section>

      <Section aria-labelledby="patienten" className="bg-muted/40">
        <PatientsOverview />
      </Section>

      <Section
        id="leistungen"
        aria-labelledby="leistungen-titel"
      >
        <SectionTitle id="leistungen-titel">
          Was wir für Ihre Praxis machen
        </SectionTitle>
        <div className="mt-10">
          <Services />
        </div>
        <div className="mt-10">
          <SecondaryLink href="/pakete">Pakete und Preise ansehen</SecondaryLink>
        </div>
      </Section>

      <Section aria-labelledby="beispiel" className="bg-muted/40">
        <DemoPreview />
      </Section>

      <Section aria-labelledby="ablauf">
        <SectionTitle id="ablauf">So läuft es ab</SectionTitle>
        <div className="mt-10">
          <Steps />
        </div>
      </Section>

      <Section aria-labelledby="wer-wir-sind" className="bg-muted/40">
        <MeetFi />
      </Section>

      <Section aria-labelledby="fragen">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <SectionTitle id="fragen">Häufige Fragen</SectionTitle>
          <Link
            href="/faq"
            className="text-lg font-medium text-primary underline underline-offset-4"
          >
            Alle Fragen ansehen
          </Link>
        </div>
        <FaqList items={faqItems} />
      </Section>

      <CtaSection />
    </>
  );
}
