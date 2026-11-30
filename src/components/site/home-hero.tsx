"use client"

import { useEffect, useState, useSyncExternalStore } from "react"
import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowRightIcon, PauseIcon, PlayIcon } from "lucide-react"

import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Message, MessageAvatar, MessageContent, MessageGroup, MessageHeader } from "@/components/ui/message"
import { personas } from "@/content/personas"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

/**
 * A short chat per character: their everyday problem, Fi's answer.
 * The characters are invented; the answers only name things every package includes,
 * except the waiting list, which comes with the Praxis package.
 */
const stage = [
  {
    profession: "ergotherapie",
    word: "Ergotherapie-Praxis",
    problem: "Während der Behandlung klingelt ständig das Telefon.",
    answer: "Dann fragen Ihre Patienten den Termin online an. Sie antworten, wenn Sie Zeit haben.",
  },
  {
    profession: "logopaedie",
    word: "Logopädie-Praxis",
    problem: "Eltern rufen an, weil sie nicht wissen, was sie zur ersten Stunde mitbringen sollen.",
    answer: "Das steht dann klar auf Ihrer Website. In einfacher Sprache und zum Vorlesen.",
  },
  {
    profession: "physiotherapie",
    word: "Physiotherapie-Praxis",
    problem: "Wenn jemand absagt, bleibt der Termin oft leer.",
    answer: "Mit der Warteliste erfahren Wartende sofort, dass ein Platz frei ist.",
  },
  {
    profession: "podologie",
    word: "Podologie-Praxis",
    problem: "Viele meiner Patienten sind älter und lesen nicht mehr gut.",
    answer: "Ihre Website bekommt große Schrift, klare Kontraste und eine Vorlesefunktion.",
  },
] as const

const whatsappHref = `${site.whatsappHref}?text=${encodeURIComponent("Hallo Fi, ich habe eine Frage zu einer Website für meine Praxis.")}`

/** Small round face, cut from the drawing. */
const avatar = (image: string) => image.replace(/\.webp$/, "-avatar.webp")

const slides = stage.map((s) => {
  const persona = personas.find((p) => p.profession === s.profession)
  if (!persona) throw new Error(`No persona for ${s.profession}`)
  return { ...s, persona }
})

const INTERVAL = 9000

/** The characters only show on large screens; there the line above the headline changes with them. */
const desktopQuery = "(min-width: 1024px)"
const subscribeDesktop = (onChange: () => void) => {
  const mq = window.matchMedia(desktopQuery)
  mq.addEventListener("change", onChange)
  return () => mq.removeEventListener("change", onChange)
}
const isDesktop = () => window.matchMedia(desktopQuery).matches

/** Cut-out version of the drawing, without the white background. */
const cutout = (image: string) => image.replace(/\.webp$/, "-freigestellt.webp")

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
  const desktop = useSyncExternalStore(subscribeDesktop, isDesktop, () => false)
  const running = desktop && !reduceMotion && !paused && !hovered

  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL)
    return () => window.clearInterval(timer)
  }, [running])

  const current = slides[index]
  /** Messages appear one after another, like a chat. Without motion they all show at once. */
  const step = (delay: number) =>
    reduceMotion
      ? {}
      : { initial: { opacity: 0, y: 6 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.3, delay } }
  const fade = { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -10 } }

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,30rem)_1fr] lg:gap-16 xl:gap-20">
      <div
        className="relative hidden w-full lg:block"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
      >
        <div className="relative">
          <div className="relative aspect-[898/1100]">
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
                  src={cutout(current.persona.image)}
                  alt={current.persona.alt}
                  fill
                  priority={index === 0}
                  sizes="(min-width: 1024px) 28rem, 90vw"
                  className="object-contain object-[15%_100%]"
                />
              </motion.div>
            </AnimatePresence>
          </div>
          {/* A short chat between the character and Fi, overlapping the drawing */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.persona.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="absolute -right-4 bottom-[6%] w-[18rem] rounded-2xl border bg-card/95 p-4 shadow-lg backdrop-blur xl:-right-12 xl:w-[20rem]"
            >
              <p className="mb-3 flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <span aria-hidden className="size-2 rounded-full bg-emerald-500" />
                Chat mit {site.parent}
              </p>
              <MessageGroup className="gap-3">
                <motion.div {...step(0.15)}>
                  <Message>
                    <MessageAvatar className="size-9">
                      <Image src={avatar(current.persona.image)} alt="" width={96} height={96} className="size-9" />
                    </MessageAvatar>
                    <MessageContent className="gap-1">
                      <MessageHeader className="px-1">
                        {current.persona.name}, {current.persona.role}
                      </MessageHeader>
                      <Bubble variant="muted" className="max-w-[95%]">
                        <BubbleContent className="text-base leading-snug">{current.problem}</BubbleContent>
                      </Bubble>
                    </MessageContent>
                  </Message>
                </motion.div>
                <motion.div {...step(1.1)}>
                  <Message align="end">
                    <MessageAvatar className="size-9">
                      <Image src="/team/fi-avatar.webp" alt="" width={96} height={96} className="size-9" />
                    </MessageAvatar>
                    <MessageContent className="gap-1.5">
                      <MessageHeader className="px-1">Fi, {site.parent}</MessageHeader>
                      <Bubble className="max-w-[95%]">
                        <BubbleContent className="text-base leading-snug">{current.answer}</BubbleContent>
                      </Bubble>
                      <motion.div {...step(1.9)} className="flex justify-end">
                        <Bubble variant="tinted" className="max-w-full">
                          <BubbleContent
                            render={<a href={whatsappHref} target="_blank" rel="noopener noreferrer" />}
                            className="inline-flex items-center gap-1.5 text-base font-medium"
                          >
                            Schreiben Sie mir auf WhatsApp
                            <ArrowRightIcon className="size-4" aria-hidden />
                          </BubbleContent>
                        </Bubble>
                      </motion.div>
                    </MessageContent>
                  </Message>
                </motion.div>
              </MessageGroup>
              <Link
                href={`/${current.profession}`}
                className="mt-3 inline-block px-1 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                {current.persona.name}s Alltag ansehen
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>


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
      <div>
        <p className="mb-4 text-sm font-medium tracking-wide text-primary uppercase lg:hidden" aria-hidden>
          Für Ergotherapie, Logopädie, Physiotherapie und Podologie
        </p>
        <p className="mb-4 hidden font-heading text-2xl font-medium text-muted-foreground lg:block" aria-hidden>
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

    </div>
  )
}
