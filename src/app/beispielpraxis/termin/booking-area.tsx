"use client"

import { useState } from "react"
import { CalendarCheckIcon, CheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldContent, FieldGroup, FieldLabel, FieldTitle } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"

import { useDemo } from "../_components/demo-context"
import { DemoNote, TextLink } from "../_components/ui"
import { includes, practice } from "../_data"

const inputClass = "h-12 px-3 text-base md:text-base"

function Choice({ value, id }: { value: string; id: string }) {
  return (
    <FieldLabel htmlFor={id} className="w-full">
      <Field orientation="horizontal" className="min-h-14 items-center gap-3 px-4 py-3">
        <RadioGroupItem value={value} id={id} className="size-5" />
        <FieldContent>
          <FieldTitle className="text-base font-normal sm:text-lg">{value}</FieldTitle>
        </FieldContent>
      </Field>
    </FieldLabel>
  )
}

function Sent({ children }: { children: React.ReactNode }) {
  return (
    <div role="status" className="rounded-2xl border border-primary/30 bg-primary/5 p-6 sm:p-8">
      <p className="flex items-center gap-3 text-2xl font-semibold">
        <CheckIcon className="size-7 text-primary" aria-hidden />
        Danke, das hat geklappt.
      </p>
      <div className="mt-4 space-y-4 text-lg">{children}</div>
    </div>
  )
}

