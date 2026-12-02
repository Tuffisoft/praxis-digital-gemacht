"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowLeftIcon, ArrowRightIcon, GiftIcon } from "lucide-react"
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { campaign } from "@/content/campaign"

export function PrizeCard() {
  const [showDetails, setShowDetails] = useState(false)
  const reduceMotion = useReducedMotion()
  const rawTiltX = useMotionValue(0)
  const rawTiltY = useMotionValue(0)
  const tiltX = useSpring(rawTiltX, { stiffness: 180, damping: 24 })
  const tiltY = useSpring(rawTiltY, { stiffness: 180, damping: 24 })

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    // Keep touch gestures available for page scrolling; only a mouse tilts the card.
    if (event.pointerType !== "mouse" || reduceMotion) {
      rawTiltX.set(0)
      rawTiltY.set(0)
      return
    }

    const bounds = event.currentTarget.getBoundingClientRect()
    if (!bounds.width || !bounds.height) return

    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    rawTiltX.set(-y * 10)
    rawTiltY.set(x * 10)
  }

  const resetTilt = () => {
    rawTiltX.set(0)
    rawTiltY.set(0)
  }

  return (
    <section aria-label="Gewinnchance" className="min-w-0">
      <div
        className="relative mx-auto aspect-[4/3] min-h-[23rem] w-full max-w-[32rem] [perspective:1000px] sm:min-h-[24rem]"
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
      >
        <motion.div
          className="absolute inset-0"
          style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }}
        >
          <motion.div
            className="absolute inset-0"
            animate={{ rotateY: showDetails ? 180 : 0 }}
            transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 160, damping: 24 }}
            style={{ transformStyle: "preserve-3d" }}
          >
            <div
              aria-hidden={showDetails}
              inert={showDetails}
              className="absolute inset-0 overflow-hidden rounded-2xl bg-primary text-white shadow-xl"
              style={{ backfaceVisibility: "hidden", transformStyle: "preserve-3d" }}
            >
              <Image
                src="/beispielpraxis/lena-high-five.webp"
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15"
              />
              <div
                className="relative flex h-full flex-col justify-between p-6 sm:p-8"
                style={{ transformStyle: "preserve-3d" }}
              >
                <p
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-background px-3 py-2 text-sm font-semibold text-foreground shadow-sm"
                  style={{ transform: "translateZ(24px)" }}
                >
                  <GiftIcon className="size-4 text-primary" aria-hidden />
                  Bis {campaign.endsLabel}
                </p>
                <div style={{ transform: "translateZ(32px)" }}>
                  <h3 className="font-heading text-4xl font-semibold leading-tight tracking-tight text-balance sm:text-5xl">
                    Website gewinnen
                  </h3>
                  <p className="mt-3 max-w-[30ch] text-base leading-relaxed sm:text-lg">{campaign.name}</p>
                  <p className="mt-4 text-sm font-semibold">Wert: {campaign.prize.value}</p>
                </div>
              </div>
            </div>

            <div
              id="prize-card-details"
              aria-hidden={!showDetails}
              inert={!showDetails}
              className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl bg-card p-6 text-card-foreground shadow-xl sm:p-8"
              style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
            >
              <h3 className="font-heading text-xl font-semibold leading-snug text-balance sm:text-2xl">
                {campaign.prize.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{campaign.prize.detail}</p>
              <p className="mt-3 text-sm font-semibold">
                Wert: {campaign.prize.value}. Mitmachen bis {campaign.endsLabel}.
              </p>
              <Link
                href="/umfrage/teilnahmebedingungen"
                className="mt-auto inline-flex min-h-11 items-center gap-2 pt-3 font-medium text-primary underline underline-offset-4 hover:text-primary/80"
              >
                Teilnahmebedingungen
                <ArrowRightIcon className="size-4" aria-hidden />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <Button
        type="button"
        aria-controls="prize-card-details"
        aria-expanded={showDetails}
        onClick={() => setShowDetails((current) => !current)}
        className="mx-auto mt-4 flex min-h-12 w-full max-w-[32rem] items-center gap-2 text-base"
      >
        {showDetails ? (
          <>
            <ArrowLeftIcon className="size-4" aria-hidden />
            Zurück zur Gewinnchance
          </>
        ) : (
          <>
            Mehr zum Gewinn erfahren
            <ArrowRightIcon className="size-4" aria-hidden />
          </>
        )}
      </Button>
    </section>
  )
}
