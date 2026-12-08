"use client"

import { useEffect, useRef } from "react"
import { animate, useInView, useReducedMotion } from "motion/react"

const euro = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 })

/**
 * A euro amount that counts up once it scrolls into view, like the Motion+ AnimateNumber.
 * Built on the free motion package. The final amount is in the HTML from the start
 * (for screen readers, search engines and visitors without JavaScript).
 */
export function AnimateEuro({ value, duration = 1.6, className }: { value: number; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })
  const reduce = useReducedMotion()
  const done = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el || reduce || done.current) return
    if (!inView) {
      // Start from zero while off screen, so the count-up is what people see.
      el.textContent = euro.format(0)
      return
    }
    done.current = true
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = euro.format(Math.round(v))
      },
    })
    return () => controls.stop()
  }, [inView, reduce, value, duration])

  return (
    <span className={className}>
      <span className="sr-only">{euro.format(value)}</span>
      <span ref={ref} aria-hidden className="tabular-nums">
        {euro.format(value)}
      </span>
    </span>
  )
}
