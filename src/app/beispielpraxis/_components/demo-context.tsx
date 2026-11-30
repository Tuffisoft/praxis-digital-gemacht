"use client"

import { createContext, useContext, useSyncExternalStore } from "react"

import { requests as seedRequests, waitlist as seedWaitlist, type DemoPackage } from "../_data"

/*
 * The whole demo state lives in this browser tab only (sessionStorage).
 * Nothing is sent anywhere: what a visitor books as a patient shows up in the
 * practice view of the same tab, and is gone when the tab is closed.
 */

const KEY = "beispielpraxis-zustand"

export type Notice = { text: string; visible: boolean }

export type DemoRequest = {
  id: number
  name: string
  who: string
  rx: boolean
  times: string
  received: string
  status: "neu" | "beantwortet" | "termin"
  proposal?: string
  /** Made by the visitor in this tab */
  mine?: boolean
}

export type DemoSeries = { id: number; name: string; slot: string; dates: string[] }

export type DemoWaitlistEntry = { name: string; detail: string; since: string; mine?: boolean }

export type DemoState = {
  pkg: DemoPackage
  notice: Notice
  requests: DemoRequest[]
  series: DemoSeries[]
  waitlist: DemoWaitlistEntry[]
  informed: string | null
  visitedOffice: boolean
  tourOpen: boolean
}

const initial: DemoState = {
  pkg: "schaufenster",
  notice: { text: "Vom 23. Dezember bis 2. Januar ist die Praxis geschlossen.", visible: false },
  requests: seedRequests.map((r) => ({ ...r, status: r.status === "neu" ? "neu" : "beantwortet" })),
  series: [],
  waitlist: seedWaitlist,
  informed: null,
  visitedOffice: false,
  tourOpen: true,
}

let current: DemoState | null = null
const listeners = new Set<() => void>()

function read(): DemoState {
  try {
    const saved = window.sessionStorage.getItem(KEY)
    if (saved) return { ...initial, ...(JSON.parse(saved) as Partial<DemoState>) }
  } catch {
    // storage not available or broken: start fresh
  }
  return initial
}

function write(next: DemoState) {
  current = next
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // ignore
  }
  listeners.forEach((listener) => listener())
}

const update = (change: (state: DemoState) => DemoState) => write(change(current ?? read()))
const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
const getSnapshot = () => (current ??= read())
const getServerSnapshot = () => initial

const now = () => new Intl.DateTimeFormat("de-DE", { hour: "2-digit", minute: "2-digit" }).format(new Date())

export const actions = {
  setPkg: (pkg: DemoPackage) => update((s) => ({ ...s, pkg })),
  setNotice: (notice: Notice) => update((s) => ({ ...s, notice })),
  addRequest: (r: Pick<DemoRequest, "name" | "who" | "rx" | "times">) =>
    update((s) => ({
      ...s,
      requests: [{ ...r, id: Date.now(), received: `heute, ${now()}`, status: "neu", mine: true }, ...s.requests],
    })),
  answerRequest: (id: number, proposal?: string) =>
    update((s) => ({
      ...s,
      requests: s.requests.map((r) =>
        r.id === id ? { ...r, status: proposal ? "termin" : "beantwortet", proposal } : r
      ),
    })),
  addSeries: (series: Omit<DemoSeries, "id">) =>
    update((s) => ({ ...s, series: [{ ...series, id: Date.now() }, ...s.series] })),
  joinWaitlist: (name: string) =>
    update((s) => ({
      ...s,
      waitlist: [...s.waitlist, { name, detail: "über die Website eingetragen", since: "seit heute", mine: true }],
    })),
  notifyWaitlist: (name: string) =>
    update((s) => ({ ...s, informed: name, waitlist: s.waitlist.filter((w) => w.name !== name) })),
  visitOffice: () => update((s) => (s.visitedOffice ? s : { ...s, visitedOffice: true })),
  setTourOpen: (tourOpen: boolean) => update((s) => ({ ...s, tourOpen })),
  reset: () => update((s) => ({ ...initial, pkg: s.pkg, tourOpen: true })),
}

const DemoContext = createContext<DemoState>(initial)

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  return <DemoContext.Provider value={state}>{children}</DemoContext.Provider>
}

/** Current demo state plus the actions to change it. */
export function useDemo() {
  const state = useContext(DemoContext)
  return { ...state, ...actions }
}
