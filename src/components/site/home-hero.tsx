"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowRightIcon, PauseIcon, PlayIcon } from "lucide-react"

import { personas } from "@/content/personas"
import { cn } from "@/lib/utils"

/** What each character wishes for. Framed as a wish, not a quote: the characters are invented. */
const stage = [
  { profession: "ergotherapie", word: "Ergotherapie-Praxis", wish: "Weniger Anrufe während der Behandlung." },
  { profession: "logopaedie", word: "Logopädie-Praxis", wish: "Eltern finden alles Wichtige online." },
  { profession: "physiotherapie", word: "Physiotherapie-Praxis", wish: "Freie Termine schnell wieder besetzen." },
  { profession: "podologie", word: "Podologie-Praxis", wish: "Eine Website, die auch Ältere gut lesen können." },
] as const

const slides = stage.map((s) => {
  const persona = personas.find((p) => p.profession === s.profession)
  if (!persona) throw new Error(`No persona for ${s.profession}`)
  return { ...s, persona }
})

const INTERVAL = 4500

/**
 * Homepage hero. The four practice characters take turns on the right;
 * the line above the headline names their profession. Stops for reduced motion,
 * on hover or focus, and with the pause button.
 */
export function HomeHero({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const running = !reduceMotion && !paused && !hovered

  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL)
    return () => window.clearInterval(timer)
  }, [running])

  const current = slides[index]
  const fade = { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -10 } }

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <p className="mb-4 font-heading text-xl font-medium text-muted-foreground sm:text-2xl" aria-hidden>
          Für Ihre{" "}
          {/* All words stacked in one cell, so the line keeps the width of the longest word and nothing jumps. */}
          <span className="inline-grid justify-items-start align-bottom">
            {slides.map((s) => (
              <span key={s.word} className="invisible col-start-1 row-start-1">
                {s.word}
              </span>
            ))}
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={current.word}
                {...fade}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="col-start-1 row-start-1 text-primary"
              >
                {current.word}
              </motion.span>
            </AnimatePresence>
          </span>
        </p>
        <p className="sr-only">Für Praxen für Ergotherapie, Logopädie, Physiotherapie und Podologie.</p>
        {children}
      </div>

      <div
        className="relative mx-auto w-full max-w-md"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
      >
        <div className="relative overflow-hidden rounded-3xl border bg-white shadow-lg">
          <div className="relative aspect-[898/1000]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.persona.name}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.01 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <Image
                  src={current.persona.image}
                  alt={current.persona.alt}
                  fill
                  priority={index === 0}
                  sizes="(min-width: 1024px) 28rem, 90vw"
                  className="object-contain object-bottom"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Speech-bubble style card with the character's wish */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.persona.name}
            {...fade}
            transition={{ duration: 0.35, ease: "easeOut", delay: 0.1 }}
            className="relative -mt-16 ml-4 mr-4 rounded-2xl border bg-card p-5 shadow-md sm:mr-auto sm:ml-[-1.5rem] sm:max-w-xs"
          >
            <p className="text-sm text-muted-foreground">
              {current.persona.name}, {current.persona.role}, wünscht sich:
            </p>
            <p className="mt-1 font-heading text-lg leading-snug font-semibold">{current.wish}</p>
            <Link
              href={`/${current.profession}`}
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              So helfen wir {current.persona.gender === "m" ? "ihm" : "ihr"}
              <ArrowRightIcon className="size-4" aria-hidden />
            </Link>
          </motion.div>
        </AnimatePresence>

        <div className="mt-5 flex items-center justify-center gap-3">
          <div role="group" aria-label="Figur auswählen" className="flex gap-2">
            {slides.map((s, i) => (
              <button
                key={s.persona.name}
                type="button"
                onClick={() => setIndex(i)}
                aria-pressed={i === index}
                aria-label={`${s.persona.name}, ${s.persona.role}`}
                className={cn(
                  "h-2.5 rounded-full transition-all",
                  i === index ? "w-8 bg-primary" : "w-2.5 bg-muted-foreground/30 hover:bg-muted-foreground/60"
                )}
              />
            ))}
          </div>
          {!reduceMotion && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="inline-flex size-9 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label={paused ? "Wechsel starten" : "Wechsel anhalten"}
            >
              {paused ? <PlayIcon className="size-4" aria-hidden /> : <PauseIcon className="size-4" aria-hidden />}
            </button>
          )}
        </div>
        <p className="mt-2 text-center text-xs text-muted-foreground">
          {current.persona.name} ist eine erfundene Figur.
        </p>
      </div>
    </div>
  )
}
