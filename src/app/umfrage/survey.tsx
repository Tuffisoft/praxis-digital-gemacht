"use client"

import Link from "next/link"
import { GiftIcon, HeartHandshakeIcon, ShieldCheckIcon } from "lucide-react"
import { startTransition, useActionState, useEffect, useRef, useState } from "react"
import { track } from "@vercel/analytics"

import { Alert, AlertTitle } from "@/components/ui/alert"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, FieldTitle } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { campaign, campaignOpen } from "@/content/campaign"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"
import { markSent } from "@/components/site/funnel-tracker"
import { visitSource } from "@/lib/visit-source"
import { sendSurvey, type SurveyState } from "./actions"
import { fachrichtungOptions, groesseOptions, otherOption, sorgenOptions, surveyQuestionTitles, zeitOptions } from "./questions"

const steps = ["zeit", "sorgen", "wunschSchritt", "details"] as const
/** The ads promise three questions; the fourth step is the draw and optional details. */
const QUESTIONS = 3
const initialState: SurveyState = { status: "idle" }

// The title is a <legend>, which the flex gap skips, so it needs its own margin.
const titleClass = "mb-3 font-heading text-2xl leading-snug font-semibold sm:text-3xl"
const choiceClass = "min-h-14 items-center px-4 py-3 text-base sm:text-lg [&_[data-slot=questionnaire-choice-indicator]]:size-5"
const navClass = "h-12 px-2 text-base sm:px-6"
const primaryNavClass =
  `${navClass} col-span-2 col-start-1 row-start-auto w-full justify-self-stretch sm:col-span-1 sm:col-start-3 sm:row-start-1 sm:w-auto sm:justify-self-end`
const inputClass = "h-12 px-3 text-base md:text-base"

