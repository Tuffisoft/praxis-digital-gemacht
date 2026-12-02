import type { Metadata } from "next"
import Link from "next/link"

import { PageHeader, Prose, Section } from "@/components/site/blocks"

export const metadata: Metadata = {
  title: "Erklärung zur Barrierefreiheit",
  alternates: { canonical: "/barrierefreiheitserklaerung" },
}

export default function BarrierefreiheitserklaerungPage() {
  return (
    <>
      <PageHeader
        title="Erklärung zur Barrierefreiheit"
        lead="Wir möchten, dass alle diese Website nutzen können. Hier steht, was wir dafür tun und wo es noch hakt."
      />
      <Section>
        <Prose>
          <h2>Was wir umgesetzt haben</h2>
          <ul>
            <li>Grundschrift in 16 Pixel, die mit der Schriftgröße Ihres Browsers wächst.</li>
            <li>Farben mit gutem Kontrast, im hellen und im dunklen Modus.</li>
            <li>Ein Knopf „Vorlesen“ auf jeder Seite.</li>
            <li>Bedienbar mit der Tastatur, mit sichtbarer Markierung und einem Link „Zum Inhalt springen“.</li>
            <li>Wichtige Inhalte bleiben auch ohne Animation sofort sichtbar.</li>
            <li>Klare Überschriften und Beschriftungen, damit Screenreader die Seite gut erfassen.</li>
          </ul>

          <h2>Was noch nicht perfekt ist</h2>
          <p>
            Im Dezember 2026 haben wir die wichtigsten Seiten selbst geprüft: automatisch mit dem Prüfwerkzeug axe nach
            WCAG 2.1, Stufe AA, im hellen und im dunklen Modus, und von Hand mit der Tastatur. Dabei sind keine Fehler
            mehr aufgefallen. Einen Test mit einem Screenreader haben wir noch nicht gemacht. Eine automatische Prüfung
            findet nicht alle Hürden. Wenn Ihnen etwas auffällt, sagen Sie es uns bitte.
          </p>

          <h2>Etwas funktioniert nicht?</h2>
          <p>
            Schreiben Sie uns über das <Link href="/kontakt">Kontaktformular</Link> oder an <a href="mailto:fi@studio-fi.com">fi@studio-fi.com</a>.
            Wir kümmern uns darum.
          </p>

          <p className="text-base text-muted-foreground">
            Stand: Dezember 2026
          </p>
        </Prose>
      </Section>
    </>
  )
}
