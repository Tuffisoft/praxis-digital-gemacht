"use client"

import Link from "next/link"
import { ArrowDownIcon, GiftIcon, PartyPopperIcon } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { useActionState, useEffect, useRef, useState } from "react"
import { track } from "@vercel/analytics"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { campaign } from "@/content/campaign"
import { markSent } from "@/components/site/funnel-tracker"
import { visitSource } from "@/lib/visit-source"

import { enterDraw, type DrawState } from "./actions"

const initialState: DrawState = { status: "idle" }
const inputClass = "h-12 bg-background px-3 text-base md:text-base"

/**
 * Enter the draw in about 30 seconds: practice name, email, conditions. The survey below stays
 * optional. Many people scanned the QR code but did not finish the survey; this asks for less.
 */
export function QuickDraw({
  onEntered,
  title = `Website im Wert von ${campaign.prize.value.replace(" ", "\u00a0")} gewinnen`,
  headingLevel = "h1",
  showSurveyHint = true,
}: {
  onEntered?: () => void
  title?: string
  headingLevel?: "h1" | "h2"
  /** After entering: point to the optional questions further down (only where they are). */
  showSurveyHint?: boolean
}) {
  const Heading = headingLevel
  const [state, formAction, pending] = useActionState(enterDraw, initialState)
  // Kept in state: a hidden input's value is its attribute, so React would reset a value set from outside.
  const [startedAt, setStartedAt] = useState<number | null>(null)
  const statusRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  // Each answer from the server is counted once, even if the effect runs again.
  const counted = useRef<DrawState | null>(null)
  useEffect(() => {
    if (state.status === "idle" || counted.current === state) return
    counted.current = state
    statusRef.current?.focus()
    if (state.status === "success") {
      markSent()
      track("Verlosung Schnellteilnahme gesendet", { quelle: visitSource() })
      onEntered?.()
    }
    if (state.status === "error")
      track("Verlosung Schnellteilnahme Fehler", { quelle: visitSource(), grund: state.reason ?? "unbekannt" })
  }, [state, onEntered])

  if (state.status === "success") {
    return (
      <motion.section
        ref={statusRef}
        tabIndex={-1}
        aria-live="polite"
        className="rounded-2xl border-2 border-primary/40 bg-primary/5 p-5 outline-none sm:p-6"
        initial={reduce ? false : { opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
      >
        <p className="flex items-center gap-2 font-heading text-xl font-semibold sm:text-2xl">
          <PartyPopperIcon className="size-6 text-primary" aria-hidden />
          Sie sind dabei. Viel Glück!
        </p>
        <p className="mt-2 text-base text-muted-foreground">
          Wir losen am {campaign.drawLabel} aus und benachrichtigen die Gewinnerpraxis per E-Mail.
        </p>
        {showSurveyHint && (
          <>
            <p className="mt-4 text-base">
              Haben Sie noch eine Minute? Mit drei kurzen Fragen helfen Sie uns sehr. Freiwillig und anonym, Ihre
              Gewinnchance ändert sich dadurch nicht.
            </p>
            <Button
              variant="outline"
              className="mt-4 h-11 text-base"
              onClick={() =>
                document.getElementById("umfrage-fragen")?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
            >
              <ArrowDownIcon className="size-4" aria-hidden />
              Zu den drei Fragen
            </Button>
          </>
        )}
      </motion.section>
    )
  }

  const errors = state.errors ?? {}
  const v = state.values ?? {}

  return (
    <section
      aria-labelledby="schnell-teilnehmen"
      className="rounded-2xl border-2 border-primary/40 bg-primary/5 p-5 sm:p-6"
    >
      <Heading
        id="schnell-teilnehmen"
        className="flex items-start gap-2 font-heading text-2xl font-semibold tracking-tight text-balance sm:text-3xl"
      >
        <GiftIcon className="mt-1 size-6 shrink-0 text-primary" aria-hidden />
        {title}
      </Heading>
      <p className="mt-2 text-base text-muted-foreground">
        30 Sekunden, kostenlos, kein Vertrag. Bis {campaign.endsLabel}.
      </p>

      <form
        action={formAction}
        noValidate
        className="mt-5 space-y-4"
        onFocusCapture={() => {
          if (startedAt === null) setStartedAt(Date.now())
        }}
        onSubmit={() => track("Verlosung Schnellteilnahme abgeschickt", { quelle: visitSource() })}
      >
        <div ref={statusRef} tabIndex={-1} className="outline-none" aria-live="polite">
          {state.status === "error" && <p className="text-base font-medium text-destructive">{state.message}</p>}
        </div>

        {/* Spam protection without a captcha: a field people don't see, and the time it took to fill in. */}
        <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
          <label htmlFor="draw-leer">Bitte leer lassen</label>
          <input id="draw-leer" name="leer_lassen" type="text" tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" />
        </div>
        <input type="hidden" name="startedAt" value={startedAt ?? ""} />

        <FieldGroup className="gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field data-invalid={!!errors.praxis || undefined}>
              <FieldLabel htmlFor="draw-praxis" className="text-base">
                Name Ihrer Praxis
              </FieldLabel>
              <Input
                id="draw-praxis"
                name="praxis"
                autoComplete="organization"
                placeholder="z. B. Ergotherapie Muster"
                defaultValue={v.praxis}
                aria-invalid={!!errors.praxis}
                className={inputClass}
              />
              <FieldError>{errors.praxis}</FieldError>
            </Field>
            <Field data-invalid={!!errors.email || undefined}>
              <FieldLabel htmlFor="draw-email" className="text-base">
                E-Mail-Adresse
              </FieldLabel>
              <Input
                id="draw-email"
                name="email"
                type="email"
                autoComplete="email"
                defaultValue={v.email}
                aria-invalid={!!errors.email}
                className={inputClass}
              />
              <FieldError>{errors.email}</FieldError>
            </Field>
          </div>

          <Field orientation="horizontal" className="items-start" data-invalid={!!errors.bedingungen || undefined}>
            <Checkbox
              id="draw-bedingungen"
              name="bedingungen"
              value="ja"
              aria-invalid={!!errors.bedingungen}
              className="mt-0.5 size-5 bg-background"
            />
            <div className="space-y-1">
              <FieldLabel htmlFor="draw-bedingungen" className="text-base leading-snug font-normal">
                <span>
                  Ich habe die{" "}
                  <Link
                    href="/umfrage/teilnahmebedingungen"
                    target="_blank"
                    className="text-primary underline underline-offset-4"
                  >
                    Teilnahmebedingungen
                  </Link>{" "}
                  akzeptiert.
                </span>
              </FieldLabel>
              <FieldError>{errors.bedingungen}</FieldError>
            </div>
          </Field>
        </FieldGroup>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <Button type="submit" disabled={pending} className="h-12 w-full px-6 text-base sm:w-auto">
            {pending && <Spinner aria-hidden />}
            {pending ? "Wird gesendet …" : "Jetzt teilnehmen"}
          </Button>
          <p className="text-sm text-muted-foreground">Ihre Angaben nutzen wir nur für die Verlosung.</p>
        </div>
      </form>
    </section>
  )
}
