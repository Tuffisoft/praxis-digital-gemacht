"use client"

import { useEffect, useState } from "react"
import {
  BellIcon,
  BriefcaseIcon,
  CalendarRangeIcon,
  FileTextIcon,
  InboxIcon,
  ListOrderedIcon,
  MegaphoneIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldContent, FieldLabel, FieldTitle } from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

import { useDemo } from "../_components/demo-context"
import { OnlyIn } from "../_components/only-in"
import { DemoNote, Locked, TextLink, Wrap } from "../_components/ui"
import { invoices, jobs, practice, reminders } from "../_data"
import type { DemoRequest } from "../_components/demo-context"

function Panel({
  icon: Icon,
  title,
  children,
  className,
}: {
  icon: React.ComponentType<{ className?: string }>
  title: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <section className={cn("rounded-2xl border bg-card p-6", className)}>
      <h2 className="flex items-center gap-3 text-xl font-semibold">
        <span className="flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
          <Icon className="size-5" />
        </span>
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  )
}

const proposals = ["Dienstag, 15:00 Uhr", "Donnerstag, 16:30 Uhr", "Freitag, 9:00 Uhr"]

/** Lets the practice pick one of the free times and send it as an answer. */
function ProposeDialog({ request }: { request: DemoRequest }) {
  const { answerRequest } = useDemo()
  const [open, setOpen] = useState(false)
  const [choice, setChoice] = useState(proposals[0])
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button size="sm" />}>Termin vorschlagen</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl">Termin für {request.name}</DialogTitle>
          <DialogDescription>Wählen Sie eine freie Zeit. {request.name} bekommt den Vorschlag sofort.</DialogDescription>
        </DialogHeader>
        <RadioGroup value={choice} onValueChange={(v) => setChoice(v as string)} className="gap-2">
          {proposals.map((p, i) => (
            <FieldLabel key={p} htmlFor={`vorschlag-${i}`} className="w-full">
              <Field orientation="horizontal" className="items-center gap-3 px-4 py-3">
                <RadioGroupItem value={p} id={`vorschlag-${i}`} />
                <FieldContent>
                  <FieldTitle className="text-base font-normal">{p}</FieldTitle>
                </FieldContent>
              </Field>
            </FieldLabel>
          ))}
        </RadioGroup>
        <Button
          className="h-11"
          onClick={() => {
            answerRequest(request.id, choice)
            setOpen(false)
          }}
        >
          Vorschlag senden
        </Button>
      </DialogContent>
    </Dialog>
  )
}

