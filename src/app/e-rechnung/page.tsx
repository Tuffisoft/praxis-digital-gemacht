import type { Metadata } from "next"
import { InfoIcon } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CtaSection, PageHeader, Prose, Section } from "@/components/site/blocks"
import { FaqList } from "@/components/site/faq-list"
import { faqsByTopic } from "@/content/faq"

export const metadata: Metadata = {
  title: "E-Rechnung für Heilmittelpraxen: Was gilt",
  description:
    "E-Rechnung für Heilmittelpraxen: Empfangen müssen Sie seit 2025, ausstellen meist nicht. Zeitachse bis 2028, fünf Schritte zum Empfang, Tipps für Kleinunternehmer.",
  alternates: { canonical: "/e-rechnung" },
}

const rows = [
  {
    topic: "E-Rechnungen empfangen",
    rule: "Pflicht für alle Unternehmen seit 1. Januar 2025, auch für Praxen und Kleinunternehmer. Es gibt keine Übergangsfrist. Für den Anfang genügt ein E-Mail-Postfach.",
  },
  {
    topic: "E-Rechnungen für Heilbehandlungen ausstellen",
    rule: "In der Regel nicht nötig. Heilbehandlungen sind nach § 4 Nr. 14 UStG umsatzsteuerfrei und deshalb von der Pflicht ausgenommen. Rechnungen an Privatpatienten gehen an Verbraucher und fallen ebenfalls nicht darunter.",
  },
  {
    topic: "Ausnahmen",
    rule: "Umsatzsteuerpflichtige Leistungen an andere Unternehmen, zum Beispiel Kurse oder Gesundheitsangebote, die ein Arbeitgeber bezahlt. Rechnungen bis 250 Euro brutto sind ausgenommen.",
  },
  {
    topic: "Abrechnung mit den Krankenkassen",
    rule: "Ein eigenes elektronisches Verfahren. Es ist nicht die E-Rechnung aus dem Umsatzsteuergesetz.",
  },
]

const timeline = [
  { when: "Seit 1. Januar 2025", what: "Alle Unternehmen müssen E-Rechnungen empfangen können. Das gilt auch für Praxen und Kleinunternehmer." },
  {
    when: "Bis 31. Dezember 2026",
    what: "Ihre Lieferanten dürfen Ihnen noch Papierrechnungen schicken, PDF-Rechnungen nur, wenn Sie zustimmen.",
  },
  {
    when: "Ab 1. Januar 2027",
    what: "Größere Unternehmen mit mehr als 800.000 Euro Umsatz im Vorjahr müssen E-Rechnungen ausstellen. Kleinere dürfen noch ein Jahr warten.",
  },
  {
    when: "Ab 1. Januar 2028",
    what: "Alle Unternehmen müssen an andere Unternehmen E-Rechnungen ausstellen. Ausgenommen bleiben Kleinunternehmer, Rechnungen bis 250 Euro und steuerfreie Leistungen wie Ihre Heilbehandlungen.",
  },
]

const receiveSteps = [
  {
    title: "Eine Adresse für Rechnungen",
    text: "Ein normales E-Mail-Postfach genügt. Am übersichtlichsten ist eine eigene Adresse nur für Rechnungen.",
  },
  {
    title: "Lieferanten Bescheid geben",
    text: "Schreiben Sie Ihren Lieferanten, an welche Adresse E-Rechnungen gehen sollen. Ein kurzer Satz reicht.",
  },
  {
    title: "Lesbar machen",
    text: "Eine XRechnung braucht ein Programm, das sie anzeigt. Viele Buchhaltungsprogramme können das, es gibt auch kostenlose Anzeige-Programme.",
  },
  {
    title: "Kurz prüfen",
    text: "Stimmen Betrag, Leistung und Ihre Praxisdaten? So wie bei jeder Papierrechnung auch.",
  },
  {
    title: "Original aufbewahren",
    text: "Die E-Rechnung muss im Originalformat aufbewahrt werden, in der Regel 8 Jahre. Ein Ausdruck auf Papier reicht nicht. Fragen Sie Ihre Steuerberatung, wie sie die Rechnungen am liebsten bekommt.",
  },
]

const sources = [
  { label: "Bundesfinanzministerium: Fragen und Antworten zur E-Rechnung", href: "https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.htm" },
  { label: "ETL: E-Rechnungspflicht und Fristen", href: "https://www.etl.de/e-rechnung/pflicht-und-ausnahmen/" },
  { label: "ETL: Was Unternehmen beim Empfang tun müssen", href: "https://www.etl.de/e-rechnung/vorgehen/" },
  { label: "IHK Magdeburg: Obligatorische E-Rechnungen", href: "https://www.ihk.de/magdeburg/recht/steuerrecht/obligatorische-e-rechnungen-ab-2025-6195316" },
  { label: "IHK: E-Rechnungen, Änderungen und Übergangsregeln", href: "https://www.ihk.de/elbeweser/recht-und-steuern/steuerrecht/e-rechnungen-7228090" },
  { label: "ETL: E-Rechnung im Gesundheitswesen", href: "https://www.etl.de/besonderheiten-gesundheitswesen" },
]

