"use client"

import Link from "next/link"
import { CheckCircle2Icon, MessageCircleIcon, ShieldCheckIcon } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useActionState, useEffect, useRef, useState } from "react"
import { track } from "@vercel/analytics"

import { sendOfferRequest, type OfferKind, type OfferState } from "@/app/anfrage/actions"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { HeardFromField } from "@/components/site/heard-from-field"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"
import { site } from "@/lib/site"

const initialState: OfferState = { status: "idle" }
const inputClass = "h-12 px-3 text-base md:text-base"
const optional = <span className="font-normal text-muted-foreground">(freiwillig)</span>

/** Kept short and true: the same promise is in the request email and the privacy policy. */
export function DataPromise({ className }: { className?: string }) {
  return (
    <div className={className} aria-label="Was passiert mit Ihren Angaben?">
      <p className="flex items-center gap-2 text-base font-semibold">
        <ShieldCheckIcon className="size-5 text-primary" aria-hidden />
        Was passiert mit Ihren Angaben?
      </p>
      <ul className="mt-3 space-y-2 text-base text-muted-foreground">
        <li>Nur für diese Anfrage. Kein Newsletter, keine Weitergabe.</li>
        <li>Wir rufen nur an, wenn Sie es ankreuzen.</li>
        <li>Gelöscht spätestens 3 Monate nach Ihrer Anfrage, wenn daraus nichts wird.</li>
      </ul>
      <p className="mt-3 text-sm text-muted-foreground">
        Mehr in der{" "}
        <Link href="/datenschutz" className="underline underline-offset-4">
          Datenschutzerklärung
        </Link>
        .
      </p>
    </div>
  )
}

