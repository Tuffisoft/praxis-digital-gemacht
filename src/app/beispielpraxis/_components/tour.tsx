"use client"

import { useState } from "react"
import Link from "next/link"
import { CheckIcon, MapIcon, RotateCcwIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { practice } from "../_data"
import { useDemo } from "./demo-context"

/** A short guided tour in the corner. Steps tick themselves off as the visitor tries things. */
export function Tour() {
  const demo = useDemo()
  // On phones the tour starts folded up, so it does not cover the page.
  const [mobileOpen, setMobileOpen] = useState(false)
  const asked = demo.requests.some((r) => r.mine) || demo.series.length > 0 || demo.waitlist.some((w) => w.mine)
  const answered = demo.requests.some((r) => r.mine && r.status !== "neu") || (demo.series.length > 0 && demo.visitedOffice)

  const steps = [
    {
      done: asked,
      title: "Als Patientin einen Termin anfragen",
      href: `${practice.base}/termin`,
      link: "Zur Terminanfrage",
    },
    {
      done: answered,
      title: "In die Praxissicht wechseln und antworten",
      href: `${practice.base}/praxisbuero`,
      link: "Zum Praxisbüro",
    },
    {
      done: demo.notice.visible,
      title: "Einen Hinweis auf die Website stellen, zum Beispiel Urlaub",
      href: `${practice.base}/praxisbuero`,
      link: "Hinweis schreiben",
    },
    {
      done: demo.series.length > 0,
      title: "Mit dem Paket Praxis eine ganze Serie anfragen",
      href: `${practice.base}/termin`,
      link: "Serie anfragen",
      action: demo.pkg === "schaufenster" ? () => demo.setPkg("praxis") : undefined,
    },
  ]
  const doneCount = steps.filter((s) => s.done).length
  const allDone = doneCount === steps.length

  const pill = (
    <button
      type="button"
      data-no-read
      onClick={() => {
        demo.setTourOpen(true)
        setMobileOpen(true)
      }}
      className={cn(
        "fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-4 py-3 text-sm font-medium text-white shadow-lg",
        demo.tourOpen && (mobileOpen ? "hidden" : "sm:hidden")
      )}
    >
      <MapIcon className="size-4" aria-hidden />
      Rundgang ({doneCount}/{steps.length})
    </button>
  )

  if (!demo.tourOpen) return pill

  return (
    <>
    {pill}
    <aside
      data-no-read
      aria-label="Rundgang durch die Beispielpraxis"
      className={cn(
        "fixed right-4 bottom-4 z-40 w-[min(22rem,calc(100vw-2rem))] rounded-2xl bg-neutral-900 p-5 text-white shadow-2xl",
        !mobileOpen && "max-sm:hidden"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="font-semibold">
          {allDone ? "Geschafft. So einfach geht das." : "Probieren Sie es selbst aus"}
          <span className="block text-sm font-normal text-white/70">
            {doneCount} von {steps.length} erledigt
          </span>
        </p>
        <button
          type="button"
          onClick={() => {
            demo.setTourOpen(false)
            setMobileOpen(false)
          }}
          className="rounded-md p-1 text-white/70 hover:bg-white/10 hover:text-white"
          aria-label="Rundgang einklappen"
        >
          <XIcon className="size-4" aria-hidden />
        </button>
      </div>

      <ol className="mt-4 space-y-3">
        {steps.map((step, i) => (
          <li key={step.title} className="flex gap-3">
            <span
              aria-hidden
              className={cn(
                "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                step.done ? "bg-[var(--demo-sun)] text-neutral-900" : "border border-white/40"
              )}
            >
              {step.done ? <CheckIcon className="size-3.5" /> : i + 1}
            </span>
            <span className={cn("text-sm", step.done && "text-white/60 line-through")}>
              {step.title}
              <span className="sr-only">{step.done ? " (erledigt)" : ""}</span>
              {!step.done && (
                <Link
                  href={step.href}
                  onClick={step.action}
                  className="mt-0.5 block font-medium text-[var(--demo-sun)] underline underline-offset-4"
                >
                  {step.link}
                </Link>
              )}
            </span>
          </li>
        ))}
      </ol>

      {allDone && (
        <Link
          href="/kontakt"
          className="mt-5 block rounded-lg bg-[var(--demo-sun)] px-4 py-2.5 text-center font-semibold text-neutral-900"
        >
          Das möchte ich für meine Praxis
        </Link>
      )}

      <Button
        variant="ghost"
        size="sm"
        onClick={demo.reset}
        className="mt-3 text-white/70 hover:bg-white/10 hover:text-white"
      >
        <RotateCcwIcon className="size-3.5" aria-hidden />
        Von vorn beginnen
      </Button>
    </aside>
    </>
  )
}