export default function ERechnungPage() {
  return (
    <>
      <PageHeader
        eyebrow="Ratgeber E-Rechnung"
        title="E-Rechnung in der Praxis: Was gilt, was nicht"
        lead="Kurz gesagt: Empfangen müssen Sie E-Rechnungen können. Für Ihre Heilbehandlungen müssen Sie in der Regel keine ausstellen."
      />

      <Section>
        <Prose>
          <p>
            Rund um die E-Rechnung kursieren viele Hinweise, und die meisten richten sich an andere Branchen. Für
            Heilmittelpraxen ist die Lage übersichtlicher, als sie klingt.
          </p>
          <h2>Was für Ihre Praxis gilt</h2>
        </Prose>
        <div className="mt-2 max-w-4xl overflow-x-auto rounded-xl border">
          <Table className="text-base">
            <TableHeader>
              <TableRow>
                <TableHead className="w-1/3 py-3 text-base">Thema</TableHead>
                <TableHead className="py-3 text-base">Was gilt</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.topic}>
                  <TableCell className="py-4 align-top font-medium whitespace-normal">{row.topic}</TableCell>
                  <TableCell className="py-4 align-top whitespace-normal text-muted-foreground">{row.rule}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <Prose className="mt-10">
          <h2>Was eine E-Rechnung ist</h2>
          <p>
            Eine E-Rechnung ist keine PDF-Datei, sondern eine Rechnung in einem festen, maschinenlesbaren Format. Die
            bekanntesten heißen <strong>XRechnung</strong> und <strong>ZUGFeRD</strong>. Öffnet man eine XRechnung
            ohne passendes Programm, sieht man nur Code. Das ist normal und kein Fehler.
          </p>
          <p>
            Eine ZUGFeRD-Rechnung sieht aus wie ein normales PDF, in dem die Rechnungsdaten zusätzlich als Datei
            stecken. Ein PDF ohne diese Daten ist dagegen keine E-Rechnung, auch wenn es per E-Mail kommt.
          </p>

          <h2>Von wem Sie E-Rechnungen bekommen</h2>
          <p>
            Von anderen Unternehmen, die Ihnen etwas verkaufen. In einer Heilmittelpraxis sind das zum Beispiel:
          </p>
          <ul>
            <li>Lieferanten für Therapiematerial, Praxisbedarf und Möbel</li>
            <li>Anbieter Ihrer Praxis- und Abrechnungssoftware</li>
            <li>Strom, Telefon und Internet</li>
            <li>Handwerksbetriebe, Reinigung, Wartung</li>
          </ul>
          <p>
            Ihre Patientinnen und Patienten und die Krankenkassen schicken Ihnen keine E-Rechnungen. Die meisten
            Lieferanten dürfen noch bis Ende 2026 oder 2027 andere Rechnungen schicken. Ab 2028 kommen E-Rechnungen
            dann regelmäßig bei Ihnen an.
          </p>
        </Prose>

        <div className="mt-10 max-w-4xl">
          <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">Die Zeitachse</h2>
          <ol className="mt-6 space-y-4 border-l-2 border-primary/30 pl-6">
            {timeline.map((step) => (
              <li key={step.when} className="relative">
                <span aria-hidden className="absolute top-1.5 -left-[33px] size-4 rounded-full border-2 border-primary bg-background" />
                <p className="font-semibold text-primary">{step.when}</p>
                <p className="mt-1 text-lg">{step.what}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-12 max-w-4xl">
          <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
            E-Rechnungen empfangen: in fünf Schritten bereit
          </h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2">
            {receiveSteps.map((step, i) => (
              <li key={step.title} className="rounded-xl border bg-card p-5">
                <span
                  aria-hidden
                  className="flex size-9 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground"
                >
                  {i + 1}
                </span>
                <p className="mt-3 text-lg font-semibold">{step.title}</p>
                <p className="mt-1 text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <Prose className="mt-12">
          <h2>Wenn Sie Kleinunternehmerin oder Kleinunternehmer sind</h2>
          <p>
            Viele Therapeutinnen und Therapeuten, die allein arbeiten, nutzen die Kleinunternehmerregelung nach § 19
            UStG. Für Sie gilt: Ausstellen müssen Sie keine E-Rechnungen, auch nicht ab 2028. Empfangen müssen Sie sie
            trotzdem können, genau wie alle anderen Unternehmen.
          </p>

          <h2>Was wir für Sie einrichten</h2>
          <ul>
            <li>Eine eigene E-Mail-Adresse für Rechnungen, zum Beispiel rechnungen@ihre-praxis.de.</li>
            <li>Ein Weg, E-Rechnungen lesbar anzuzeigen.</li>
            <li>Auf Wunsch die Weiterleitung an Ihre Steuerberatung.</li>
          </ul>
          <p>
            Und wir zeigen Ihnen in Ruhe, wie Sie eine E-Rechnung öffnen. Das ist in jedem Paket enthalten.
          </p>
        </Prose>

        <Alert className="mt-10 max-w-xs sm:max-w-6xl p-5 text-base">
          <InfoIcon aria-hidden />
          <AlertTitle className="text-base">Keine Steuerberatung</AlertTitle>
          <AlertDescription className="text-base">
            Diese Seite gibt einen allgemeinen Überblick, Stand November 2026. Was genau für Ihre Praxis gilt, klären
            Sie bitte mit Ihrer Steuerberatung.
          </AlertDescription>
        </Alert>

        <Prose className="mt-10">
          <h2>Quellen</h2>
          <ul>
            {sources.map((source) => (
              <li key={source.href}>
                <a href={source.href} rel="noopener noreferrer" target="_blank">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </Prose>
      </Section>

      <Section className="pt-0">
        <h2 className="mb-6 font-heading text-2xl font-semibold sm:text-3xl">Häufige Fragen zur E-Rechnung</h2>
        <FaqList items={faqsByTopic("e-rechnung")} />
      </Section>

      <CtaSection title="E-Rechnung: gemacht." text="Wir richten den Empfang für Ihre Praxis ein und erklären Ihnen alles in Ruhe." />
    </>
  )
}
