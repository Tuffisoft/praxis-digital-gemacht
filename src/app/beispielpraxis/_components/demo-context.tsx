"use client"

import { createContext, useContext, useState, useSyncExternalStore } from "react"

import type { DemoPackage } from "../_data"

const KEY = "beispielpraxis-paket"

export type Notice = { text: string; visible: boolean }

type DemoState = {
  pkg: DemoPackage
  setPkg: (pkg: DemoPackage) => void
  /** A note the practice can switch on in the practice view; it then shows on every patient page. */
  notice: Notice
  setNotice: (notice: Notice) => void
}

const defaultNotice: Notice = { text: "Vom 23. Dezember bis 2. Januar ist die Praxis geschlossen.", visible: false }

const DemoContext = createContext<DemoState>({
  pkg: "schaufenster",
  setPkg: () => {},
  notice: defaultNotice,
  setNotice: () => {},
})

/* The selected package lives outside React, kept for this browser tab (sessionStorage) where available. */
let current: DemoPackage | null = null
const listeners = new Set<() => void>()

function readStored(): DemoPackage {
  try {
    const saved = window.sessionStorage.getItem(KEY)
    if (saved === "schaufenster" || saved === "praxis" || saved === "komplett") return saved
  } catch {
    // storage not available
  }
  return "schaufenster"
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
const getSnapshot = () => (current ??= readStored())
const getServerSnapshot = (): DemoPackage => "schaufenster"

function setPkg(next: DemoPackage) {
  current = next
  try {
    window.sessionStorage.setItem(KEY, next)
  } catch {
    // ignore
  }
  listeners.forEach((listener) => listener())
}

/** Which package the visitor is looking at, plus the practice's notice. */
export function DemoProvider({ children }: { children: React.ReactNode }) {
  const pkg = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const [notice, setNotice] = useState<Notice>(defaultNotice)

  return <DemoContext.Provider value={{ pkg, setPkg, notice, setNotice }}>{children}</DemoContext.Provider>
}

export function useDemo() {
  return useContext(DemoContext)
}
