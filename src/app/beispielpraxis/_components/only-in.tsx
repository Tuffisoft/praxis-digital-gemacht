"use client"

import { includes, type DemoPackage } from "../_data"
import { useDemo } from "./demo-context"

/** Renders children only when the selected demo package includes `pkg`. */
export function OnlyIn({ pkg, children, fallback = null }: { pkg: DemoPackage; children: React.ReactNode; fallback?: React.ReactNode }) {
  const { pkg: current } = useDemo()
  return includes(current, pkg) ? children : fallback
}
