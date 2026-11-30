import type { Metadata } from "next"

import { PageHeader, Prose, Section } from "@/components/site/blocks"

export const metadata: Metadata = {
  title: "Impressum",
  alternates: { canonical: "/impressum" },
  robots: { index: false },
}

export default function ImpressumPage() {
  return (
    <>
      <PageHeader title="Impressum" />
      <Section>
        <Prose>
          <p>Praxis digital gemacht ist ein Angebot von Studio Fi.</p>

          <h2>Angaben gemäß § 5 DDG</h2>
          <p>
            Micheál Fiachra Mac Cóil
            <br />
            Studio Fi
            <br />
            Grabbestr. 3
            <br />
            32791 Lage
          </p>

          <h2>Kontakt</h2>
          <p>
            Telefon: <a href="tel:+4915751053590">+49 157 51053590</a>
            <br />
            E-Mail: <a href="mailto:fi@studio-fi.com">fi@studio-fi.com</a>
          </p>

          <h2>Umsatzsteuer</h2>
          <p>Kleinunternehmer gemäß § 19 UStG. Es wird keine Umsatzsteuer berechnet.</p>

          <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
          <p>
            Micheál Fiachra Mac Cóil
            <br />
            Grabbestr. 3
            <br />
            32791 Lage
          </p>

          <h2>Verbraucherstreitbeilegung</h2>
          <p>
            Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
            Verbraucherschlichtungsstelle teilzunehmen.
          </p>
        </Prose>
      </Section>
    </>
  )
}