/** Schaufenster: a short request form. Nothing is sent. */
function RequestForm() {
  const [sent, setSent] = useState(false)
  const { requests, addRequest } = useDemo()
  const mine = requests.find((r) => r.mine)

  if (sent && mine) {
    return (
      <Sent>
        {mine.status === "termin" ? (
          <p className="rounded-xl bg-[var(--demo-sun)]/40 p-4 font-medium">
            Antwort der Praxis: {mine.proposal}. Passt Ihnen das?
          </p>
        ) : (
          <p>Ihre Anfrage liegt jetzt im Praxisbüro. Wir melden uns bei Ihnen.</p>
        )}
        <DemoNote>
          {mine.status === "termin"
            ? "Auf einer echten Website bekäme die Patientin diesen Vorschlag per E-Mail oder SMS."
            : "Wechseln Sie jetzt die Rolle: Antworten Sie als Praxis auf Ihre eigene Anfrage."}{" "}
          {mine.status !== "termin" && <TextLink href={`${practice.base}/praxisbuero`}>Zum Praxisbüro</TextLink>}
        </DemoNote>
        <Button variant="outline" onClick={() => setSent(false)}>
          Noch eine Anfrage ausprobieren
        </Button>
      </Sent>
    )
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        const data = new FormData(e.currentTarget)
        const fuer = String(data.get("fuer") ?? "Für mich")
        const times = data.getAll("zeit").map(String)
        addRequest({
          name: String(data.get("name") ?? "").trim() || "Ohne Namen",
          who: fuer === "Für mich" ? "für sich selbst" : fuer === "Für mein Kind" ? "für das eigene Kind" : "für Angehörige",
          rx: data.get("verordnung") === "Ja",
          times: times.length ? times.join(", ").toLowerCase() : "egal",
        })
        setSent(true)
      }}
    >
      <FieldGroup className="gap-8">
        <fieldset>
          <legend className="mb-3 text-lg font-medium">Für wen ist der Termin?</legend>
          <RadioGroup name="fuer" defaultValue="Für mich" className="gap-3 sm:grid-cols-3">
            {["Für mich", "Für mein Kind", "Für eine Angehörige oder einen Angehörigen"].map((v, i) => (
              <Choice key={v} value={v} id={`fuer-${i}`} />
            ))}
          </RadioGroup>
        </fieldset>

        <fieldset>
          <legend className="mb-3 text-lg font-medium">Haben Sie schon eine Verordnung?</legend>
          <RadioGroup name="verordnung" defaultValue="Ja" className="gap-3 sm:grid-cols-3">
            {["Ja", "Noch nicht", "Weiß ich nicht"].map((v, i) => (
              <Choice key={v} value={v} id={`verordnung-${i}`} />
            ))}
          </RadioGroup>
        </fieldset>

        <fieldset>
          <legend className="mb-3 text-lg font-medium">Wann haben Sie Zeit?</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {["Vormittags", "Mittags", "Nachmittags", "Ab 16 Uhr"].map((v, i) => (
              <FieldLabel key={v} htmlFor={`zeit-${i}`} className="w-full">
                <Field orientation="horizontal" className="min-h-14 items-center gap-3 px-4 py-3">
                  <Checkbox id={`zeit-${i}`} name="zeit" value={v} className="size-5" />
                  <FieldContent>
                    <FieldTitle className="text-base font-normal sm:text-lg">{v}</FieldTitle>
                  </FieldContent>
                </Field>
              </FieldLabel>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-6 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="name" className="text-lg font-medium">
              Ihr Name
            </FieldLabel>
            <Input id="name" name="name" required autoComplete="off" className={inputClass} />
          </Field>
          <Field>
            <FieldLabel htmlFor="telefon" className="text-lg font-medium">
              Telefon oder E-Mail
            </FieldLabel>
            <Input id="telefon" name="kontakt" required autoComplete="off" className={inputClass} />
          </Field>
        </div>

        <Field>
          <FieldLabel htmlFor="nachricht" className="text-lg font-medium">
            Möchten Sie noch etwas sagen? <span className="font-normal text-muted-foreground">(freiwillig)</span>
          </FieldLabel>
          <Textarea id="nachricht" name="nachricht" rows={3} className="text-base md:text-base" />
        </Field>

        <DemoNote>Sie können alles ausprobieren. Es wird nichts gesendet oder gespeichert.</DemoNote>

        <Button type="submit" className="h-12 w-fit px-6 text-base">
          Anfrage senden
        </Button>
      </FieldGroup>
    </form>
  )
}

const slots = [
  { id: "di", label: "Dienstag, 15:00 Uhr", weekday: 2, time: "15:00" },
  { id: "do", label: "Donnerstag, 16:30 Uhr", weekday: 4, time: "16:30" },
  { id: "fr", label: "Freitag, 9:00 Uhr", weekday: 5, time: "9:00" },
]

function seriesDates(weekday: number, count: number) {
  const d = new Date()
  d.setDate(d.getDate() + 7)
  while (d.getDay() !== weekday) d.setDate(d.getDate() + 1)
  const fmt = new Intl.DateTimeFormat("de-DE", { weekday: "short", day: "numeric", month: "long" })
  return Array.from({ length: count }, (_, i) => {
    const date = new Date(d)
    date.setDate(d.getDate() + i * 7)
    return fmt.format(date)
  })
}

/** Praxis and Komplett: book a whole series at one weekly time, or join the waiting list. */
function SeriesBooking() {
  const { addSeries, joinWaitlist } = useDemo()
  const [name, setName] = useState("")
  const [count, setCount] = useState(10)
  const [slot, setSlot] = useState<string | null>(null)
  const [done, setDone] = useState<"booked" | "waitlist" | null>(null)
  const chosen = slots.find((s) => s.id === slot)

  if (done) {
    return (
      <Sent>
        {done === "booked" ? (
          <p>
            Ihre Anfrage für {count} Termine, immer {chosen?.label}, ist bei der Praxis. Die Praxis bestätigt Ihnen die Termine.
          </p>
        ) : (
          <p>Sie stehen auf der Warteliste. Die Praxis meldet sich, sobald ein Platz frei wird.</p>
        )}
        <DemoNote>
          Nichts wurde wirklich gesendet. <TextLink href={`${practice.base}/praxisbuero`}>So sieht die Praxis das</TextLink>
        </DemoNote>
        <Button
          variant="outline"
          onClick={() => {
            setDone(null)
            setSlot(null)
          }}
        >
          Noch einmal ausprobieren
        </Button>
      </Sent>
    )
  }

  return (
    <div className="space-y-8">
      <Field>
        <FieldLabel htmlFor="anzahl" className="text-lg font-medium">
          Wie viele Termine stehen auf Ihrer Verordnung?
        </FieldLabel>
        <NativeSelect id="anzahl" value={String(count)} onChange={(e) => setCount(Number(e.target.value))} className="w-full sm:w-72 [&_select]:h-12 [&_select]:pl-3 [&_select]:text-base">
          {[6, 10, 12, 20].map((n) => (
            <NativeSelectOption key={n} value={n}>
              {n} Termine
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </Field>

      <fieldset>
        <legend className="mb-3 text-lg font-medium">Diese Zeiten sind jede Woche frei:</legend>
        <RadioGroup value={slot} onValueChange={(v) => setSlot(v as string)} className="gap-3 sm:grid-cols-3">
          {slots.map((s) => (
            <FieldLabel key={s.id} htmlFor={`slot-${s.id}`} className="w-full">
              <Field orientation="horizontal" className="min-h-14 items-center gap-3 px-4 py-3">
                <RadioGroupItem value={s.id} id={`slot-${s.id}`} className="size-5" />
                <FieldContent>
                  <FieldTitle className="text-base font-normal sm:text-lg">{s.label}</FieldTitle>
                </FieldContent>
              </Field>
            </FieldLabel>
          ))}
        </RadioGroup>
      </fieldset>

      {chosen && (
        <div className="rounded-2xl border bg-card p-6">
          <p className="flex items-center gap-2 text-lg font-semibold">
            <CalendarCheckIcon className="size-5 text-primary" aria-hidden />
            Ihre {count} Termine
          </p>
          <ol className="mt-4 grid gap-x-6 gap-y-2 text-base sm:grid-cols-2">
            {seriesDates(chosen.weekday, count).map((date, i) => (
              <li key={date}>
                {i + 1}. {date}, {chosen.time} Uhr
              </li>
            ))}
          </ol>
          <Field className="mt-6 max-w-sm">
            <FieldLabel htmlFor="serie-name" className="text-lg font-medium">
              Ihr Name
            </FieldLabel>
            <Input id="serie-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="off" className={inputClass} />
          </Field>
          <Button
            className="mt-6 h-12 px-6 text-base"
            onClick={() => {
              addSeries({
                name: name.trim() || "Ohne Namen",
                slot: chosen.label,
                dates: seriesDates(chosen.weekday, count),
              })
              setDone("booked")
            }}
          >
            Alle {count} Termine anfragen
          </Button>
        </div>
      )}

      <div className="rounded-2xl border border-dashed p-6">
        <p className="text-lg font-semibold">Keine Zeit passt?</p>
        <p className="mt-1 text-muted-foreground">Dann tragen Sie sich in die Warteliste ein. Wir melden uns, sobald ein Platz frei wird.</p>
        <Button
          variant="outline"
          className="mt-4 h-11"
          onClick={() => {
            joinWaitlist(name.trim() || "Ihr Eintrag")
            setDone("waitlist")
          }}
        >
          Auf die Warteliste
        </Button>
      </div>
    </div>
  )
}

export function BookingArea() {
  const { pkg } = useDemo()
  if (!includes(pkg, "praxis")) return <RequestForm />
  return (
    <Tabs defaultValue="buchen">
      <TabsList className="h-12">
        <TabsTrigger value="buchen" className="px-4 text-base">
          Termine anfragen
        </TabsTrigger>
        <TabsTrigger value="anfrage" className="px-4 text-base">
          Anfrage schicken
        </TabsTrigger>
      </TabsList>
      <TabsContent value="buchen" className="mt-8">
        <SeriesBooking />
      </TabsContent>
      <TabsContent value="anfrage" className="mt-8">
        <RequestForm />
      </TabsContent>
    </Tabs>
  )
}
