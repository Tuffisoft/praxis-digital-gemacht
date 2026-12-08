"use client"

import { useCallback, useState } from "react"

import { campaign } from "@/content/campaign"

import { QuickDraw } from "./quick-draw"
import { Survey } from "./survey"

/**
 * While the draw runs: quick entry first, the three questions below as an optional extra.
 * Whoever already entered above is not asked again at the end of the survey.
 */
export function UmfrageFlow() {
  const [entered, setEntered] = useState(false)
  const onEntered = useCallback(() => setEntered(true), [])

  if (!campaign.active) return <Survey />

  return (
    <div className="space-y-10">
      <QuickDraw onEntered={onEntered} />
      <div id="umfrage-fragen" className="scroll-mt-28 space-y-4">
        <div>
          <h2 className="font-heading text-2xl font-semibold tracking-tight">Freiwillig: drei kurze Fragen</h2>
          <p className="mt-1 text-base text-muted-foreground">
            Anonym und ohne Einfluss auf Ihre Gewinnchance. Sie helfen uns zu verstehen, was Praxen wirklich brauchen.
          </p>
        </div>
        <Survey drawEntered={entered} />
      </div>
    </div>
  )
}
