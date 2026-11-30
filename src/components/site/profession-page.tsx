import type { Metadata } from "next"
import { CheckIcon } from "lucide-react"

import { CtaSection, PageHeader, PrimaryLink, Section, SectionTitle } from "@/components/site/blocks"
import { FaqList } from "@/components/site/faq-list"
import { PatientCard } from "@/components/site/patients"
import { PersonaStory } from "@/components/site/persona"
import { PackagesTeaser } from "@/components/site/packages-teaser"
import { faqsById } from "@/content/faq"
import { getPatient } from "@/content/patients"
import { getPersona } from "@/content/personas"
import { getProfession, type Profession } from "@/content/professions"

export function professionMetadata(slug: Profession["slug"]): Metadata {
  const p = getProfession(slug)
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: { canonical: `/${p.slug}` },
    openGraph: { title: p.metaTitle, description: p.metaDescription, url: `/${p.slug}` },
  }
}

const faqIds = ["technik", "terminanfrage", "e-rechnung-schreiben", "barrierefrei"]

export function ProfessionPage({ slug }: { slug: Profession["slug"] }) {
  const p = getProfession(slug)
  const faqItems = faqsById(faqIds)

  return (
    <>
      <PageHeader eyebrow={`Für ${p.practice}`} title={`Eine Website für Ihre ${p.name}-Praxis.`} lead={p.lead}>
        <div className="mt-8">
          <PrimaryLink href="/kontakt">Erstgespräch anfragen</PrimaryLink>
        </div>
      </PageHeader>

      <Section aria-labelledby="persona">
        <PersonaStory persona={getPersona(slug)} />
      </Section>

      <Section aria-labelledby="needs" className="bg-muted/40">
        <SectionTitle id="needs">{p.needsTitle}</SectionTitle>
        <div className="mt-10 max-w-3xl">
          <PatientCard patient={getPatient(slug)} />
          <p className="mt-3 text-sm text-muted-foreground">
            {getPatient(slug).name} ist eine erfundene Figur. Menschen wie {getPatient(slug).name} kommen jeden Tag in{" "}
            {p.practice}.
          </p>
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {p.needs.map((need) => (
            <li key={need.title}>
              <div className="h-full rounded-xl border bg-card p-6">
                <CheckIcon className="size-6 text-primary" aria-hidden />
                <p className="mt-3 text-xl font-semibold">{need.title}</p>
                <p className="mt-2 text-muted-foreground">{need.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="pakete-kurz">
        <PackagesTeaser />
      </Section>

      <Section aria-labelledby="fragen">
        <SectionTitle id="fragen" className="mb-8">
          Häufige Fragen
        </SectionTitle>
        <FaqList items={faqItems} />
      </Section>

      <CtaSection />
    </>
  )
}