function ChoiceCard({ value, id }: { value: string; id: string }) {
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

/** Free text that appears when "Etwas anderes" is ticked. Not required. */
function OtherText({ name, show, label = "Was ist es?" }: { name: string; show: boolean; label?: string }) {
  if (!show) return null
  return (
    <Field className="mt-1">
      <FieldLabel htmlFor={`${name}-text`} className="text-base font-medium">
        {label}
      </FieldLabel>
      <Input id={`${name}-text`} name={name} maxLength={500} autoFocus className={inputClass} />
    </Field>
  )
}

/** `drawEntered`: the visitor already entered the draw above (quick entry), so it is not offered again. */
export function Survey({ drawEntered = false }: { drawEntered?: boolean } = {}) {
  // Which questions have "Etwas anderes" ticked, so the text field shows.
  const [other, setOther] = useState<Record<string, boolean>>({})
  const trackOther = (event: React.ChangeEvent<HTMLDivElement>) => {
    const target = event.target as unknown as HTMLInputElement
    if (target.type === "checkbox" && target.value === otherOption) {
      setOther((o) => ({ ...o, [target.name]: target.checked }))
    }
  }
  const [fachrichtung, setFachrichtung] = useState<string>("")
  const [draw, setDraw] = useState(false)
  // Checked when the survey starts, not at build time, so the draw closes on the right day.
  const [drawWindow, setDrawOpen] = useState(false)
  const drawOpen = drawWindow && !drawEntered
  const [startedAt, setStartedAt] = useState<number | null>(null)
  const started = startedAt !== null
  const [wantsResults, setWantsResults] = useState(false)
  const [wantsNewsletter, setWantsNewsletter] = useState(false)
  const [current, setCurrent] = useState<string>(steps[0])
  const [state, formAction, pending] = useActionState(sendSurvey, initialState)
  const area = useRef<HTMLDivElement>(null)

  const index = Math.max(0, steps.indexOf(current as (typeof steps)[number]))
  const lastStep = index >= QUESTIONS
  const progress = lastStep
    ? drawOpen
      ? "Letzter Schritt: Verlosung"
      : "Letzter Schritt"
    : `Frage ${index + 1} von ${QUESTIONS}`
  const needsEmail = draw || wantsResults || wantsNewsletter

  // The questions show straight away (no start button): people from an ad expect the first question.
  // The first answer starts the clock for the spam check and decides whether the draw is still open.

  useEffect(() => {
    if (state.status !== "idle") area.current?.focus()
    // Funnel analytics (Vercel → Analytics → Events). No answers or personal data.
    if (state.status === "success") markSent()
    if (state.status === "success") track("Umfrage gesendet", { quelle: visitSource(), verlosung: state.draw ? "ja" : "nein" })
    if (state.status === "error") track("Umfrage Fehler", { quelle: visitSource(), grund: state.reason ?? "unbekannt" })
  }, [state])

  // Which question people reach, to see where they stop.
  useEffect(() => {
    if (started) track("Umfrage Schritt", { quelle: visitSource(), schritt: `${index + 1} ${current}` })
  }, [current, started, index])

  // On a new step, bring the top of the survey back into view if the visitor had scrolled down.
  useEffect(() => {
    const el = area.current
    if (!started || !el) return
    if (el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: "start" })
  }, [current, started])

  if (state.status === "success") {
    return (
      <div ref={area} tabIndex={-1} className="scroll-mt-32 rounded-2xl border bg-card p-6 outline-none sm:scroll-mt-36 sm:p-10">
        <HeartHandshakeIcon className="size-10 text-primary" aria-hidden />
        <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight">Vielen Dank, dass Sie mitgemacht haben.</h2>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Ihre Antworten helfen uns sehr. Wir lesen jede einzelne und schauen, wie wir Praxen wie Ihrer den Alltag leichter
          machen können.
        </p>
        {state.draw && (
          <div className="mt-6 rounded-xl border border-primary/30 bg-primary/5 p-5">
            <p className="flex items-center gap-3 text-xl font-semibold">
              <GiftIcon className="size-6 shrink-0 text-primary" aria-hidden />
              Sie sind bei der Verlosung dabei. Viel Glück.
            </p>
            <p className="mt-2 text-lg text-muted-foreground">
              Wir losen am {campaign.drawLabel} aus und melden uns per E-Mail, wenn Sie gewonnen haben.
            </p>
          </div>
        )}
        <p className="mt-6 text-lg">
          Möchten Sie sehen, wie eine Praxis-Website von uns aussieht? Probieren Sie unsere{" "}
          <Link href="/beispielpraxis" className="font-medium text-primary underline underline-offset-4">
            Beispielpraxis
          </Link>{" "}
          aus.
        </p>
      </div>
    )
  }

  return (
    <div ref={area} tabIndex={-1} className="scroll-mt-32 rounded-2xl border bg-card p-6 outline-none sm:scroll-mt-36 sm:p-10" data-no-read>
      {state.status === "error" && (
        <Alert variant="destructive" className="mb-6 p-4 text-base">
          <AlertTitle className="text-base">{state.message}</AlertTitle>
        </Alert>
      )}

      <Questionnaire
        item={current}
        onItemChange={setCurrent}
        onSubmit={(event) => {
          // The questionnaire validates every step first and only then lets the submit through.
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          track("Umfrage abgeschickt", { quelle: visitSource(), verlosung: data.get("verlosung") ? "ja" : "nein" })
          startTransition(() => formAction(data))
        }}
        className="gap-6"
        onChange={() => {
          if (!started) {
            setStartedAt(Date.now())
            setDrawOpen(campaignOpen())
            track("Umfrage gestartet", { quelle: visitSource() })
          }
        }}
      >
        {/* Spam protection without a captcha: a field people don't see, and the time it took to answer. */}
        <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
          <label htmlFor="survey-leer">Bitte leer lassen</label>
          <input id="survey-leer" name="leer_lassen" type="text" tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" />
        </div>
        <input type="hidden" name="startedAt" value={startedAt ?? ""} />

        <div className="space-y-2">
          <QuestionnaireProgress aria-label="Fortschritt der Umfrage" aria-valuetext={progress} className="text-sm">
            {progress}
          </QuestionnaireProgress>
          <div className="h-2 w-full overflow-hidden rounded-full bg-muted" aria-hidden>
            <div
              className="h-full rounded-full bg-primary transition-[width] duration-300 motion-reduce:transition-none"
              style={{ width: `${(Math.min(index + 1, steps.length) / steps.length) * 100}%` }}
            />
          </div>
        </div>

        {index === 0 && (
          <p className="flex items-center gap-2 rounded-lg bg-muted/60 px-3 py-2 text-sm text-muted-foreground">
            <ShieldCheckIcon className="size-4 shrink-0 text-primary" aria-hidden />
            Anonym. Wir fragen nicht nach Ihrem Namen oder Ihrer Praxis.
          </p>
        )}

        <QuestionnaireItem name="zeit" multiple required>
          <QuestionnaireTitle className={titleClass}>{surveyQuestionTitles.zeit}</QuestionnaireTitle>
          <QuestionnaireDescription className="text-base">Sie können mehrere Antworten wählen.</QuestionnaireDescription>
          <div onChange={trackOther}>
          <QuestionnaireChoices className="gap-3">
            {zeitOptions.map((option) => (
              <QuestionnaireChoice key={option} value={option} className={choiceClass}>
                {option}
              </QuestionnaireChoice>
            ))}
          </QuestionnaireChoices>
          </div>
          <OtherText name="zeitAndere" show={!!other.zeit} />
          <QuestionnaireError className="text-base">Bitte wählen Sie mindestens eine Antwort aus.</QuestionnaireError>
        </QuestionnaireItem>

        <QuestionnaireItem name="sorgen" multiple required>
          <QuestionnaireTitle className={titleClass}>{surveyQuestionTitles.sorgen}</QuestionnaireTitle>
          <QuestionnaireDescription className="text-base">Sie können mehrere Antworten wählen.</QuestionnaireDescription>
          <div onChange={trackOther}>
          <QuestionnaireChoices className="gap-3">
            {sorgenOptions.map((option) => (
              <QuestionnaireChoice key={option} value={option} className={choiceClass}>
                {option}
              </QuestionnaireChoice>
            ))}
          </QuestionnaireChoices>
          </div>
          <OtherText name="sorgenAndere" show={!!other.sorgen} />
          <QuestionnaireError className="text-base">Bitte wählen Sie mindestens eine Antwort aus.</QuestionnaireError>
        </QuestionnaireItem>

        <QuestionnaireItem name="wunschSchritt" required>
          <QuestionnaireTitle className={titleClass}>{surveyQuestionTitles.wunsch}</QuestionnaireTitle>
          <QuestionnaireDescription className="text-base">
            Ein Satz reicht. Gern auch leer lassen und einfach auf „Weiter“ tippen.
          </QuestionnaireDescription>
          {/* The text is optional: this marks the step as answered, so "Weiter" always works. */}
          <QuestionnaireInput render={<input type="hidden" />} defaultValue="ja" />
          <Textarea
            name="wunsch"
            aria-label="Ihre Antwort (freiwillig)"
            rows={4}
            maxLength={3000}
            className="h-36 min-h-36 resize-y px-3 py-3 text-base leading-relaxed md:text-base"
            placeholder="Zum Beispiel: die ständigen Rückrufe wegen Terminen"
          />
        </QuestionnaireItem>

        <QuestionnaireItem name="details" required>
          <QuestionnaireTitle className={titleClass}>
            {drawOpen ? "Geschafft! Jetzt noch bei der Verlosung mitmachen?" : "Geschafft! Kurz zu Ihrer Praxis"}
          </QuestionnaireTitle>
          <QuestionnaireDescription className="text-base">
            {drawOpen
              ? "Ihre Antworten bleiben anonym. Für die Verlosung reicht eine E-Mail-Adresse, getrennt von Ihren Antworten gespeichert."
              : "Alle Angaben sind freiwillig."}
          </QuestionnaireDescription>
          {/* Every field on this step is optional; this marks the step as answered so it can be submitted. */}
          <QuestionnaireInput render={<input type="hidden" />} defaultValue="ja" />

          <FieldGroup className="gap-8">
            {drawOpen && (
              <div className="rounded-xl border-2 border-primary/40 bg-primary/5 p-4 sm:p-5">
                <Field orientation="horizontal" className="items-start">
                  <Checkbox
                    id="survey-draw"
                    name="verlosung"
                    value="ja"
                    checked={draw}
                    onCheckedChange={(checked) => setDraw(checked === true)}
                    className="mt-1 size-6"
                  />
                  <FieldLabel htmlFor="survey-draw" className="text-base leading-snug font-normal">
                    <span>
                      <span className="flex items-center gap-2 text-lg font-semibold">
                        <GiftIcon className="size-5 shrink-0 text-primary" aria-hidden />
                        Ja, ich mache bei der Verlosung mit.
                      </span>
                      <span className="mt-1 block text-muted-foreground">
                        Zu gewinnen: {campaign.prize.title} (Wert {campaign.prize.value}). Auslosung am{" "}
                        {campaign.drawLabel}.
                      </span>
                    </span>
                  </FieldLabel>
                </Field>
                {draw && (
                  <div className="mt-5 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field>
                        <FieldLabel htmlFor="survey-name" className="text-base font-medium">
                          Ihr Name <span className="font-normal text-muted-foreground">(freiwillig)</span>
                        </FieldLabel>
                        <Input id="survey-name" name="name" autoComplete="name" maxLength={200} className={inputClass} />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="survey-praxis" className="text-base font-medium">
                          Praxis und Ort <span className="font-normal text-muted-foreground">(freiwillig)</span>
                        </FieldLabel>
                        <Input
                          id="survey-praxis"
                          name="praxis"
                          autoComplete="organization"
                          maxLength={200}
                          placeholder="Zum Beispiel: Ergotherapie Muster, Lage"
                          className={inputClass}
                        />
                      </Field>
                    </div>
                    <Field orientation="horizontal" className="items-start">
                      <Checkbox id="survey-terms" name="bedingungen" value="ja" className="mt-1 size-5" />
                      <FieldLabel htmlFor="survey-terms" className="text-base leading-snug font-normal">
                        <span>
                          Ich habe die{" "}
                          <Link
                            href="/umfrage/teilnahmebedingungen"
                            target="_blank"
                            className="text-primary underline underline-offset-4"
                          >
                            Teilnahmebedingungen
                          </Link>{" "}
                          gelesen. Meine Angaben werden getrennt von meinen Antworten nur für die Verlosung genutzt und
                          danach gelöscht.
                        </span>
                      </FieldLabel>
                    </Field>
                  </div>
                )}
              </div>
            )}

            <Field orientation="horizontal" className="items-start">
              <Checkbox
                id="survey-consent"
                name="einwilligung"
                value="ja"
                checked={wantsResults}
                onCheckedChange={(checked) => setWantsResults(checked === true)}
                className="mt-1 size-5"
              />
              <FieldLabel htmlFor="survey-consent" className="text-base leading-snug font-normal">
                <span>
                  Schicken Sie mir die Ergebnisse der Umfrage. Mehr dazu im{" "}
                  <Link href="/datenschutz" className="text-primary underline underline-offset-4">
                    Hinweis zum Datenschutz
                  </Link>
                  .
                </span>
              </FieldLabel>
            </Field>

            <Field orientation="horizontal" className="items-start">
              <Checkbox
                id="survey-newsletter"
                name="newsletter"
                value="ja"
                checked={wantsNewsletter}
                onCheckedChange={(checked) => setWantsNewsletter(checked === true)}
                className="mt-1 size-5"
              />
              <FieldLabel htmlFor="survey-newsletter" className="text-base leading-snug font-normal">
                <span>
                  <a
                    href="https://studio-fi.com"
                    target="_blank"
                    rel="noopener"
                    className="text-primary underline underline-offset-4"
                  >
                    Studio Fi
                  </a>{" "}
                  darf mir gelegentlich E-Mails mit Tipps und Angeboten für meine Praxis schicken. Ich kann mich jederzeit
                  abmelden.
                </span>
              </FieldLabel>
            </Field>

            {/* Only asked when something above needs it, so nobody is asked for an address for no reason. */}
            {needsEmail && (
              <Field>
                <FieldLabel htmlFor="survey-email" className="text-lg font-medium">
                  Ihre E-Mail-Adresse
                </FieldLabel>
                <FieldDescription className="text-base">
                  Nur für das, was Sie oben angekreuzt haben.
                </FieldDescription>
                <Input id="survey-email" name="email" type="email" autoComplete="email" className={inputClass} />
              </Field>
            )}

            <div className="space-y-6 border-t pt-6">
              <p className="text-base text-muted-foreground">Freiwillig, hilft uns bei der Auswertung:</p>
            <fieldset className="space-y-3">
              <legend className="mb-3 text-lg font-medium">Ihre Fachrichtung</legend>
              <RadioGroup
                name="fachrichtung"
                className="gap-3 sm:grid-cols-2"
                onValueChange={(value) => setFachrichtung(String(value))}
              >
                {fachrichtungOptions.map((option, i) => (
                  <ChoiceCard key={option} value={option} id={`fachrichtung-${i}`} />
                ))}
              </RadioGroup>
              <OtherText name="fachrichtungAndere" show={fachrichtung === "Andere"} label="Welche Fachrichtung?" />
            </fieldset>

            <fieldset className="space-y-3">
              <legend className="mb-3 text-lg font-medium">Wie groß ist Ihr Praxisteam?</legend>
              <RadioGroup name="groesse" className="gap-3 sm:grid-cols-3">
                {groesseOptions.map((option, i) => (
                  <ChoiceCard key={option} value={option} id={`groesse-${i}`} />
                ))}
              </RadioGroup>
            </fieldset>
            </div>
          </FieldGroup>
        </QuestionnaireItem>

        <QuestionnaireActions className="mt-2 grid-cols-2 border-t pt-6 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
          <QuestionnairePrevious className={navClass}>Zurück</QuestionnairePrevious>
          <QuestionnaireSkip className={navClass}>Überspringen</QuestionnaireSkip>
          <QuestionnaireNext className={primaryNavClass}>Weiter</QuestionnaireNext>
          <QuestionnaireSubmit className={primaryNavClass} disabled={pending}>
            {pending && <Spinner aria-hidden />}
            {pending ? "Wird gesendet …" : "Antworten senden"}
          </QuestionnaireSubmit>
        </QuestionnaireActions>
      </Questionnaire>
    </div>
  )
}
