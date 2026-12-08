"use client"

import { useSyncExternalStore } from "react"

import { campaign } from "@/content/campaign"

const noSubscription = () => () => {}
const daysLeft = () => {
  const left = new Date(campaign.endsAt).getTime() - Date.now()
  return left > 0 ? Math.ceil(left / 86_400_000) : 0
}

/** "Noch 54 Tage": counted in the visitor's browser, so a cached page never shows a stale number. */
export function DaysLeft({ className }: { className?: string }) {
  const days = useSyncExternalStore(noSubscription, daysLeft, () => null)
  if (!days) return null
  return <span className={className}>{days === 1 ? "Nur noch heute" : `Noch ${days} Tage`}</span>
}
