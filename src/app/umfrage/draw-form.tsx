"use client"

import Link from "next/link"
import { GiftIcon } from "lucide-react"
import { useActionState, useEffect, useRef } from "react"

import { Alert, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { campaign } from "@/content/campaign"

import { enterDraw, type DrawState } from "./draw-actions"

const initialState: DrawState = { status: "idle" }
const inputClass = "h-12 px-3 text-base md:text-base"

/** Optional, separate step after the survey: enter the prize draw. */
export function DrawForm() {
  const [state, formAction, pending] = useActionState(enterDraw, initialState)
  const statusRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus()
  }, [state])

  if (state.status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} className="rounded-2xl border border-primary/30 bg-primary/5 p-6 outline-none">
        <p className="flex items-center gap-3 text-xl font-semibold">
          <GiftIcon className="size-6 text-primary" aria-hidden />
          Sie sind dabei. Viel Glück.
        </p>
        <p className="mt-2 text-lg text-muted-foreground">
          Wir losen am {campaign.drawLabel} aus und melden uns per E-Mail, wenn Sie gewonnen haben.
        </p>
      </div>
    )
  }

  return (
    <section aria-labelledby="verlosung" className="rounded-2xl border bg-card p-6 sm:p-8">
      <p className="flex items-center gap-2 text-sm font-medium tracking-wide text-primary uppercase">
        <GiftIcon className="size-4" aria-hidden />
        Freiwillig
      </p>
      <h3 id="verlosung" className="mt-2 font-heading text-2xl font-semibold tracking-tight">
        Möchten Sie an der Verlosung teilnehmen?
      </h3>
      <p className="mt-2 text-lg text-muted-foreground">
        Zu gewinnen: {campaign.prize.title} (Wert {campaign.prize.value}). Ihre Antworten von eben bleiben davon
        getrennt und anonym.
      </p>

      <form action={formAction} className="mt-6">
        <FieldGroup className="gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="draw-name" className="text-base">Ihr Name</FieldLabel>
              <Input id="draw-name" name="name" required autoComplete="name" className={inputClass} />
            </Field>
            <Field>
              <FieldLabel htmlFor="draw-email" className="text-base">E-Mail-Adresse</FieldLabel>
              <Input id="draw-email" name="email" type="email" required autoComplete="email" className={inputClass} />
            </Field>
            <Field>
              <FieldLabel htmlFor="draw-praxis" className="text-base">Name der Praxis</FieldLabel>
              <Input id="draw-praxis" name="praxis" required autoComplete="organization" className={inputClass} />
            </Field>
            <Field>
              <FieldLabel htmlFor="draw-ort" className="text-base">Ort</FieldLabel>
              <Input id="draw-ort" name="ort" required autoComplete="address-level2" className={inputClass} />
            </Field>
          </div>

          <Field orientation="horizontal" className="items-start">
            <Checkbox id="draw-bedingungen" name="bedingungen" value="ja" required className="mt-1 size-5" />
            <FieldLabel htmlFor="draw-bedingungen" className="text-base leading-relaxed font-normal">
              <span>
                Ich habe die{" "}
                <Link href="/umfrage/teilnahmebedingungen" target="_blank" className="font-medium text-primary underline underline-offset-4">
                  Teilnahmebedingungen
                </Link>{" "}
                gelesen. Meine Angaben werden nur für die Verlosung genutzt und danach gelöscht.
              </span>
            </FieldLabel>
          </Field>

          <Field orientation="horizontal" className="items-start">
            <Checkbox id="draw-newsletter" name="newsletter" value="ja" className="mt-1 size-5" />
            <FieldLabel htmlFor="draw-newsletter" className="text-base leading-relaxed font-normal">
              Freiwillig: Studio Fi darf mir gelegentlich E-Mails mit Tipps und Angeboten für meine Praxis schicken. Ich
              kann mich jederzeit abmelden.
            </FieldLabel>
          </Field>

          {/* Honeypot for bots, hidden from people */}
          <div aria-hidden className="hidden">
            <label htmlFor="draw-website">Website</label>
            <input id="draw-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>

          {state.status === "error" && (
            <div ref={statusRef} tabIndex={-1} className="outline-none">
              <Alert variant="destructive">
                <AlertTitle>{state.message}</AlertTitle>
              </Alert>
            </div>
          )}

          <Button type="submit" disabled={pending} className="h-12 w-fit px-6 text-base">
            {pending && <Spinner />}
            Jetzt teilnehmen
          </Button>
        </FieldGroup>
      </form>
    </section>
  )
}
