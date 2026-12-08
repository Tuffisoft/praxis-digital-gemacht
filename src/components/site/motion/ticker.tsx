"use client"

import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useTransform } from "motion/react"
import { useState } from "react"

import { cn } from "@/lib/utils"

/**
 * An endless row that drifts sideways, like the Motion+ Ticker. Built on the free motion package.
 * Screen readers get the list once; the moving copy is hidden from them.
 * Stops on hover and focus, and wraps into a still list for reduced motion.
 */
export function Ticker({
  items,
  /** Seconds for one full pass */
  duration = 40,
  className,
  itemClassName,
}: {
  items: React.ReactNode[]
  duration?: number
  className?: string
  itemClassName?: string
}) {
  const reduce = useReducedMotion()
  const [paused, setPaused] = useState(false)
  // Progress through one pass, 0 to 1; the row moves by half its width (one copy) per pass.
  const progress = useMotionValue(0)
  const x = useTransform(progress, (p) => `${-p * 50}%`)
  useAnimationFrame((_, delta) => {
    if (reduce || paused) return
    progress.set((progress.get() + Math.min(delta, 64) / 1000 / duration) % 1)
  })
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 gap-3 pr-3">
      {items.map((item, i) => (
        <li key={i} className={cn("shrink-0", itemClassName)}>
          {item}
        </li>
      ))}
    </ul>
  )

  if (reduce) {
    return (
      <ul className={cn("flex flex-wrap justify-center gap-3", className)}>
        {items.map((item, i) => (
          <li key={i} className={itemClassName}>
            {item}
          </li>
        ))}
      </ul>
    )
  }

  const mask = "linear-gradient(to right, transparent, black 8%, black 92%, transparent)"
  return (
    <div
      className={cn("overflow-hidden", className)}
      style={{ maskImage: mask, WebkitMaskImage: mask }}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <motion.div className="flex w-max" style={{ x }}>
        {row(false)}
        {row(true)}
      </motion.div>
    </div>
  )
}