/** For people who would rather not fill in a form: a WhatsApp message with a prepared first line. */
export function WhatsAppAlternative({ kind }: { kind: OfferKind }) {
  const text =
    kind === "check"
      ? "Hallo, ich interessiere mich für den kostenlosen Website-Check."
      : "Hallo, ich interessiere mich für die Pilotpraxen."
  return (
    <a
      href={`${site.whatsappHref}?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track(kind === "check" ? "Website-Check WhatsApp" : "Pilotpraxis WhatsApp")}
      className="inline-flex items-center gap-2 text-base font-medium text-primary underline underline-offset-4"
    >
      <MessageCircleIcon className="size-5" aria-hidden />
      Lieber per WhatsApp schreiben
    </a>
  )
}

/** Request form for the website check and the pilot practices. Only what is needed is required. */
export function OfferForm({ kind, successText }: { kind: OfferKind; successText: string }) {
  const [state, formAction, pending] = useActionState(sendOfferRequest, initialState)
  const [noWebsite, setNoWebsite] = useState(false)
  const [phone, setPhone] = useState("")
  // Set on the first interaction. Kept in state: a hidden input's value is its attribute, so a
  // value set from outside React would be wiped by the next re-render (e.g. typing a phone number).
  const [startedAt, setStartedAt] = useState<number | null>(null)
  const statusRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const label = kind === "check" ? "Website-Check" : "Pilotpraxis"

  useEffect(() => {
    if (state.status === "idle") return
    statusRef.current?.focus()
    if (state.status === "success") track(`${label} gesendet`)
    if (state.status === "error") track(`${label} Fehler`, { grund: state.reason ?? "unbekannt" })
  }, [state, label])

  if (state.status === "success") {
    return (
      <motion.div
        ref={statusRef}
        tabIndex={-1}
        className="outline-none"
        initial={reduce ? false : { opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
      >
        <Alert className="p-6 text-base">
          <CheckCircle2Icon aria-hidden className="text-primary" />
          <AlertTitle className="text-lg">Vielen Dank, das hat geklappt.</AlertTitle>
          <AlertDescription className="text-base">{successText}</AlertDescription>
        </Alert>
      </motion.div>
    )
  }

  const errors = state.errors ?? {}
  const v = state.values ?? {}
  const reveal = {
    initial: reduce ? false : { opacity: 0, height: 0 },
    animate: { opacity: 1, height: "auto" },
    exit: { opacity: 0, height: 0 },
  } as const

  const practiceField = (
    <Field data-invalid={!!errors.practice || undefined}>
      <FieldLabel htmlFor={`${kind}-practice`} className="text-base">
        Praxis und Ort
      </FieldLabel>
      <Input
        id={`${kind}-practice`}
        name="practice"
        autoComplete="organization"
        placeholder="Zum Beispiel: Ergotherapie Muster, Lage"
        defaultValue={v.practice}
        aria-invalid={!!errors.practice}
        className={inputClass}
      />
      <FieldError>{errors.practice}</FieldError>
    </Field>
  )

  return (
    <form
      action={formAction}
      noValidate
      className="space-y-6"
      data-no-read
      onFocusCapture={() => {
        if (startedAt === null) setStartedAt(Date.now())
      }}
      onSubmit={() => track(`${label} abgeschickt`)}
    >
      <div ref={statusRef} tabIndex={-1} className="outline-none" aria-live="polite">
        {state.status === "error" && (
          <Alert variant="destructive" className="p-4 text-base">
            <AlertTitle className="text-base">{state.message}</AlertTitle>
          </Alert>
        )}
      </div>

      <input type="hidden" name="kind" value={kind} />
      {/* Spam protection without a captcha: a field people don't see, and the time it took to fill in. */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={`${kind}-company-url`}>Firmen-Website</label>
        <input id={`${kind}-company-url`} name="company_url" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="startedAt" value={startedAt ?? ""} />

      <FieldGroup className="gap-6">
        {kind === "check" ? (
          <>
            <Field data-invalid={!!errors.website || undefined}>
              <FieldLabel htmlFor="check-website" className="text-base">
                Adresse Ihrer Website
              </FieldLabel>
              <Input
                id="check-website"
                name="website"
                type="text"
                inputMode="url"
                autoComplete="url"
                placeholder="www.ihre-praxis.de"
                disabled={noWebsite}
                defaultValue={v.website}
                aria-invalid={!!errors.website}
                className={inputClass}
              />
              <Field orientation="horizontal" className="mt-1 items-start">
                <Checkbox
                  id="check-no-website"
                  name="noWebsite"
                  value="ja"
                  checked={noWebsite}
                  onCheckedChange={(checked) => setNoWebsite(checked === true)}
                  className="mt-0.5 size-5"
                />
                <FieldLabel htmlFor="check-no-website" className="text-base leading-snug font-normal">
                  Wir haben noch keine Website. Dann zeigen wir Ihnen, was Patienten heute suchen.
                </FieldLabel>
              </Field>
              <FieldError>{errors.website}</FieldError>
            </Field>

            {/* Without a website we need to know which practice it is; with one, the website says it. */}
            <AnimatePresence initial={false}>
              {noWebsite && (
                <motion.div className="overflow-hidden" {...reveal}>
                  {practiceField}
                </motion.div>
              )}
            </AnimatePresence>

            <Field data-invalid={!!errors.email || undefined}>
              <FieldLabel htmlFor="check-email" className="text-base">
                E-Mail-Adresse
              </FieldLabel>
              <Input
                id="check-email"
                name="email"
                type="email"
                autoComplete="email"
                defaultValue={v.email}
                aria-invalid={!!errors.email}
                className={inputClass}
              />
              <FieldDescription className="text-base">Dorthin schicken wir Ihren Bericht. Sonst nichts.</FieldDescription>
              <FieldError>{errors.email}</FieldError>
            </Field>
          </>
        ) : (
          <>
            {practiceField}
            <Field data-invalid={!!errors.email || undefined}>
              <FieldLabel htmlFor="pilot-email" className="text-base">
                E-Mail-Adresse
              </FieldLabel>
              <Input
                id="pilot-email"
                name="email"
                type="email"
                autoComplete="email"
                defaultValue={v.email}
                aria-invalid={!!errors.email}
                className={inputClass}
              />
              <FieldDescription className="text-base">Oder nur Ihre Telefonnummer unten, wie Sie möchten.</FieldDescription>
              <FieldError>{errors.email}</FieldError>
            </Field>
          </>
        )}

        <Field data-invalid={!!errors.callOk || undefined}>
          <FieldLabel htmlFor={`${kind}-phone`} className="text-base">
            Telefon {optional}
          </FieldLabel>
          <Input
            id={`${kind}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className={inputClass}
          />
          {/* Calls only with an explicit, separate yes (§ 7 UWG); the box appears once a number is given. */}
          <AnimatePresence initial={false}>
            {phone.trim() !== "" && (
              <motion.div className="overflow-hidden" {...reveal}>
                <Field orientation="horizontal" className="mt-1 items-start">
                  <Checkbox id={`${kind}-call-ok`} name="callOk" value="ja" className="mt-0.5 size-5" />
                  <FieldLabel htmlFor={`${kind}-call-ok`} className="text-base leading-snug font-normal">
                    {kind === "check"
                      ? "Sie dürfen mich anrufen, um den Bericht kurz zu besprechen."
                      : "Sie dürfen mich anrufen, um einen Termin zu vereinbaren."}
                  </FieldLabel>
                </Field>
              </motion.div>
            )}
          </AnimatePresence>
          <FieldError>{errors.callOk}</FieldError>
        </Field>

        <div className="grid gap-6 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor={`${kind}-name`} className="text-base">
              Ihr Name {optional}
            </FieldLabel>
            <Input id={`${kind}-name`} name="name" autoComplete="name" defaultValue={v.name} className={inputClass} />
          </Field>
          <Field>
            <FieldLabel htmlFor={`${kind}-profession`} className="text-base">
              Fachrichtung {optional}
            </FieldLabel>
            <NativeSelect
              id={`${kind}-profession`}
              name="profession"
              defaultValue={v.profession ?? ""}
              className="w-full [&_select]:h-12 [&_select]:text-base"
            >
              <NativeSelectOption value="">Bitte wählen</NativeSelectOption>
              <NativeSelectOption value="Ergotherapie">Ergotherapie</NativeSelectOption>
              <NativeSelectOption value="Logopädie">Logopädie</NativeSelectOption>
              <NativeSelectOption value="Physiotherapie">Physiotherapie</NativeSelectOption>
              <NativeSelectOption value="Podologie">Podologie</NativeSelectOption>
              <NativeSelectOption value="Andere">Andere</NativeSelectOption>
            </NativeSelect>
          </Field>
        </div>

        <Field>
          <FieldLabel htmlFor={`${kind}-note`} className="text-base">
            {kind === "check" ? "Worauf sollen wir besonders achten?" : "Was würde Ihren Praxisalltag leichter machen?"} {optional}
          </FieldLabel>
          <Textarea
            id={`${kind}-note`}
            name="note"
            rows={3}
            maxLength={3000}
            defaultValue={v.note}
            className="min-h-24 px-3 py-2 text-base md:text-base"
          />
        </Field>

        <HeardFromField id={`${kind}-heard-from`} defaultValue={v.heardFrom} />

        <Field orientation="horizontal" className="items-start" data-invalid={!!errors.privacy || undefined}>
          <Checkbox id={`${kind}-privacy`} name="privacy" value="ja" aria-invalid={!!errors.privacy} className="mt-1 size-5" />
          <div className="space-y-1">
            <FieldLabel htmlFor={`${kind}-privacy`} className="text-base leading-snug font-normal">
              <span>
                Ich habe den{" "}
                <Link href="/datenschutz" className="text-primary underline underline-offset-4">
                  Hinweis zum Datenschutz
                </Link>{" "}
                gelesen. Meine Angaben werden nur für diese Anfrage verwendet.
              </span>
            </FieldLabel>
            <FieldError>{errors.privacy}</FieldError>
          </div>
        </Field>
      </FieldGroup>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" disabled={pending} className="h-12 w-full px-6 text-base sm:w-auto">
          {pending && <Spinner aria-hidden />}
          {pending ? "Wird gesendet …" : kind === "check" ? "Kostenlosen Check anfragen" : "Als Pilotpraxis melden"}
        </Button>
        <p className="text-sm text-muted-foreground">Kostenlos und unverbindlich. Kein Vertrag.</p>
      </div>
      <div className="flex flex-col gap-2 border-t pt-5 sm:flex-row sm:items-center sm:gap-6">
        <span className="text-base text-muted-foreground">Lieber ohne Formular?</span>
        <WhatsAppAlternative kind={kind} />
        <a href={site.phoneHref} className="text-base underline underline-offset-4">
          {site.phone}
        </a>
      </div>
    </form>
  )
}