function Requests() {
  const { requests, answerRequest } = useDemo()
  const open = requests.filter((r) => r.status === "neu").length
  const mine = requests.find((r) => r.mine)
  return (
    <Panel icon={InboxIcon} title={`Terminanfragen${open ? ` · ${open} neu` : ""}`} className="lg:col-span-2">
      {mine?.status === "termin" && (
        <p className="mb-4 rounded-xl bg-[var(--demo-sun)]/40 p-4">
          Vorschlag an {mine.name} ist raus. <TextLink href={`${practice.base}/termin`}>So sieht es die Patientin</TextLink>
        </p>
      )}
      <div className="overflow-x-auto">
        <Table className="text-base">
          <TableHeader>
            <TableRow>
              <TableHead>Wer</TableHead>
              <TableHead>Verordnung</TableHead>
              <TableHead>Wann</TableHead>
              <TableHead>Eingegangen</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {requests.map((r) => (
              <TableRow key={r.id} className={cn(r.mine && "bg-[var(--demo-sun)]/15")}>
                <TableCell>
                  <span className="font-medium">{r.name}</span>
                  {r.mine && (
                    <Badge className="ml-2 bg-[var(--demo-sun)] text-neutral-900">Ihre Testanfrage</Badge>
                  )}
                  <br />
                  <span className="text-sm text-muted-foreground">{r.who}</span>
                </TableCell>
                <TableCell>{r.rx ? "liegt vor" : "fehlt noch"}</TableCell>
                <TableCell>{r.times}</TableCell>
                <TableCell className="text-muted-foreground">{r.received}</TableCell>
                <TableCell className="text-right">
                  {r.status === "termin" ? (
                    <Badge variant="secondary">Vorschlag: {r.proposal}</Badge>
                  ) : r.status === "beantwortet" ? (
                    <Badge variant="secondary">beantwortet</Badge>
                  ) : (
                    <div className="flex flex-wrap justify-end gap-2">
                      <ProposeDialog request={r} />
                      <Button size="sm" variant="ghost" onClick={() => answerRequest(r.id)}>
                        Erledigt
                      </Button>
                    </div>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Panel>
  )
}

function Notice() {
  const { notice, setNotice } = useDemo()
  return (
    <Panel icon={MegaphoneIcon} title="Hinweis auf der Website">
      <p className="text-muted-foreground">Urlaub, Krankheit, neue Zeiten: Schreiben Sie es hier hinein. Es steht sofort auf jeder Seite.</p>
      <Field className="mt-4">
        <FieldLabel htmlFor="hinweis" className="sr-only">
          Text des Hinweises
        </FieldLabel>
        <Textarea
          id="hinweis"
          rows={3}
          value={notice.text}
          onChange={(e) => setNotice({ ...notice, text: e.target.value })}
          className="text-base md:text-base"
        />
      </Field>
      <Field orientation="horizontal" className="mt-4 items-center">
        <Switch id="hinweis-an" checked={notice.visible} onCheckedChange={(visible) => setNotice({ ...notice, visible })} />
        <FieldLabel htmlFor="hinweis-an" className="text-base font-normal">
          Auf der Website zeigen
        </FieldLabel>
      </Field>
      {notice.visible && (
        <p className="mt-4 text-sm text-muted-foreground">
          Sehen Sie oben: So steht es jetzt auf der Website. <TextLink href={practice.base}>Zur Startseite</TextLink>
        </p>
      )}
    </Panel>
  )
}

function Invoices() {
  return (
    <Panel icon={FileTextIcon} title="E-Rechnungen">
      <p className="text-muted-foreground">Eingegangene E-Rechnungen, lesbar wie ein Brief.</p>
      <ul className="mt-4 divide-y">
        {invoices.map((inv) => (
          <li key={inv.subject} className="flex flex-wrap items-center justify-between gap-3 py-3">
            <div>
              <p className="font-medium">{inv.from}</p>
              <p className="text-sm text-muted-foreground">
                {inv.date} · {inv.amount}
              </p>
            </div>
            <Dialog>
              <DialogTrigger render={<Button variant="outline" size="sm" />}>Öffnen</DialogTrigger>
              <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                  <DialogTitle className="text-xl">{inv.from}</DialogTitle>
                  <DialogDescription>
                    E-Rechnung im Format {inv.format}, für Sie lesbar gemacht.
                  </DialogDescription>
                </DialogHeader>
                <dl className="grid grid-cols-[8rem_1fr] gap-x-4 gap-y-2 text-base">
                  <dt className="text-muted-foreground">Betreff</dt>
                  <dd>{inv.subject}</dd>
                  <dt className="text-muted-foreground">Datum</dt>
                  <dd>{inv.date}</dd>
                  <dt className="text-muted-foreground">Betrag</dt>
                  <dd className="font-semibold">{inv.amount}</dd>
                  <dt className="text-muted-foreground">An</dt>
                  <dd>{practice.name}</dd>
                </dl>
                <DemoNote>Erfundene Rechnung. In der echten Praxis kommen E-Rechnungen an eine eigene Adresse.</DemoNote>
              </DialogContent>
            </Dialog>
          </li>
        ))}
      </ul>
    </Panel>
  )
}

function Waitlist() {
  const { waitlist, informed, notifyWaitlist } = useDemo()
  return (
    <Panel icon={ListOrderedIcon} title="Warteliste">
      {waitlist.length === 0 ? (
        <p className="text-muted-foreground">Niemand wartet gerade.</p>
      ) : (
        <ol className="space-y-3">
          {waitlist.map((w, i) => (
            <li key={w.name} className={cn("flex flex-wrap items-center justify-between gap-3 rounded-lg", w.mine && "bg-[var(--demo-sun)]/15 p-2")}>
              <div>
                <p className="font-medium">
                  {i + 1}. {w.name}
                  {w.mine && <Badge className="ml-2 bg-[var(--demo-sun)] text-neutral-900">Ihr Eintrag</Badge>}
                </p>
                <p className="text-sm text-muted-foreground">
                  {w.detail} · {w.since}
                </p>
              </div>
              <Button size="sm" variant="outline" onClick={() => notifyWaitlist(w.name)}>
                Platz frei melden
              </Button>
            </li>
          ))}
        </ol>
      )}
      {informed && <DemoNote className="mt-4">{informed} bekommt jetzt eine Nachricht, dass ein Platz frei ist.</DemoNote>}
    </Panel>
  )
}

function Series() {
  const { series } = useDemo()
  return (
    <Panel icon={CalendarRangeIcon} title="Angefragte Serien">
      {series.length === 0 ? (
        <p className="text-muted-foreground">
          Noch keine. <TextLink href={`${practice.base}/termin`}>Buchen Sie als Patientin eine Serie</TextLink>, dann
          erscheint sie hier.
        </p>
      ) : (
        <ul className="space-y-3">
          {series.map((x) => (
            <li key={x.id} className="rounded-lg bg-[var(--demo-sun)]/15 p-3">
              <p className="font-medium">
                {x.name} <Badge className="ml-1 bg-[var(--demo-sun)] text-neutral-900">neu</Badge>
              </p>
              <p className="text-sm text-muted-foreground">
                {x.dates.length} Termine, immer {x.slot} · ab {x.dates[0]}
              </p>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-4 text-sm text-muted-foreground">Sie sehen jede Serie auf einen Blick und bestätigen sie mit einem Klick.</p>
    </Panel>
  )
}

function Reminders() {
  const { series } = useDemo()
  const all = [...series.map((x) => ({ name: x.name, when: `vor jedem Termin, zuerst ${x.dates[0]}`, channel: "SMS" })), ...reminders]
  return (
    <Panel icon={BellIcon} title="Erinnerungen für morgen">
      <ul className="space-y-3">
        {all.map((r) => (
          <li key={r.name} className="flex flex-wrap items-center justify-between gap-2">
            <span>
              <span className="font-medium">{r.name}</span>
              <br />
              <span className="text-sm text-muted-foreground">{r.when}</span>
            </span>
            <Badge variant="outline">per {r.channel}</Badge>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-muted-foreground">Beispiel, wie Erinnerungen aussehen sollen. Diese Funktion ist in Vorbereitung.</p>
    </Panel>
  )
}

function Jobs() {
  return (
    <Panel icon={BriefcaseIcon} title="Team und Stellen">
      <p className="text-muted-foreground">Offene Stellen auf Ihrer Website:</p>
      <ul className="mt-3 space-y-2">
        {jobs.map((j) => (
          <li key={j.title} className="font-medium">
            {j.title}
          </li>
        ))}
      </ul>
      <p className="mt-4">
        <TextLink href={`${practice.base}/team`}>So sieht die Seite aus</TextLink>
      </p>
    </Panel>
  )
}

export function Office() {
  const { visitOffice } = useDemo()
  useEffect(() => visitOffice(), [visitOffice])
  return (
    <section className="bg-muted/40 py-12 sm:py-16">
      <Wrap>
        <p className="text-sm font-medium tracking-wide text-primary uppercase">Praxisbüro</p>
        <h1 className="mt-2 text-4xl font-semibold">Guten Morgen, Lena.</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
          Das sieht nur Ihre Praxis. Alles an einem Ort, ohne Fachbegriffe. Alle Namen und Zahlen hier sind erfunden.
        </p>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <Requests />
          <Notice />
          <Invoices />
          <OnlyIn
            pkg="praxis"
            fallback={
              <Locked
                pkg="praxis"
                title="Warteliste und Erinnerungen"
                text="Ab dem Paket Praxis: Patientinnen und Patienten fragen ganze Serien online an, und Sie sehen die Warteliste auf einen Blick. Automatische Erinnerungen sind in Vorbereitung."
              />
            }
          >
            <Series />
            <Waitlist />
            <Reminders />
          </OnlyIn>
          <OnlyIn
            pkg="komplett"
            fallback={
              <Locked
                pkg="komplett"
                title="Team und Stellen"
                text="Mit Komplett zeigen Sie Ihr Team und offene Stellen auf der Website und pflegen sie hier."
              />
            }
          >
            <Jobs />
          </OnlyIn>
        </div>
      </Wrap>
    </section>
  )
}
